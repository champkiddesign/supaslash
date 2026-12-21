#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createDataStore } = require('../data-store');

const BACKUP_NAME_RE = /^supaslash-data-\d{4}-\d{2}-\d{2}-\d{6}(?:-\d+)?\.json$/;

function pad2(value) {
  return String(value).padStart(2, '0');
}

function backupFileName(date, collisionIndex = 1) {
  const stamp = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
  if (collisionIndex > 1) return `supaslash-data-${stamp}-${collisionIndex}.json`;
  return `supaslash-data-${stamp}.json`;
}

function makeApp(rootDir) {
  return {
    getPath(name) {
      if (name === 'userData') return path.join(rootDir, 'userData');
      if (name === 'documents') return path.join(rootDir, 'Documents');
      if (name === 'appData') return path.join(rootDir, 'AppData');
      throw new Error(name);
    },
  };
}

function makeStore(rootDir) {
  fs.mkdirSync(path.join(rootDir, 'userData'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'Documents'), { recursive: true });
  return createDataStore(makeApp(rootDir));
}

function documentsDir(rootDir) {
  return path.join(rootDir, 'Documents', 'SupaSlash');
}

function listBackupNames(rootDir) {
  const dir = documentsDir(rootDir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((name) => BACKUP_NAME_RE.test(name)).sort();
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function daysAgo(days, hours = 12) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, 0, 0, 0);
  return date;
}

function mondayOfWeek(date) {
  const day = date.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + mondayOffset, 12, 0, 0, 0);
}

async function withTempDir(run) {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'supaslash-data-store-'));
  try {
    await run(rootDir);
  } finally {
    fs.rmSync(rootDir, { recursive: true, force: true });
  }
}

async function testUniqueBackupNames() {
  await withTempDir(async (rootDir) => {
    const store = makeStore(rootDir);
    store.savePrimarySync({ sessionTasks: [{ text: 'one' }] }, { rotateBackups: false });
    await store.backupDocumentsNow();
    store.savePrimarySync({ sessionTasks: [{ text: 'two' }] }, { rotateBackups: false });
    await store.backupDocumentsNow();

    const names = listBackupNames(rootDir);
    assert.strictEqual(names.length, 2, 'each backup should create its own file');
    assert.notStrictEqual(names[0], names[1]);
    names.forEach((name) => assert.match(name, BACKUP_NAME_RE));
    assert.ok(!fs.existsSync(path.join(documentsDir(rootDir), 'supaslash-data.json')));
  });
}

async function testSameSecondCollision() {
  await withTempDir(async (rootDir) => {
    const RealDate = Date;
    const frozen = new RealDate(2026, 11, 21, 10, 2, 0);
    global.Date = class extends RealDate {
      constructor(...args) {
        if (args.length === 0) super(frozen.getTime());
        else super(...args);
      }

      static now() {
        return frozen.getTime();
      }
    };

    try {
      const store = makeStore(rootDir);
      store.savePrimarySync({ sessionTasks: [{ text: 'collision' }] }, { rotateBackups: false });
      const existingName = backupFileName(frozen);
      writeJson(path.join(documentsDir(rootDir), existingName), { sessionTasks: [{ text: 'existing' }] });
      await store.backupDocumentsNow();

      const names = listBackupNames(rootDir);
      assert.ok(names.includes(existingName));
      assert.ok(names.includes(`${existingName.replace('.json', '')}-2.json`), 'same-second backups should get a unique suffix');
    } finally {
      global.Date = RealDate;
    }
  });
}

