const fs = require('fs');
const path = require('path');
const ical = require('node-ical');

const CALENDAR_SUBSCRIPTIONS_FILENAME = 'calendar-subscriptions.bin';
const CALENDAR_FETCH_TIMEOUT_MS = 15000;
const CALENDAR_BODY_LIMIT = 5 * 1024 * 1024;
const RANGE_DAYS_BEFORE = 7;
const RANGE_DAYS_AFTER = 28;
const RANGE_CAP_DAYS = 366;
const TITLE_LIMIT = 120;
const DAY_MS = 24 * 60 * 60 * 1000;

const CALENDAR_COLORS = ['peach', 'gold', 'lime', 'mint', 'sky', 'lilac', 'pink', 'coral'];

function dateKeyFromDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isDateKey(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function parseDateKey(key) {
  if (!isDateKey(key)) return null;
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

function asDate(now) {
  if (now instanceof Date && !Number.isNaN(now.getTime())) return now;
  if (typeof now === 'number' && Number.isFinite(now)) {
    const date = new Date(now);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return new Date();
}

function earlierKey(current, candidate) {
  return isDateKey(candidate) && candidate < current ? candidate : current;
}

function laterKey(current, candidate) {
  return isDateKey(candidate) && candidate > current ? candidate : current;
}

function calendarSyncWindow(now = new Date(), extra = {}) {
  const today = dateKeyFromDate(asDate(now));
  let start = addDays(today, -RANGE_DAYS_BEFORE);
  let end = addDays(today, RANGE_DAYS_AFTER);
  const source = extra && typeof extra === 'object' ? extra : {};
  start = earlierKey(start, source.visibleStart);
  start = earlierKey(start, source.rangeStart);
  end = laterKey(end, source.visibleEnd);
  end = laterKey(end, source.rangeEnd);
  const minStart = addDays(today, -RANGE_CAP_DAYS);
  const maxEnd = addDays(today, RANGE_CAP_DAYS);
  if (start < minStart) start = minStart;
  if (end > maxEnd) end = maxEnd;
  if (start > end) start = end;
  return { start, end };
}

function normalizeCalendarUrl(value) {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (!raw) throw new Error('Add a calendar link.');
  let withProtocol = raw;
  if (/^webcals:\/\//i.test(withProtocol)) {
    withProtocol = `https://${withProtocol.slice('webcals://'.length)}`;
  } else if (/^webcal:\/\//i.test(withProtocol)) {
    withProtocol = `https://${withProtocol.slice('webcal://'.length)}`;
  }
  let parsed;
  try {
    parsed = new URL(withProtocol);
  } catch {
    throw new Error('Calendar link is invalid.');
  }
  if (parsed.protocol !== 'https:') throw new Error('Calendar link must use https.');
  if (parsed.username || parsed.password) throw new Error('Calendar link is invalid.');
  const host = parsed.hostname.toLowerCase();
  const feedPath = parsed.pathname.toLowerCase();
  const isIcsFeed = feedPath.includes('/ical/') && feedPath.endsWith('.ics');
  if (host === 'calendar.google.com' && !isIcsFeed) {
    throw new Error('That link opens Google Calendar in the browser. In the calendar’s settings, copy the secret address in iCal format.');
  }
  parsed.hash = '';
  return parsed.toString();
}

function calendarHost(url) {
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
}

function nextCalendarColor(existing) {
  const used = new Set((Array.isArray(existing) ? existing : []).map((item) => item && item.color));
  const open = CALENDAR_COLORS.find((color) => !used.has(color));
  if (open) return open;
  return CALENDAR_COLORS[(Array.isArray(existing) ? existing.length : 0) % CALENDAR_COLORS.length];
}

function trimmedText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function eventTitle(value) {
  const title = trimmedText(value).replace(/\s+/g, ' ');
  if (!title) return 'Untitled';
  return title.length > TITLE_LIMIT ? title.slice(0, TITLE_LIMIT).trim() : title;
}

function dateInRange(date, rangeStart, rangeEnd) {
  return isDateKey(date) && date >= rangeStart && date <= rangeEnd;
}

function minutesOf(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function roundedDurationMs(start, end) {
  const ms = end.getTime() - start.getTime();
  if (!(ms > 0)) return 0;
  return Math.max(1, Math.round(ms / 60000)) * 60000;
}

function eachLocalDaySlice(start, end) {
  const slices = [];
  let cursor = new Date(start.getTime());
  const finish = new Date(end.getTime());
  let guard = 0;
  while (cursor < finish && guard < 400) {
    guard += 1;
    const nextMidnight = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1);
    const sliceEnd = nextMidnight < finish ? nextMidnight : finish;
    slices.push({ start: new Date(cursor.getTime()), end: new Date(sliceEnd.getTime()) });
    cursor = sliceEnd;
  }
  return slices;
}

function eachAllDayKey(start, end) {
  const keys = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  let finish = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  if (finish <= cursor) finish = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1);
  let guard = 0;
  while (cursor < finish && guard < 400) {
    keys.push(dateKeyFromDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
    guard += 1;
  }
  return keys;
}

function isCancelled(instance) {
  const status = instance?.event?.status || instance?.status;
  return String(status || '').toUpperCase() === 'CANCELLED';
}

function occurrenceId(uid, date, minutes) {
  const when = minutes == null ? date : `${date}T${minutes}`;
  return `${uid}:${when}`;
}

function sideEventDraft(partial) {
  const draft = {
    id: `cal:${partial.subscriptionId}:${partial.externalId}`,
    text: partial.text,
    scheduledDate: partial.scheduledDate,
    windowStartMinutes: partial.windowStartMinutes,
    limitMs: partial.limitMs,
    lane: 'above',
    ganttColor: partial.color,
    subscriptionId: partial.subscriptionId,
    externalId: partial.externalId,
    allDay: !!partial.allDay,
  };
  if (partial.allDay && isDateKey(partial.endDate) && partial.endDate > partial.scheduledDate) {
    draft.endDate = partial.endDate;
  }
  return draft;
}

function instancesOf(event, rangeStart, rangeEnd) {
  const from = parseDateKey(rangeStart);
  const to = parseDateKey(rangeEnd);
  if (!from || !to || !event) return [];
  to.setHours(23, 59, 59, 999);
  try {
    const instances = ical.expandRecurringEvent(event, {
      from,
      to,
      excludeExdates: true,
      includeOverrides: true,
      expandOngoing: true,
    });
    return Array.isArray(instances) ? instances : [];
  } catch {
    return [];
  }
}

function blocksFromInstance(instance, { subscriptionId, color, rangeStart, rangeEnd }) {
  if (!instance || isCancelled(instance) || !(instance.start instanceof Date)) return [];
  if (Number.isNaN(instance.start.getTime())) return [];
  const uid = trimmedText(instance.event?.uid) || trimmedText(instance.uid) || 'event';
  const text = eventTitle(instance.summary);
  const blocks = [];
  if (instance.isFullDay) {
    const end = instance.end instanceof Date && !Number.isNaN(instance.end.getTime())
      ? instance.end
      : new Date(instance.start.getTime() + DAY_MS);
    const keys = eachAllDayKey(instance.start, end);
    if (!keys.length) return blocks;
    const startDate = keys[0];
    const endDate = keys[keys.length - 1];
    const overlaps = keys.some((date) => dateInRange(date, rangeStart, rangeEnd));
    if (!overlaps) return blocks;
    blocks.push(sideEventDraft({
      subscriptionId,
      color,
      text,
      scheduledDate: startDate,
      endDate,
      windowStartMinutes: 0,
      limitMs: DAY_MS,
      externalId: occurrenceId(uid, startDate, null),
      allDay: true,
    }));
    return blocks;
  }
  if (!(instance.end instanceof Date) || Number.isNaN(instance.end.getTime())) return [];
  eachLocalDaySlice(instance.start, instance.end).forEach((slice) => {
    const date = dateKeyFromDate(slice.start);
    if (!dateInRange(date, rangeStart, rangeEnd)) return;
    const limitMs = roundedDurationMs(slice.start, slice.end);
    if (!limitMs) return;
    const minutes = minutesOf(slice.start);
    if (minutes < 0 || minutes > 1439) return;
    blocks.push(sideEventDraft({
      subscriptionId,
      color,
      text,
      scheduledDate: date,
      windowStartMinutes: minutes,
      limitMs,
      externalId: occurrenceId(uid, date, minutes),
      allDay: false,
    }));
  });
  return blocks;
}

function calendarNameFromData(data) {
  const raw = data?.vcalendar?.['WR-CALNAME'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return trimmedText(value);
}

function eventsFromIcs(icsText, {
  subscriptionId,
  color,
  rangeStart,
  rangeEnd,
} = {}) {
  const text = typeof icsText === 'string' ? icsText : '';
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error('Calendar feed was not valid.');
  const id = trimmedText(subscriptionId);
  if (!id) throw new Error('Calendar feed was not valid.');
  if (!isDateKey(rangeStart) || !isDateKey(rangeEnd)) throw new Error('Calendar feed was not valid.');
  let data;
  try {
    data = ical.parseICS(text);
  } catch {
    throw new Error('Calendar feed was not valid.');
  }
  const events = [];
  Object.values(data || {}).forEach((event) => {
    if (!event || event.type !== 'VEVENT') return;
    if (String(event.status || '').toUpperCase() === 'CANCELLED') return;
    instancesOf(event, rangeStart, rangeEnd).forEach((instance) => {
      blocksFromInstance(instance, {
        subscriptionId: id,
        color: CALENDAR_COLORS.includes(color) ? color : 'sky',
        rangeStart,
        rangeEnd,
      }).forEach((block) => events.push(block));
    });
  });
  events.sort((a, b) => (
    a.scheduledDate.localeCompare(b.scheduledDate)
    || a.windowStartMinutes - b.windowStartMinutes
    || a.text.localeCompare(b.text)
    || a.externalId.localeCompare(b.externalId)
  ));
  return {
    name: calendarNameFromData(data),
    events,
  };
}

function isSubscribedSideEvent(event) {
  return !!(event && typeof event.subscriptionId === 'string' && event.subscriptionId);
}

function calendarColorOverrides(existing) {
  const overrides = new Map();
  (Array.isArray(existing) ? existing : []).forEach((event) => {
    if (!isSubscribedSideEvent(event) || !event.ganttColorCustom || !event.id) return;
    if (typeof event.ganttColor !== 'string' || !event.ganttColor) return;
    overrides.set(event.id, event.ganttColor);
  });
  return overrides;
}

function withCalendarColorOverride(event, overrides) {
  if (!event || !overrides.has(event.id)) return event;
  return {
    ...event,
    ganttColor: overrides.get(event.id),
    ganttColorCustom: true,
  };
}

function mergeSideEvents(existing, { activeIds, updates } = {}) {
  const list = Array.isArray(existing) ? existing : [];
  const active = new Set(Array.isArray(activeIds) ? activeIds.filter((id) => typeof id === 'string' && id) : []);
  const changed = updates && typeof updates === 'object' ? updates : {};
  const overrides = calendarColorOverrides(list);
  const kept = list.filter((event) => (
    isSubscribedSideEvent(event)
    && active.has(event.subscriptionId)
    && !Object.prototype.hasOwnProperty.call(changed, event.subscriptionId)
  ));
  const incoming = [];
  active.forEach((id) => {
    if (!Object.prototype.hasOwnProperty.call(changed, id)) return;
    const events = Array.isArray(changed[id]) ? changed[id] : [];
    events.forEach((event) => {
      if (isSubscribedSideEvent(event) && event.subscriptionId === id) {
        incoming.push(withCalendarColorOverride(event, overrides));
      }
    });
  });
  const subscribedIds = new Set([...kept, ...incoming].map((event) => event && event.id).filter(Boolean));
  const manual = list.filter((event) => !isSubscribedSideEvent(event) && !subscribedIds.has(event.id));
  return [...manual, ...kept, ...incoming];
}

function formatCalendarError(err) {
  if (!err) return 'Sync failed.';
  if (err.name === 'AbortError') return 'Sync timed out.';
  const message = typeof err.message === 'string' ? err.message.replace(/\s+/g, ' ').trim() : '';
  if (!message || /failed to fetch|fetch failed|ENOTFOUND|ECONN|ETIMEDOUT|getaddrinfo/i.test(message)) {
    return "Couldn't reach the calendar.";
  }
  return message.slice(0, 200);
}

async function fetchCalendarFeed(url, fetchImpl) {
  const endpoint = normalizeCalendarUrl(url);
  if (typeof fetchImpl !== 'function') throw new Error("Couldn't reach the calendar.");
  const controller = new AbortController();
  let timer;
  try {
    const response = await Promise.race([
      fetchImpl(endpoint, {
        method: 'GET',
        headers: { Accept: 'text/calendar, text/plain, */*' },
        signal: controller.signal,
        redirect: 'follow',
      }),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          const error = new Error('Sync timed out.');
          error.name = 'AbortError';
          reject(error);
        }, CALENDAR_FETCH_TIMEOUT_MS);
      }),
    ]);
    if (!response || !response.ok) {
      const status = response && Number(response.status) ? Number(response.status) : 0;
      throw new Error(status ? `Calendar fetch failed (${status}).` : "Couldn't reach the calendar.");
    }
    const declared = Number(response.headers?.get?.('content-length'));
    if (Number.isFinite(declared) && declared > CALENDAR_BODY_LIMIT) {
      throw new Error('Calendar feed is too large.');
    }
    const text = typeof response.text === 'function' ? await response.text() : '';
    if (Buffer.byteLength(String(text)) > CALENDAR_BODY_LIMIT) {
      throw new Error('Calendar feed is too large.');
    }
    return String(text);
  } finally {
    clearTimeout(timer);
  }
}

