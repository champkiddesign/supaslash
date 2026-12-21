const path = require('path');
const fs = require('fs');

const BACKUP_COUNT = 5;
const DOCUMENTS_BACKUP_DEBOUNCE_MS = 60000;
const DOCUMENTS_BACKUP_RETENTION_MONTHS = 2;
const DATA_FILENAME = 'supaslash-data.json';
const DOCUMENTS_BACKUP_NAME_RE = /^supaslash-data-(\d{4})-(\d{2})-(\d{2})-(\d{2})(\d{2})(\d{2})(?:-(\d+))?\.json$/;
const PROGRESS_FILENAME = 'supaslash-progress.json';
const LOGO_FILENAME = 'supaslash-invoice-logo.txt';
const PROGRESS_KEYS = [
  'sessionTasks',
  'elapsedMs',
  'isRunning',
  'totalSessionMs',
  'focusTaskIndex',
  'currentIndex',
  'limitExpired',
  'limitExpiredKind',
  'taskOvertimeMode',
  'mode',
  'timerView',
  'activeSessionRunId',
  'activeSessionStartedAt',
  'activeSessionName',
  'designSprintMode',
  'designSprintFullscreen',
  'designSprintShowTime',
  'designSprintShowBigTimer',
  'designSprintShowLeft',
  'designSprintShowClock',
  'designSprintShowPomodoro',
  'designSprintShowProgress',
  'designSprintShowColors',
  'pomodoroWorkMs',
  'pomodoroOnBreak',
  'pomodoroBreakElapsedMs',
];
const LEGACY_DATA_FILENAME = 'slash-it-data.json';
const DOCUMENTS_DIR_NAME = 'SupaSlash';
const LEGACY_DOCUMENTS_DIR_NAME = 'Slash It';
const LEGACY_APP_SUPPORT_DIR = 'Slash It';
const LEGACY_DEV_APP_SUPPORT_DIR = 'slash-it';

function getDefaultData() {
  return {
    tasks: [],
    plannedSessions: [],
    expandedSessionId: null,
    currentIndex: 0,
    focusTaskIndex: 0,
    elapsedMs: 0,
    isRunning: false,
    mode: 'edit',
  };
}

function isValidData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (Array.isArray(data.sessionTasks)) return true;
  if (Array.isArray(data.tasks)) return true;
  if (Array.isArray(data.plannedSessions)) return true;
  return false;
}

function parseDataContent(content) {
  try {
    const data = JSON.parse(content);
    return isValidData(data) ? data : null;
  } catch {
    return null;
  }
}

function isInvoiceLogo(value) {
  return typeof value === 'string' && value.startsWith('data:image/');
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function formatDocumentsBackupStamp(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
}

function documentsBackupFileName(date, collisionIndex = 1) {
  const stamp = formatDocumentsBackupStamp(date);
  if (collisionIndex > 1) return `supaslash-data-${stamp}-${collisionIndex}.json`;
  return `supaslash-data-${stamp}.json`;
}

function parseDocumentsBackupName(fileName) {
  const match = DOCUMENTS_BACKUP_NAME_RE.exec(fileName);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hours = Number(match[4]);
  const minutes = Number(match[5]);
  const seconds = Number(match[6]);
  const collision = match[7] ? Number(match[7]) : 1;
  const date = new Date(year, month - 1, day, hours, minutes, seconds);

  if (
    date.getFullYear() !== year
    || date.getMonth() !== month - 1
    || date.getDate() !== day
    || date.getHours() !== hours
    || date.getMinutes() !== minutes
    || date.getSeconds() !== seconds
    || (match[7] && collision < 2)
  ) {
    return null;
  }

  return { date, collision, fileName };
}

function getDocumentsBackupRetentionCutoff(now = new Date()) {
  const cutoff = new Date(now.getTime());
  cutoff.setMonth(cutoff.getMonth() - DOCUMENTS_BACKUP_RETENTION_MONTHS);
  return cutoff;
}

function getDocumentsBackupWeekKey(date) {
  const day = date.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() + mondayOffset);
  return `${monday.getFullYear()}-${pad2(monday.getMonth() + 1)}-${pad2(monday.getDate())}`;
}

