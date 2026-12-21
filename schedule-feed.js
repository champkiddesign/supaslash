const fs = require('fs');
const path = require('path');

const SCHEDULE_TOKEN_FILENAME = 'schedule-api-token.bin';
const SCHEDULE_PUSH_TIMEOUT_MS = 15000;
const RANGE_DAYS_BEFORE = 7;
const RANGE_DAYS_AFTER = 28;

const GANTT_COLORS = {
  peach: '#FF7A3D',
  gold: '#FFC21A',
  lime: '#A6EF2A',
  mint: '#2ED9A8',
  sky: '#3AA8FF',
  lilac: '#B07CFF',
  pink: '#FF4D8D',
  coral: '#FF5A4F',
  gray: '#B8BEC8',
};

// Sunday first, matching the scheduler weekday colors.
const WEEKDAY_COLORS = [
  '#B07CFF',
  '#3AA8FF',
  '#2ED9A8',
  '#A6EF2A',
  '#FFC21A',
  '#FF7A3D',
  '#FF4D8D',
];

const SIDE_EVENT_FALLBACK_COLOR = '#B8BEC8';

function dateKeyFromDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  date.setHours(0, 0, 0, 0);
  return date;
}

function addDays(dateKey, days) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  date.setDate(date.getDate() + days);
  return dateKeyFromDate(date);
}

function formatLocalIso(date) {
  const pad = (value) => String(value).padStart(2, '0');
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absolute = Math.abs(offsetMinutes);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${sign}${pad(Math.floor(absolute / 60))}:${pad(absolute % 60)}`;
}

function localTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

function normalizeHex(value) {
  const raw = String(value || '').trim();
  const short = raw.match(/^#?([0-9a-fA-F]{3})$/);
  if (short) {
    const [red, green, blue] = short[1].split('');
    return `#${red}${red}${green}${green}${blue}${blue}`.toUpperCase();
  }
  const match = raw.match(/^#?([0-9a-fA-F]{6})$/);
  return match ? `#${match[1].toUpperCase()}` : null;
}

function resolveNamedColor(value) {
  if (typeof value !== 'string') return null;
  const named = GANTT_COLORS[value.trim()];
  if (named) return named;
  return normalizeHex(value);
}

function weekdayColor(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return null;
  return WEEKDAY_COLORS[date.getDay()] || null;
}

function taskColor(task, dateKey) {
  if (task?.ganttColorCustom) {
    const custom = resolveNamedColor(task.ganttColor);
    if (custom) return custom;
  }
  return weekdayColor(dateKey) || SIDE_EVENT_FALLBACK_COLOR;
}

function sideEventColor(event) {
  return resolveNamedColor(event?.ganttColor) || SIDE_EVENT_FALLBACK_COLOR;
}

function integerMinutes(value) {
  if (value == null || value === '') return null;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 1439) return null;
  return parsed;
}