function subscriptionPath(userDataPath) {
  return path.join(userDataPath, CALENDAR_SUBSCRIPTIONS_FILENAME);
}

function normalizeStoredSubscription(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = trimmedText(raw.id);
  let url = '';
  try {
    url = normalizeCalendarUrl(raw.url);
  } catch {
    return null;
  }
  if (!id) return null;
  const name = trimmedText(raw.name).slice(0, 80);
  const color = CALENDAR_COLORS.includes(raw.color) ? raw.color : 'sky';
  const lastSyncedAt = Number.isFinite(raw.lastSyncedAt) ? raw.lastSyncedAt : null;
  const lastError = trimmedText(raw.lastError).slice(0, 200);
  return {
    id,
    url,
    name,
    color,
    lastSyncedAt,
    lastError: lastError || null,
  };
}

function assertSecureStorage(safeStorage) {
  if (!safeStorage || typeof safeStorage.encryptString !== 'function' || typeof safeStorage.decryptString !== 'function') {
    throw new Error('Secure storage is not available.');
  }
  if (typeof safeStorage.isEncryptionAvailable === 'function' && !safeStorage.isEncryptionAvailable()) {
    throw new Error('Secure storage is not available.');
  }
}

function writeCalendarSubscriptions(userDataPath, subscriptions, safeStorage) {
  assertSecureStorage(safeStorage);
  const list = (Array.isArray(subscriptions) ? subscriptions : []).map(normalizeStoredSubscription).filter(Boolean);
  const encrypted = safeStorage.encryptString(JSON.stringify(list));
  const filePath = subscriptionPath(userDataPath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, encrypted, { mode: 0o600 });
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // The file is already written. A chmod failure should not leave plaintext.
  }
}