async function testLoadNewestThenLegacy() {
  await withTempDir(async (rootDir) => {
    const store = makeStore(rootDir);
    const older = daysAgo(2, 9);
    const newer = daysAgo(1, 18);
    writeJson(path.join(documentsDir(rootDir), backupFileName(older)), {
      sessionTasks: [{ text: 'older backup' }],
    });
    writeJson(path.join(documentsDir(rootDir), backupFileName(newer)), {
      sessionTasks: [{ text: 'newer backup' }],
    });
    writeJson(path.join(documentsDir(rootDir), 'supaslash-data.json'), {
      sessionTasks: [{ text: 'legacy backup' }],
    });

    const loaded = store.loadDataWithFallback();
    assert.strictEqual(loaded.source, 'documents.1');
    assert.strictEqual(loaded.data.sessionTasks[0].text, 'newer backup');
  });

  await withTempDir(async (rootDir) => {
    const store = makeStore(rootDir);
    writeJson(path.join(documentsDir(rootDir), 'supaslash-data.json'), {
      sessionTasks: [{ text: 'legacy backup' }],
    });

    const loaded = store.loadDataWithFallback();
    assert.strictEqual(loaded.source, 'documents');
    assert.strictEqual(loaded.data.sessionTasks[0].text, 'legacy backup');
  });
}

async function testSkipUnchangedAutomaticBackup() {
  await withTempDir(async (rootDir) => {
    const store = makeStore(rootDir);
    store.savePrimarySync({ sessionTasks: [{ text: 'same' }] }, { rotateBackups: false });
    await store.flushDocumentsBackup();
    const firstNames = listBackupNames(rootDir);
    assert.strictEqual(firstNames.length, 1);

    await store.flushDocumentsBackup();
    assert.deepStrictEqual(listBackupNames(rootDir), firstNames);

    store.savePrimarySync({ sessionTasks: [{ text: 'changed' }] }, { rotateBackups: false });
    await store.flushDocumentsBackup();
    assert.strictEqual(listBackupNames(rootDir).length, 2);

    await store.backupDocumentsNow();
    assert.strictEqual(listBackupNames(rootDir).length, 3, 'Back up now should write even when content is unchanged');
  });
}

async function testPruneOldBackups() {
  await withTempDir(async (rootDir) => {
    const store = makeStore(rootDir);
    const recent = daysAgo(10, 15);
    const oldWeekMonday = mondayOfWeek(daysAgo(100, 12));
    const oldWeekLater = new Date(oldWeekMonday);
    oldWeekLater.setDate(oldWeekMonday.getDate() + 2);
    oldWeekLater.setHours(18, 0, 0, 0);
    const olderWeek = mondayOfWeek(daysAgo(130, 12));

    const recentName = backupFileName(recent);
    const oldNewestName = backupFileName(oldWeekLater);
    const oldOldestName = backupFileName(oldWeekMonday);
    const olderWeekName = backupFileName(olderWeek);
    const dir = documentsDir(rootDir);

    writeJson(path.join(dir, recentName), { sessionTasks: [{ text: 'recent' }] });
    writeJson(path.join(dir, oldNewestName), { sessionTasks: [{ text: 'old newest' }] });
    writeJson(path.join(dir, oldOldestName), { sessionTasks: [{ text: 'old oldest' }] });
    writeJson(path.join(dir, olderWeekName), { sessionTasks: [{ text: 'older week' }] });
    writeJson(path.join(dir, 'supaslash-data.json'), { sessionTasks: [{ text: 'legacy' }] });
    fs.writeFileSync(path.join(dir, 'supaslash-invoice-logo.txt'), 'data:image/png;base64,abc', 'utf8');

    store.savePrimarySync({ sessionTasks: [{ text: 'current' }] }, { rotateBackups: false });
    await store.backupDocumentsNow();

    const names = fs.readdirSync(dir);
    assert.ok(names.includes(recentName), 'recent backups should be kept');
    assert.ok(names.includes(oldNewestName), 'the newest backup in an old week should be kept');
    assert.ok(!names.includes(oldOldestName), 'older backups in the same old week should be pruned');
    assert.ok(names.includes(olderWeekName), 'a lone weekly backup should be kept');
    assert.ok(names.includes('supaslash-data.json'), 'legacy backup should not be pruned');
    assert.ok(names.includes('supaslash-invoice-logo.txt'), 'logo file should not be pruned');
    assert.ok(listBackupNames(rootDir).length >= 4);
  });
}

async function runTests() {
  await testUniqueBackupNames();
  await testSameSecondCollision();
  await testLoadNewestThenLegacy();
  await testSkipUnchangedAutomaticBackup();
  await testPruneOldBackups();
}

runTests().then(() => {
  console.log('data store backup tests passed');
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
