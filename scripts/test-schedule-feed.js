#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createDataStore } = require('../data-store');
const {
  SCHEDULE_TOKEN_FILENAME,
  buildScheduleFeed,
  isSchedulePushEnabled,
  pushScheduleFeed,
  writeScheduleToken,
  readScheduleToken,
  hasScheduleToken,
  clearScheduleToken,
} = require('../schedule-feed');

const WEEKDAY_COLORS = [
  '#B07CFF',
  '#3AA8FF',
  '#2ED9A8',
  '#A6EF2A',
  '#FFC21A',
  '#FF7A3D',
  '#FF4D8D',
];

function offsetOf(date) {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absolute = Math.abs(offsetMinutes);
  const pad = (value) => String(value).padStart(2, '0');
  return `${sign}${pad(Math.floor(absolute / 60))}:${pad(absolute % 60)}`;
}

function localIso(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${offsetOf(date)}`;
}

function task(partial) {
  return {
    text: 'Task',
    windowStartMinutes: 9 * 60,
    limitMs: 60 * 60 * 1000,
    scheduledDate: '2026-12-16',
    ...partial,
  };
}

async function runTests() {
  const now = new Date(2026, 11, 16, 16, 25, 0);
  const sunday = new Date(2026, 11, 13);
  assert.strictEqual(sunday.getDay(), 0);
  assert.strictEqual(WEEKDAY_COLORS[0], '#B07CFF');
  assert.strictEqual(WEEKDAY_COLORS[new Date(2026, 11, 16).getDay()], '#A6EF2A');

  const feed = buildScheduleFeed({
    scheduleApiToken: 'should-not-leak',
    plannedSessions: [
      {
        id: 'home',
        name: 'Home',
        tasks: [
          task({
            text: '  Morning  ',
            windowStartMinutes: (10 * 60) + 5,
            scheduledDate: '2026-12-16',
            ganttColor: 'peach',
            ganttColorCustom: false,
            subtasks: [
              { text: 'Detergent', done: false },
              { text: 'Done already', done: true },
              { text: '   ', done: false },
              { text: 'Hang', done: false },
            ],
          }),
          task({
            text: 'Custom color',
            windowStartMinutes: 11 * 60,
            ganttColor: 'peach',
            ganttColorCustom: true,
          }),
          task({
            text: 'Hex color',
            windowStartMinutes: 12 * 60,
            ganttColor: '#abc',
            ganttColorCustom: true,
          }),
          task({ text: 'Free', freeTime: true, windowStartMinutes: 13 * 60 }),
          task({ text: 'No limit', limitMs: 0, windowStartMinutes: 14 * 60 }),
          task({ text: 'Unscheduled', windowStartMinutes: null }),
          task({ text: 'Too early', scheduledDate: '2026-12-08' }),
          task({ text: 'Range start', scheduledDate: '2026-12-09', windowStartMinutes: 8 * 60 }),
          task({ text: 'Range end', scheduledDate: '2027-01-13', windowStartMinutes: 8 * 60 }),
          task({ text: 'Too late', scheduledDate: '2027-01-14' }),
          task({ text: 'Missing date', scheduledDate: null, windowStartMinutes: 15 * 60 }),
          task({ text: 'Bad date', scheduledDate: '2026-02-31', windowStartMinutes: 15 * 60 + 30 }),
          task({ text: '   ' }),
          { text: 'Zebra', windowStartMinutes: 18 * 60, limitMs: 30 * 60 * 1000, scheduledDate: '2026-12-16' },
          { text: 'Alpha', windowStartMinutes: 18 * 60, limitMs: 30 * 60 * 1000, scheduledDate: '2026-12-16' },
          task({
            text: 'Late night',
            windowStartMinutes: 23 * 60,
            limitMs: 2 * 60 * 60 * 1000,
            scheduledDate: '2026-12-16',
            completed: true,
          }),
        ],
      },
    ],
    archivedPlannedSessions: [
      {
        id: 'old',
        name: 'Archived',
        tasks: [task({ text: 'Archived task', scheduledDate: '2026-12-16' })],
      },
    ],
    sessionTasks: [
      task({
        text: 'Queue named',
        sourceSessionName: 'Errands',
        scheduledDate: '2026-12-16',
        windowStartMinutes: 9 * 60,
      }),
      task({ text: 'Skip me', freeTime: true }),
      task({
        text: 'Queue plain',
        scheduledDate: '2026-12-17',
        windowStartMinutes: 9 * 60,
      }),
    ],
    sideEvents: [
      {
        id: 'wash',
        text: 'Washer / Dry Delivery',
        scheduledDate: '2026-12-16',
        windowStartMinutes: (10 * 60) + 5,
        limitMs: 45 * 60 * 1000,
        lane: 'below',
        ganttColor: 'gray',
      },
      {
        id: 'above',
        text: 'Above',
        scheduledDate: '2026-12-16',
        windowStartMinutes: 7 * 60,
        limitMs: 30 * 60 * 1000,
      },
      {
        text: 'Bad side',
        scheduledDate: 'tomorrow',
        windowStartMinutes: 8 * 60,
        limitMs: 30 * 60 * 1000,
      },
      {
        id: 'hex-side',
        text: 'Paint',
        scheduledDate: '2026-12-13',
        windowStartMinutes: 8 * 60,
        limitMs: 30 * 60 * 1000,
        lane: 'above',
        ganttColor: '#112233',
      },
      {
        id: 'holiday',
        text: 'Holiday',
        scheduledDate: '2026-12-16',
        windowStartMinutes: 0,
        limitMs: 24 * 60 * 60 * 1000,
        allDay: true,
        ganttColor: 'sky',
      },
      {
        id: 'trip',
        text: 'Trip',
        scheduledDate: '2026-12-18',
        endDate: '2026-12-19',
        windowStartMinutes: 0,
        limitMs: 24 * 60 * 60 * 1000,
        allDay: true,
        ganttColor: 'gold',
      },
    ],
  }, now);

  assert.strictEqual(feed.schemaVersion, 1);
  assert.strictEqual(typeof feed.schemaVersion, 'number');
  assert.strictEqual(feed.generatedAt, localIso(now));
  assert.ok(feed.timeZone);
  assert.strictEqual(feed.rangeStart, '2026-12-09');
  assert.strictEqual(feed.rangeEnd, '2027-01-13');
  assert.ok(feed.blocks.every((block) => (
    typeof block.title === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(block.date)
    && typeof block.start === 'string'
    && typeof block.end === 'string'
  )));
  assert.strictEqual(JSON.stringify(feed).includes('should-not-leak'), false);
  assert.strictEqual(JSON.stringify(feed).includes('Archived task'), false);
  assert.strictEqual(feed.blocks.some((block) => block.title === 'Free'), false);
  assert.strictEqual(feed.blocks.some((block) => block.title === 'Too early'), false);
  assert.strictEqual(feed.blocks.some((block) => block.title === 'Too late'), false);
  assert.strictEqual(feed.blocks.some((block) => block.title === 'Bad side'), false);
  assert.ok(feed.blocks.filter((block) => block.title !== 'Holiday' && block.title !== 'Trip').every((block) => block.allDay === false));
  const holiday = feed.blocks.find((block) => block.title === 'Holiday');
  assert.strictEqual(holiday.kind, 'sideEvent');
  assert.strictEqual(holiday.allDay, true);
  const tripBlocks = feed.blocks.filter((block) => block.title === 'Trip');
  assert.deepStrictEqual(tripBlocks.map((block) => block.date), ['2026-12-18', '2026-12-19']);
  assert.ok(tripBlocks.every((block) => block.allDay === true && block.kind === 'sideEvent'));

  const morning = feed.blocks.find((block) => block.title === 'Morning');
  const morningStart = new Date(2026, 11, 16, 10, 5, 0);
  const morningEnd = new Date(morningStart.getTime() + (60 * 60 * 1000));
  assert.strictEqual(morning.id, 'task:home:0');
  assert.strictEqual(morning.kind, 'task');
  assert.strictEqual(morning.date, '2026-12-16');
  assert.strictEqual(morning.start, localIso(morningStart));
  assert.ok(morning.start.endsWith(offsetOf(morningStart)));
  assert.strictEqual(morning.end, localIso(morningEnd));
  assert.strictEqual(morning.sideEvent, false);
  assert.strictEqual(morning.lane, null);
  assert.strictEqual(morning.completed, false);
  assert.strictEqual(morning.sourceList, 'Home');
  assert.strictEqual(morning.color, '#A6EF2A');
  assert.strictEqual(morning.subtasksLeft, 2);

  const custom = feed.blocks.find((block) => block.title === 'Custom color');
  assert.strictEqual(custom.color, '#FF7A3D');
  const hex = feed.blocks.find((block) => block.title === 'Hex color');
  assert.strictEqual(hex.color, '#AABBCC');

  const late = feed.blocks.find((block) => block.title === 'Late night');
  const lateStart = new Date(2026, 11, 16, 0, 0, 0, 0);
  lateStart.setMinutes(23 * 60);
  const lateEnd = new Date(lateStart.getTime() + (2 * 60 * 60 * 1000));
  assert.strictEqual(late.start, localIso(lateStart));
  assert.strictEqual(late.end, localIso(lateEnd));
  assert.strictEqual(late.completed, true);
  assert.notStrictEqual(late.date, late.end.slice(0, 10));

  assert.strictEqual(feed.blocks.find((block) => block.title === 'Missing date').date, '2026-12-16');
  assert.strictEqual(feed.blocks.find((block) => block.title === 'Bad date').date, '2026-12-16');
  assert.ok(feed.blocks.some((block) => block.title === 'Range start'));
  assert.ok(feed.blocks.some((block) => block.title === 'Range end'));

  const named = feed.blocks.find((block) => block.title === 'Queue named');
  assert.strictEqual(named.id, 'task:queue:0');
  assert.strictEqual(named.sourceList, 'Errands');
  const plain = feed.blocks.find((block) => block.title === 'Queue plain');
  assert.strictEqual(plain.id, 'task:queue:2');
  assert.strictEqual(plain.sourceList, 'Queue');

  const washer = feed.blocks.find((block) => block.title === 'Washer / Dry Delivery');
  assert.deepStrictEqual(
    {
      id: washer.id,
      kind: washer.kind,
      sideEvent: washer.sideEvent,
      lane: washer.lane,
      completed: washer.completed,
      sourceList: washer.sourceList,
      color: washer.color,
      subtasksLeft: washer.subtasksLeft,
      allDay: washer.allDay,
      start: washer.start,
    },
    {
      id: 'side:wash',
      kind: 'sideEvent',
      sideEvent: true,
      lane: 'below',
      completed: false,
      sourceList: null,
      color: '#B8BEC8',
      subtasksLeft: 0,
      allDay: false,
      start: localIso(morningStart),
    },
  );
  const above = feed.blocks.find((block) => block.title === 'Above');
  assert.strictEqual(above.lane, 'above');
  assert.strictEqual(above.color, '#B8BEC8');
  const paint = feed.blocks.find((block) => block.title === 'Paint');
  assert.strictEqual(paint.color, '#112233');
  assert.strictEqual(paint.date, '2026-12-13');
  assert.strictEqual(WEEKDAY_COLORS[new Date(2026, 11, 13).getDay()], '#B07CFF');

  const alphaIndex = feed.blocks.findIndex((block) => block.title === 'Alpha');
  const zebraIndex = feed.blocks.findIndex((block) => block.title === 'Zebra');
  assert.ok(alphaIndex >= 0 && alphaIndex < zebraIndex);
  const starts = feed.blocks.map((block) => Date.parse(block.start));
  const sorted = [...starts].sort((a, b) => a - b);
  assert.deepStrictEqual(starts, sorted);

  const titled = buildScheduleFeed({
    plannedSessions: [{
      id: 's',
      name: 'S',
      tasks: [
        { name: 'By name', windowStartMinutes: 600, limitMs: 60000, scheduledDate: '2026-12-16' },
        { title: 'By title', windowStartMinutes: 610, limitMs: 60000, scheduledDate: '2026-12-16' },
        { windowStartMinutes: 620, limitMs: 60000, scheduledDate: '2026-12-16' },
        { text: 'Broken', windowStartMinutes: null, limitMs: 60000, scheduledDate: '2026-12-16' },
        { text: 'No end', windowStartMinutes: 630, limitMs: 0, scheduledDate: '2026-12-16' },
      ],
    }],
    sideEvents: [
      { text: null, name: 'Washer / Dry Delivery', scheduledDate: 'nope', windowStartMinutes: 600, limitMs: 60000 },
    ],
  }, now);
  assert.deepStrictEqual(titled.blocks.map((block) => block.title), ['By name', 'By title', 'Untitled']);

  const ready = {
    labsFeatures: { scheduleApi: true },
    scheduleApiUnlocked: true,
    scheduleApiUrl: 'https://worker.example',
  };
  assert.strictEqual(isSchedulePushEnabled(ready, { isPublic: false, hasToken: true }), true);
  assert.strictEqual(isSchedulePushEnabled({ ...ready, scheduleApiUnlocked: false }, { isPublic: false, hasToken: true }), false);
  assert.strictEqual(isSchedulePushEnabled({ ...ready, scheduleApiUnlocked: false }, { isPublic: true, hasToken: true }), true);
  assert.strictEqual(isSchedulePushEnabled({ ...ready, labsFeatures: { scheduleApi: false } }, { isPublic: false, hasToken: true }), false);
  assert.strictEqual(isSchedulePushEnabled({ ...ready, scheduleApiUrl: '  ' }, { isPublic: false, hasToken: true }), false);
  assert.strictEqual(isSchedulePushEnabled(ready, { isPublic: false, hasToken: false }), false);

  let fetched = null;
  await pushScheduleFeed(feed, 'https://worker.example/', 'secret-token', async (url, init) => {
    fetched = { url, init };
    return { ok: true, status: 200, text: async () => '' };
  });
  assert.strictEqual(fetched.url, 'https://worker.example/schedule');
  assert.strictEqual(fetched.init.method, 'PUT');
  assert.strictEqual(fetched.init.headers.Authorization, 'Bearer secret-token');
  assert.strictEqual(fetched.init.headers['Content-Type'], 'application/json');
  assert.strictEqual(typeof fetched.init.body, 'string');
  const sent = JSON.parse(fetched.init.body);
  assert.strictEqual(typeof sent, 'object');
  assert.strictEqual(typeof sent.schemaVersion, 'number');
  assert.strictEqual(sent.schemaVersion, 1);
  assert.strictEqual(sent.rangeStart, '2026-12-09');
  assert.strictEqual(sent.rangeEnd, '2027-01-13');

  let called = false;
  await assert.rejects(
    () => pushScheduleFeed(feed, 'http://worker.example', 'secret-token', async () => {
      called = true;
      return { ok: true, status: 200, text: async () => '' };
    }),
    /https/,
  );
  assert.strictEqual(called, false);

  await assert.rejects(
    () => pushScheduleFeed(feed, 'https://worker.example/schedule', 'secret-token', async () => ({
      ok: false,
      status: 401,
      text: async () => 'nope',
    })),
    /401/,
  );

  await assert.rejects(
    () => pushScheduleFeed(feed, 'https://worker.example', 'secret-token', async () => ({
      ok: false,
      status: 400,
      text: async () => JSON.stringify({
        error: 'Invalid schedule',
        detail: 'blocks[3].title must be a string',
      }),
    })),
    (err) => {
      assert.strictEqual(err.message, 'Push failed (400): Invalid schedule: blocks[3].title must be a string');
      return true;
    },
  );

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'supaslash-schedule-'));
  const calls = [];
  const store = createDataStore({
    getPath(name) {
      if (name === 'userData') return dir;
      if (name === 'documents') return path.join(dir, 'Documents');
      if (name === 'appData') return path.join(dir, 'AppData');
      throw new Error(name);
    },
  }, {
    onFullSave(data) {
      calls.push(data);
    },
  });
  store.savePrimarySync({ sessionTasks: [{ text: 'tick' }] }, { progressOnly: true, rotateBackups: false });
  assert.strictEqual(calls.length, 0);
  const noisy = createDataStore({
    getPath(name) {
      if (name === 'userData') return path.join(dir, 'hook');
      if (name === 'documents') return path.join(dir, 'hook-docs');
      if (name === 'appData') return path.join(dir, 'hook-app');
      throw new Error(name);
    },
  }, {
    onFullSave() {
      throw new Error('boom');
    },
  });
  assert.doesNotThrow(() => noisy.savePrimarySync({ sessionTasks: [] }, { rotateBackups: false }));
  store.savePrimarySync({
    sessionTasks: [],
    scheduleApiUrl: 'https://worker.example',
    scheduleApiToken: 'super-secret-token',
    pushToken: 'super-secret-token',
  }, { rotateBackups: false });
  assert.strictEqual(calls.length, 1);
  assert.strictEqual(calls[0].scheduleApiToken, undefined);
  assert.strictEqual(calls[0].scheduleApiUrl, 'https://worker.example');
  const saved = JSON.parse(fs.readFileSync(path.join(dir, 'supaslash-data.json'), 'utf8'));
  assert.strictEqual(saved.scheduleApiToken, undefined);
  assert.strictEqual(saved.pushToken, undefined);
  assert.strictEqual(JSON.stringify(saved).includes('super-secret-token'), false);
}

function finishInElectron() {
  const { app, safeStorage } = require('electron');
  app.whenReady().then(() => {
    try {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'supaslash-token-'));
      const secret = 'super-secret-token-value';
      writeScheduleToken(dir, secret, safeStorage);
      const filePath = path.join(dir, SCHEDULE_TOKEN_FILENAME);
      const raw = fs.readFileSync(filePath);
      assert.ok(!raw.includes(secret));
      assert.ok(!raw.includes(Buffer.from(secret)));
      assert.strictEqual(readScheduleToken(dir, safeStorage), secret);
      assert.strictEqual(hasScheduleToken(dir, safeStorage), true);
      clearScheduleToken(dir);
      assert.strictEqual(hasScheduleToken(dir, safeStorage), false);
      assert.strictEqual(fs.existsSync(filePath), false);
      console.log('schedule feed tests passed');
      app.exit(0);
    } catch (err) {
      console.error(err);
      app.exit(1);
    }
  }).catch((err) => {
    console.error(err);
    app.exit(1);
  });
}

runTests().then(() => {
  if (process.versions.electron) {
    finishInElectron();
    return;
  }
  console.log('schedule feed tests passed');
  process.exit(0);
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