function readCalendarSubscriptions(userDataPath, safeStorage) {
  const filePath = subscriptionPath(userDataPath);
  if (!fs.existsSync(filePath)) return [];
  assertSecureStorage(safeStorage);
  const encrypted = fs.readFileSync(filePath);
  if (!encrypted.length) return [];
  let parsed;
  try {
    parsed = JSON.parse(safeStorage.decryptString(encrypted));
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.map(normalizeStoredSubscription).filter(Boolean);
}

function publicCalendarSubscription(subscription) {
  const stored = normalizeStoredSubscription(subscription);
  if (!stored) return null;
  return {
    id: stored.id,
    name: stored.name || calendarHost(stored.url) || 'Calendar',
    color: stored.color,
    host: calendarHost(stored.url),
    lastSyncedAt: stored.lastSyncedAt,
    lastError: stored.lastError,
  };
}

module.exports = {
  CALENDAR_SUBSCRIPTIONS_FILENAME,
  CALENDAR_COLORS,
  RANGE_DAYS_BEFORE,
  RANGE_DAYS_AFTER,
  calendarSyncWindow,
  normalizeCalendarUrl,
  calendarHost,
  nextCalendarColor,
  eventsFromIcs,
  mergeSideEvents,
  fetchCalendarFeed,
  formatCalendarError,
  writeCalendarSubscriptions,
  readCalendarSubscriptions,
  publicCalendarSubscription,
};