function positiveLimitMs(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

function trimmedText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function blockTitle(item) {
  const value = item?.text || item?.name || item?.title || 'Untitled';
  const title = typeof value === 'string' ? value.trim() : String(value).trim();
  return title || 'Untitled';
}

function isIsoInstant(value) {
  return typeof value === 'string' && value.length > 0 && !Number.isNaN(Date.parse(value));
}

function subtasksLeft(task) {
  if (!Array.isArray(task?.subtasks)) return 0;
  return task.subtasks.filter((item) => {
    if (!item || typeof item !== 'object') return false;
    return trimmedText(item.text) && !item.done;
  }).length;
}

function scheduleBounds(dateKey, windowStartMinutes, limitMs) {
  const midnight = parseDateKey(dateKey);
  if (!midnight) return null;
  const start = new Date(midnight.getTime());
  start.setMinutes(windowStartMinutes);
  const end = new Date(start.getTime() + limitMs);
  return { start, end };
}

function isSchedulePushEnabled(data, { isPublic = false, hasToken = false } = {}) {
  if (!data || typeof data !== 'object') return false;
  if (!(isPublic || data.scheduleApiUnlocked)) return false;
  const labs = data.labsFeatures;
  if (!labs || typeof labs !== 'object' || !labs.scheduleApi) return false;
  const url = typeof data.scheduleApiUrl === 'string' ? data.scheduleApiUrl.trim() : '';
  return !!url && !!hasToken;
}

function asDate(now) {
  if (now instanceof Date && !Number.isNaN(now.getTime())) return now;
  if (typeof now === 'number' && Number.isFinite(now)) {
    const date = new Date(now);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return new Date();
}

function buildScheduleFeed(data, now = new Date()) {
  const nowDate = asDate(now);
  const today = dateKeyFromDate(nowDate);
  const rangeStartKey = addDays(today, -RANGE_DAYS_BEFORE);
  const rangeEndKey = addDays(today, RANGE_DAYS_AFTER);
  const blocks = [];

  const sessions = Array.isArray(data?.plannedSessions) ? data.plannedSessions : [];
  sessions.forEach((session) => {
    const tasks = Array.isArray(session?.tasks) ? session.tasks : [];
    const sessionId = session?.id == null || session.id === '' ? 'session' : String(session.id);
    const sourceList = trimmedText(session?.name) || 'Session';
    tasks.forEach((task, index) => {
      const block = taskBlock(task, {
        id: `task:${sessionId}:${index}`,
        sourceList,
        today,
        rangeStartKey,
        rangeEndKey,
      });
      if (block) blocks.push(block);
    });
  });

  const queue = Array.isArray(data?.sessionTasks) ? data.sessionTasks : [];
  queue.forEach((task, index) => {
    const sourceList = trimmedText(task?.sourceSessionName) || 'Queue';
    const block = taskBlock(task, {
      id: `task:queue:${index}`,
      sourceList,
      today,
      rangeStartKey,
      rangeEndKey,
    });
    if (block) blocks.push(block);
  });

  const sideEvents = Array.isArray(data?.sideEvents) ? data.sideEvents : [];
  sideEvents.forEach((event, index) => {
    allDayCoveredDates(event).forEach((date) => {
      const block = sideEventBlock(
        date === event?.scheduledDate ? event : { ...event, scheduledDate: date },
        index,
        rangeStartKey,
        rangeEndKey,
      );
      if (!block) return;
      if (event?.allDay && date !== event.scheduledDate) {
        block.id = `${block.id}:${date}`;
      }
      blocks.push(block);
    });
  });

  blocks.sort((a, b) => {
    const startDelta = Date.parse(a.start) - Date.parse(b.start);
    if (startDelta) return startDelta;
    return a.title.localeCompare(b.title);
  });

  return {
    schemaVersion: 1,
    generatedAt: formatLocalIso(nowDate),
    timeZone: localTimeZone() || 'UTC',
    rangeStart: rangeStartKey,
    rangeEnd: rangeEndKey,
    blocks,
  };
}

function taskBlock(task, { id, sourceList, today, rangeStartKey, rangeEndKey }) {
  if (!task || typeof task !== 'object' || task.freeTime) return null;
  const windowStartMinutes = integerMinutes(task.windowStartMinutes);
  const limitMs = positiveLimitMs(task.limitMs);
  if (windowStartMinutes == null || limitMs == null) return null;
  const date = parseDateKey(task.scheduledDate) ? task.scheduledDate : today;
  if (!parseDateKey(date) || date < rangeStartKey || date > rangeEndKey) return null;
  const bounds = scheduleBounds(date, windowStartMinutes, limitMs);
  if (!bounds) return null;
  return finishBlock({
    id,
    kind: 'task',
    title: blockTitle(task),
    date,
    start: formatLocalIso(bounds.start),
    end: formatLocalIso(bounds.end),
    allDay: false,
    sideEvent: false,
    lane: null,
    completed: !!task.completed,
    sourceList: typeof sourceList === 'string' && sourceList ? sourceList : 'Session',
    color: taskColor(task, date),
    subtasksLeft: subtasksLeft(task),
  });
}

function finishBlock(block) {
  if (!block || typeof block !== 'object') return null;
  const title = typeof block.title === 'string' && block.title.trim() ? block.title.trim() : 'Untitled';
  if (!parseDateKey(block.date) || !isIsoInstant(block.start) || !isIsoInstant(block.end)) return null;
  return { ...block, title };
}

function allDayCoveredDates(event) {
  const start = parseDateKey(event?.scheduledDate) ? event.scheduledDate : null;
  if (!start) return [];
  if (!event?.allDay) return [start];
  const end = parseDateKey(event.endDate) && event.endDate >= start ? event.endDate : start;
  const dates = [];
  let cursor = start;
  let guard = 0;
  while (cursor <= end && guard < 400) {
    dates.push(cursor);
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return dates;
}

function sideEventBlock(event, index, rangeStartKey, rangeEndKey) {
  if (!event || typeof event !== 'object') return null;
  const date = parseDateKey(event.scheduledDate) ? event.scheduledDate : null;
  const windowStartMinutes = integerMinutes(event.windowStartMinutes);
  const limitMs = positiveLimitMs(event.limitMs);
  if (!date || windowStartMinutes == null || limitMs == null) return null;
  if (date < rangeStartKey || date > rangeEndKey) return null;
  const bounds = scheduleBounds(date, windowStartMinutes, limitMs);
  if (!bounds) return null;
  const id = trimmedText(event.id) || String(index);
  return finishBlock({
    id: `side:${id}`,
    kind: 'sideEvent',
    title: blockTitle(event),
    date,
    start: formatLocalIso(bounds.start),
    end: formatLocalIso(bounds.end),
    allDay: !!event.allDay,
    sideEvent: true,
    lane: event.lane === 'below' ? 'below' : 'above',
    completed: false,
    sourceList: null,
    color: sideEventColor(event),
    subtasksLeft: 0,
  });
}

function scheduleEndpoint(url) {
  let parsed;
  try {
    parsed = new URL(String(url || '').trim());
  } catch {
    throw new Error('Worker URL is invalid.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Worker URL must use https.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Worker URL is invalid.');
  }
  const basePath = parsed.pathname.replace(/\/+$/, '');
  parsed.pathname = basePath.endsWith('/schedule') ? basePath : `${basePath}/schedule`;
  parsed.hash = '';
  return parsed.toString();
}

function defaultNetFetch(input, init) {
  const { net } = require('electron');
  return net.fetch(input, init);
}

function pushErrorText(value) {
  if (typeof value === 'string') return value.trim();
  if (value == null || value === '') return '';
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

async function workerPushError(response) {
  const status = response && Number(response.status) ? Number(response.status) : 0;
  let payload = null;
  try {
    const raw = typeof response?.text === 'function' ? await response.text() : '';
    if (typeof raw === 'string' && raw.trim()) {
      try {
        payload = JSON.parse(raw);
      } catch {
        payload = { detail: raw.trim() };
      }
    }
  } catch {
    payload = null;
  }
  const error = pushErrorText(payload?.error);
  const detail = pushErrorText(payload?.detail);
  const suffix = error && detail && error !== detail ? `${error}: ${detail}` : (detail || error);
  const prefix = status ? `Push failed (${status})` : 'Push failed';
  return suffix ? `${prefix}: ${suffix}` : `${prefix}.`;
}

async function pushScheduleFeed(feed, url, token, fetchImpl) {
  const endpoint = scheduleEndpoint(url);
  const secret = typeof token === 'string' ? token.trim() : '';
  if (!secret) throw new Error('Add a push token.');
  const doFetch = fetchImpl || defaultNetFetch;
  const body = typeof feed === 'string' ? feed : JSON.stringify(feed);
  const controller = new AbortController();
  let timer;
  try {
    const response = await Promise.race([
      doFetch(endpoint, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${secret}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body,
        signal: controller.signal,
      }),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          const error = new Error('Sync timed out.');
          error.name = 'AbortError';
          reject(error);
        }, SCHEDULE_PUSH_TIMEOUT_MS);
      }),
    ]);
    if (!response || !response.ok) {
      throw new Error(await workerPushError(response));
    }
    if (typeof response.text === 'function') {
      try {
        await response.text();
      } catch {
        // The push already succeeded; ignore a body read failure.
      }
    }
  } finally {
    clearTimeout(timer);
  }
}