function createDataStore(app, hooks = {}) {
  const onFullSave = typeof hooks.onFullSave === 'function' ? hooks.onFullSave : null;
  let lastDocumentsBackupAt = null;
  let pendingDocumentsContent = null;
  let documentsBackupTimer = null;
  let cachedLogo = null;

  function getPrimaryPath() {
    return path.join(app.getPath('userData'), DATA_FILENAME);
  }

  function getBackupsDir() {
    return path.join(app.getPath('userData'), 'backups');
  }

  function getBackupPath(index) {
    return path.join(getBackupsDir(), `${DATA_FILENAME.replace('.json', '')}.bak.${index}.json`);
  }

  function getDocumentsDir() {
    return path.join(app.getPath('documents'), DOCUMENTS_DIR_NAME);
  }

  function getDocumentsDataPath() {
    return path.join(getDocumentsDir(), DATA_FILENAME);
  }

  function listDocumentsBackupFiles() {
    const documentsDir = getDocumentsDir();
    if (!fs.existsSync(documentsDir)) return [];

    return fs.readdirSync(documentsDir)
      .map((fileName) => {
        const parsed = parseDocumentsBackupName(fileName);
        if (!parsed) return null;
        return {
          ...parsed,
          path: path.join(documentsDir, fileName),
        };
      })
      .filter(Boolean)
      .sort((left, right) => {
        const timeDiff = right.date.getTime() - left.date.getTime();
        if (timeDiff !== 0) return timeDiff;
        return right.collision - left.collision;
      });
  }

  function getNewestDocumentsBackup() {
    for (const backup of listDocumentsBackupFiles()) {
      if (readDataFile(backup.path)) return backup;
    }
    return null;
  }

  function getNewestDocumentsBackupPath() {
    const newest = getNewestDocumentsBackup();
    if (newest) return newest.path;
    if (fs.existsSync(getDocumentsDataPath())) return getDocumentsDataPath();
    return null;
  }

  function nextDocumentsBackupPath(now = new Date()) {
    const documentsDir = getDocumentsDir();
    let collisionIndex = 1;
    let filePath = path.join(documentsDir, documentsBackupFileName(now, collisionIndex));
    while (fs.existsSync(filePath)) {
      collisionIndex += 1;
      filePath = path.join(documentsDir, documentsBackupFileName(now, collisionIndex));
    }
    return filePath;
  }

  function pruneDocumentsBackups(now = new Date()) {
    const cutoff = getDocumentsBackupRetentionCutoff(now);
    const weeklyKeep = new Set();

    for (const backup of listDocumentsBackupFiles()) {
      if (backup.date >= cutoff) continue;

      const weekKey = getDocumentsBackupWeekKey(backup.date);
      if (!weeklyKeep.has(weekKey)) {
        weeklyKeep.add(weekKey);
        continue;
      }

      try {
        fs.unlinkSync(backup.path);
      } catch (err) {
        console.error('Failed to prune Documents backup:', backup.path, err);
      }
    }
  }

  async function documentsBackupMatchesContent(content) {
    const newestPath = getNewestDocumentsBackupPath();
    if (!newestPath) return false;
    try {
      const existing = await fs.promises.readFile(newestPath, 'utf8');
      return existing === content;
    } catch {
      return false;
    }
  }

  function getLogoPath() {
    return path.join(app.getPath('userData'), LOGO_FILENAME);
  }

  function getDocumentsLogoPath() {
    return path.join(getDocumentsDir(), LOGO_FILENAME);
  }

  function readLogoAt(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return isInvoiceLogo(content) ? content : '';
    } catch {
      return '';
    }
  }

  function ensureCachedLogo() {
    if (cachedLogo === null) cachedLogo = readLogoAt(getLogoPath());
    return cachedLogo;
  }

  function writeLogoFile(logo) {
    atomicWriteSync(getLogoPath(), logo);
    try {
      atomicWriteSync(getDocumentsLogoPath(), logo);
    } catch (err) {
      console.error('Failed to copy invoice logo to Documents:', err);
    }
    cachedLogo = logo;
  }

  function clearLogoFile() {
    [getLogoPath(), getDocumentsLogoPath()].forEach((filePath) => {
      try {
        fs.unlinkSync(filePath);
      } catch {
        // no logo file to remove
      }
    });
    cachedLogo = '';
  }

  function invoiceSettingsForDisk(invoiceSettings) {
    const source = invoiceSettings && typeof invoiceSettings === 'object' ? invoiceSettings : {};
    const next = { ...source };
    if (!Object.prototype.hasOwnProperty.call(source, 'logoDataUrl')) {
      delete next.logoDataUrl;
      return next;
    }
    const logo = isInvoiceLogo(source.logoDataUrl) ? source.logoDataUrl : '';
    delete next.logoDataUrl;
    if (logo) {
      if (logo !== ensureCachedLogo()) writeLogoFile(logo);
      return next;
    }
    if (ensureCachedLogo()) clearLogoFile();
    return next;
  }

  function attachInvoiceLogo(data) {
    const source = data.invoiceSettings && typeof data.invoiceSettings === 'object' ? data.invoiceSettings : {};
    const inline = isInvoiceLogo(source.logoDataUrl) ? source.logoDataUrl : '';
    const fileLogo = readLogoAt(getLogoPath());
    const logo = inline || fileLogo;
    if (inline && inline !== fileLogo) {
      try {
        writeLogoFile(inline);
      } catch (err) {
        console.error('Failed to migrate invoice logo:', err);
        cachedLogo = inline;
      }
    } else {
      cachedLogo = logo;
    }
    const invoiceSettings = { ...source };
    if (logo) invoiceSettings.logoDataUrl = logo;
    else delete invoiceSettings.logoDataUrl;
    return { ...data, invoiceSettings };
  }

  function importRestoredData(data, sourcePath) {
    const source = data.invoiceSettings && typeof data.invoiceSettings === 'object' ? { ...data.invoiceSettings } : {};
    if (!isInvoiceLogo(source.logoDataUrl) && sourcePath) {
      const sibling = readLogoAt(path.join(path.dirname(sourcePath), LOGO_FILENAME));
      if (sibling) source.logoDataUrl = sibling;
    }
    const restored = { ...data, invoiceSettings: source };
    savePrimarySync(restored);
    return restored;
  }

  function getLegacyAppSupportDir(appSupportDirName) {
    return path.join(app.getPath('appData'), appSupportDirName);
  }

  function getLegacyPrimaryPath(appSupportDirName) {
    return path.join(getLegacyAppSupportDir(appSupportDirName), LEGACY_DATA_FILENAME);
  }

  function getLegacyBackupPath(appSupportDirName, index) {
    return path.join(getLegacyAppSupportDir(appSupportDirName), 'backups', `${LEGACY_DATA_FILENAME.replace('.json', '')}.bak.${index}.json`);
  }

  function getLegacyDocumentsDataPath() {
    return path.join(app.getPath('documents'), LEGACY_DOCUMENTS_DIR_NAME, LEGACY_DATA_FILENAME);
  }

  function getLegacyLoadCandidates() {
    const appSupportDirs = [LEGACY_APP_SUPPORT_DIR, LEGACY_DEV_APP_SUPPORT_DIR];
    const candidates = [];

    for (const appSupportDirName of appSupportDirs) {
      candidates.push({
        source: `legacy.primary.${appSupportDirName}`,
        path: getLegacyPrimaryPath(appSupportDirName),
      });

      for (let index = 1; index <= BACKUP_COUNT; index += 1) {
        candidates.push({
          source: `legacy.backup.${appSupportDirName}.${index}`,
          path: getLegacyBackupPath(appSupportDirName, index),
        });
      }
    }

    candidates.push({
      source: 'legacy.documents',
      path: getLegacyDocumentsDataPath(),
    });

    return candidates;
  }

  function atomicWriteSync(filePath, content) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const tempPath = `${filePath}.tmp.${process.pid}`;
    fs.writeFileSync(tempPath, content, 'utf8');
    fs.renameSync(tempPath, filePath);
  }

  async function atomicWrite(filePath, content) {
    await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
    const tempPath = `${filePath}.tmp.${process.pid}`;
    await fs.promises.writeFile(tempPath, content, 'utf8');
    await fs.promises.rename(tempPath, filePath);
  }

  function rotateBackups(primaryPath) {
    const backupsDir = getBackupsDir();
    fs.mkdirSync(backupsDir, { recursive: true });

    const oldestBackup = getBackupPath(BACKUP_COUNT);
    if (fs.existsSync(oldestBackup)) {
      fs.unlinkSync(oldestBackup);
    }

    for (let index = BACKUP_COUNT - 1; index >= 1; index -= 1) {
      const fromPath = getBackupPath(index);
      const toPath = getBackupPath(index + 1);
      if (fs.existsSync(fromPath)) {
        fs.renameSync(fromPath, toPath);
      }
    }

    if (fs.existsSync(primaryPath)) {
      fs.copyFileSync(primaryPath, getBackupPath(1));
    }
  }

  function readDataFile(filePath) {
    if (!fs.existsSync(filePath)) return null;
    try {
      return parseDataContent(fs.readFileSync(filePath, 'utf8'));
    } catch {
      return null;
    }
  }

  function readRawDataFile(filePath) {
    if (!fs.existsSync(filePath)) return null;
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return parseDataContent(content) ? content : null;
    } catch {
      return null;
    }
  }

  function migrateLegacyData(source, filePath) {
    const content = readRawDataFile(filePath);
    if (!content) return null;

    const data = parseDataContent(content);
    if (!data) return null;

    console.log(`Migrating data from ${source}: ${filePath}`);
    const primaryPath = getPrimaryPath();
    atomicWriteSync(primaryPath, content);
    scheduleDocumentsBackup(content);
    return { data, source: `migrated.${source}` };
  }

  function loadDataWithFallback() {
    const candidates = [
      { source: 'primary', path: getPrimaryPath() },
      ...Array.from({ length: BACKUP_COUNT }, (_, index) => ({
        source: `backup.${index + 1}`,
        path: getBackupPath(index + 1),
      })),
      ...listDocumentsBackupFiles().map((backup, index) => ({
        source: `documents.${index + 1}`,
        path: backup.path,
      })),
      { source: 'documents', path: getDocumentsDataPath() },
    ];

    for (const candidate of candidates) {
      const data = readDataFile(candidate.path);
      if (data) {
        return { data, source: candidate.source };
      }
    }

    for (const candidate of getLegacyLoadCandidates()) {
      const migrated = migrateLegacyData(candidate.source, candidate.path);
      if (migrated) {
        return migrated;
      }
    }

    return { data: getDefaultData(), source: 'default' };
  }

  function getProgressPath() {
    return path.join(app.getPath('userData'), PROGRESS_FILENAME);
  }

  function clearProgressFile() {
    try {
      fs.unlinkSync(getProgressPath());
    } catch {
      // no progress file to remove
    }
  }

  function readProgressFile() {
    const filePath = getProgressPath();
    if (!fs.existsSync(filePath)) return null;
    try {
      const progress = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (!progress || typeof progress !== 'object' || !Number.isFinite(progress.savedAt)) return null;
      return progress;
    } catch {
      return null;
    }
  }

  function applyProgressFile(data) {
    const progress = readProgressFile();
    if (!progress) return data;
    if (progress.savedAt <= (data.progressSavedAt || 0)) {
      clearProgressFile();
      return data;
    }
    const merged = { ...data };
    PROGRESS_KEYS.forEach((key) => {
      if (progress[key] !== undefined) merged[key] = progress[key];
    });
    return merged;
  }

  function saveProgressSync(data) {
    const progress = { savedAt: Date.now() };
    PROGRESS_KEYS.forEach((key) => {
      if (data[key] !== undefined) progress[key] = data[key];
    });
    const content = JSON.stringify(progress);
    atomicWriteSync(getProgressPath(), content);
    return content;
  }

  function loadData() {
    return attachInvoiceLogo(applyProgressFile(loadDataWithFallback().data));
  }

  async function writeDocumentsBackup(content, options = {}) {
    if (options.skipIfUnchanged && await documentsBackupMatchesContent(content)) {
      pendingDocumentsContent = null;
      const newestPath = getNewestDocumentsBackupPath();
      if (newestPath) {
        try {
          lastDocumentsBackupAt = fs.statSync(newestPath).mtimeMs;
        } catch {
          lastDocumentsBackupAt = lastDocumentsBackupAt || Date.now();
        }
      }
      return lastDocumentsBackupAt;
    }

    const documentsPath = nextDocumentsBackupPath();
    await atomicWrite(documentsPath, content);
    pruneDocumentsBackups();
    lastDocumentsBackupAt = Date.now();
    pendingDocumentsContent = null;
    return lastDocumentsBackupAt;
  }

  function scheduleDocumentsBackup(content) {
    pendingDocumentsContent = content;
    if (documentsBackupTimer) clearTimeout(documentsBackupTimer);
    documentsBackupTimer = setTimeout(() => {
      documentsBackupTimer = null;
      writeDocumentsBackup(pendingDocumentsContent, { skipIfUnchanged: true }).catch((err) => {
        console.error('Failed to write Documents backup:', err);
      });
    }, DOCUMENTS_BACKUP_DEBOUNCE_MS);
  }

  async function flushDocumentsBackup() {
    if (documentsBackupTimer) {
      clearTimeout(documentsBackupTimer);
      documentsBackupTimer = null;
    }

    let content = pendingDocumentsContent;
    if (!content) {
      const primaryPath = getPrimaryPath();
      if (fs.existsSync(primaryPath)) {
        content = await fs.promises.readFile(primaryPath, 'utf8');
      }
    }

    if (!content) return lastDocumentsBackupAt;

    try {
      return await writeDocumentsBackup(content, { skipIfUnchanged: true });
    } catch (err) {
      console.error('Failed to flush Documents backup:', err);
      return lastDocumentsBackupAt;
    }
  }

  function savePrimarySync(data, options = {}) {
    if (options.progressOnly) {
      return saveProgressSync(data);
    }

    const stamped = {
      ...data,
      invoiceSettings: invoiceSettingsForDisk(data.invoiceSettings),
      progressSavedAt: Date.now(),
    };
    delete stamped.scheduleApiToken;
    delete stamped.pushToken;
    const content = JSON.stringify(stamped, null, 2);
    const primaryPath = getPrimaryPath();
    const rotateBackupsOnSave = options.rotateBackups !== false;
    if (rotateBackupsOnSave) rotateBackups(primaryPath);
    atomicWriteSync(primaryPath, content);
    clearProgressFile();
    scheduleDocumentsBackup(content);
    if (onFullSave) {
      try {
        const forHook = { ...data };
        delete forHook.scheduleApiToken;
        delete forHook.pushToken;
        onFullSave(forHook);
      } catch (err) {
        console.error('Full save hook failed:', err);
      }
    }
    return content;
  }

  async function saveDataPipeline(data, options) {
    savePrimarySync(data, options);
  }

  function saveDataAsync(data, options) {
    try {
      savePrimarySync(data, options);
    } catch (err) {
      console.error('Failed to save data:', err);
    }
  }

  async function backupDocumentsNow() {
    if (documentsBackupTimer) {
      clearTimeout(documentsBackupTimer);
      documentsBackupTimer = null;
    }

    const primaryPath = getPrimaryPath();
    if (!fs.existsSync(primaryPath)) {
      return lastDocumentsBackupAt;
    }
    const content = await fs.promises.readFile(primaryPath, 'utf8');
    if (!parseDataContent(content)) {
      throw new Error('Primary data file is invalid');
    }
    return writeDocumentsBackup(content);
  }

  function getDocumentsBackupTimestamp() {
    if (lastDocumentsBackupAt) return lastDocumentsBackupAt;
    const documentsPath = getNewestDocumentsBackupPath();
    if (!documentsPath) return null;
    try {
      return fs.statSync(documentsPath).mtimeMs;
    } catch {
      return null;
    }
  }

  function getDataInfo() {
    return {
      primaryPath: getPrimaryPath(),
      documentsPath: getNewestDocumentsBackupPath() || getDocumentsDataPath(),
      documentsDir: getDocumentsDir(),
      lastDocumentsBackupAt: getDocumentsBackupTimestamp(),
    };
  }

  return {
    loadData,
    loadDataWithFallback,
    saveDataPipeline,
    saveDataAsync,
    savePrimarySync,
    importRestoredData,
    flushDocumentsBackup,
    backupDocumentsNow,
    getDataInfo,
    getDocumentsDir,
    parseDataContent,
    isValidData,
    getDefaultData,
  };
}

module.exports = { createDataStore, getDefaultData, isValidData, parseDataContent };