function scheduleTokenPath(userDataPath) {
  return path.join(userDataPath, SCHEDULE_TOKEN_FILENAME);
}

function writeScheduleToken(userDataPath, token, safeStorage) {
  const value = typeof token === 'string' ? token.trim() : '';
  if (!value) throw new Error('Token is empty.');
  if (!safeStorage || typeof safeStorage.encryptString !== 'function') {
    throw new Error('Secure storage is not available.');
  }
  if (typeof safeStorage.isEncryptionAvailable === 'function' && !safeStorage.isEncryptionAvailable()) {
    throw new Error('Secure storage is not available.');
  }
  const encrypted = safeStorage.encryptString(value);
  const filePath = scheduleTokenPath(userDataPath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, encrypted, { mode: 0o600 });
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // The file is already written. A chmod failure should not leave plaintext.
  }
}

function readScheduleToken(userDataPath, safeStorage) {
  const filePath = scheduleTokenPath(userDataPath);
  if (!fs.existsSync(filePath)) return '';
  if (!safeStorage || typeof safeStorage.decryptString !== 'function') {
    throw new Error('Secure storage is not available.');
  }
  const encrypted = fs.readFileSync(filePath);
  if (!encrypted.length) return '';
  const value = safeStorage.decryptString(encrypted);
  return typeof value === 'string' ? value : '';
}

function hasScheduleToken(userDataPath, safeStorage) {
  try {
    return !!readScheduleToken(userDataPath, safeStorage);
  } catch {
    return false;
  }
}

function clearScheduleToken(userDataPath) {
  try {
    fs.unlinkSync(scheduleTokenPath(userDataPath));
  } catch (err) {
    if (err && err.code !== 'ENOENT') throw err;
  }
}

module.exports = {
  SCHEDULE_TOKEN_FILENAME,
  buildScheduleFeed,
  isSchedulePushEnabled,
  pushScheduleFeed,
  writeScheduleToken,
  readScheduleToken,
  hasScheduleToken,
  clearScheduleToken,
};
