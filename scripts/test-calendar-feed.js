#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const {
  normalizeCalendarUrl,
  calendarSyncWindow,
  eventsFromIcs,
  mergeSideEvents,
  fetchCalendarFeed,
  nextCalendarColor,
  writeCalendarSubscriptions,
  readCalendarSubscriptions,
  publicCalendarSubscription,
  CALENDAR_SUBSCRIPTIONS_FILENAME,
} = require('../calendar-feed');

const ICS = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SupaSlash//Test//EN
X-WR-CALNAME:Home
BEGIN:VEVENT
UID:standup
DTSTART:20261216T100500
DTEND:20261216T113500
SUMMARY:Standup
END:VEVENT
BEGIN:VEVENT
UID:trip
DTSTART;VALUE=DATE:20261218
DTEND;VALUE=DATE:20261220
SUMMARY:Trip
END:VEVENT
BEGIN:VEVENT
UID:late
DTSTART:20261216T230000
DTEND:20261217T010000
SUMMARY:Late night
END:VEVENT
BEGIN:VEVENT
UID:weekly
DTSTART:20261216T090000
DTEND:20261216T100000
RRULE:FREQ=WEEKLY;COUNT=4
EXDATE:20261223T090000
SUMMARY:Weekly
END:VEVENT
BEGIN:VEVENT
UID:cancelled
DTSTART:20261216T120000
DTEND:20261216T130000
STATUS:CANCELLED
SUMMARY:Nope
END:VEVENT
END:VCALENDAR
`;

function byExternal(events, id) {
  return events.filter((event) => event.externalId.startsWith(id));
}

async function runTests() {
  assert.strictEqual(
    normalizeCalendarUrl('webcal://calendar.example/secret/basic.ics'),
    'https://calendar.example/secret/basic.ics',
  );
  assert.strictEqual(
    normalizeCalendarUrl('webcals://calendar.example/secret/basic.ics'),
    'https://calendar.example/secret/basic.ics',
  );
  assert.throws(() => normalizeCalendarUrl('http://calendar.example/basic.ics'), /https/);
  assert.throws(() => normalizeCalendarUrl('https://user:pass@calendar.example/basic.ics'), /invalid/);
  assert.throws(
    () => normalizeCalendarUrl('https://calendar.google.com/calendar/u/0?cid=Z3JlZ0BjaGFtcGtpZGRlc2lnbi5jb20'),
    /secret address in iCal format/,
  );
  assert.strictEqual(
    normalizeCalendarUrl('https://calendar.google.com/calendar/ical/example%40gmail.com/private-abc/basic.ics'),
    'https://calendar.google.com/calendar/ical/example%40gmail.com/private-abc/basic.ics',
  );

  const window = calendarSyncWindow(new Date(2026, 11, 16), {
    visibleStart: '2026-11-01',
    visibleEnd: '2027-02-01',
  });
  assert.strictEqual(window.start, '2026-11-01');
  assert.strictEqual(window.end, '2027-02-01');

  const parsed = eventsFromIcs(ICS, {
    subscriptionId: 'cal-1',
    color: 'sky',
    rangeStart: '2026-12-09',
    rangeEnd: '2027-01-13',
  });
  assert.strictEqual(parsed.name, 'Home');

  const standup = parsed.events.find((event) => event.externalId.startsWith('standup'));
  assert.ok(standup);
  assert.strictEqual(standup.text, 'Standup');
  assert.strictEqual(standup.scheduledDate, '2026-12-16');
  assert.strictEqual(standup.windowStartMinutes, (10 * 60) + 5);
  assert.strictEqual(standup.limitMs, 90 * 60 * 1000);
  assert.strictEqual(standup.allDay, false);
  assert.strictEqual(standup.lane, 'above');
  assert.strictEqual(standup.ganttColor, 'sky');
  assert.strictEqual(standup.subscriptionId, 'cal-1');

  const trip = byExternal(parsed.events, 'trip');
  assert.strictEqual(trip.length, 1);
  assert.strictEqual(trip[0].scheduledDate, '2026-12-18');
  assert.strictEqual(trip[0].endDate, '2026-12-19');
  assert.strictEqual(trip[0].allDay, true);
  assert.strictEqual(trip[0].windowStartMinutes, 0);
  assert.strictEqual(trip[0].limitMs, 24 * 60 * 60 * 1000);

  const late = byExternal(parsed.events, 'late');
  assert.strictEqual(late.length, 2);
  assert.strictEqual(late[0].scheduledDate, '2026-12-16');
  assert.strictEqual(late[0].windowStartMinutes, 23 * 60);
  assert.strictEqual(late[0].limitMs, 60 * 60 * 1000);
  assert.strictEqual(late[1].scheduledDate, '2026-12-17');
  assert.strictEqual(late[1].windowStartMinutes, 0);
  assert.strictEqual(late[1].limitMs, 60 * 60 * 1000);

  const weekly = byExternal(parsed.events, 'weekly').map((event) => event.scheduledDate);
  assert.deepStrictEqual(weekly, ['2026-12-16', '2026-12-30', '2027-01-06']);
  assert.ok(!parsed.events.some((event) => event.text === 'Nope'));

  const outside = eventsFromIcs(ICS, {
    subscriptionId: 'cal-1',
    color: 'sky',
    rangeStart: '2026-12-17',
    rangeEnd: '2026-12-17',
  });
  assert.deepStrictEqual(outside.events.map((event) => event.externalId), ['late:2026-12-17T0']);

  const manual = { id: 'manual', text: 'Focus', scheduledDate: '2026-12-16', windowStartMinutes: 9 * 60, limitMs: 60000 };
  const previous = {
    id: 'old',
    text: 'Old weekly',
    subscriptionId: 'cal-1',
    externalId: 'weekly:2026-12-16T540',
    scheduledDate: '2026-12-16',
  };
  const other = {
    id: 'other',
    text: 'Keep me',
    subscriptionId: 'cal-2',
    externalId: 'busy:2026-12-16T600',
  };
  const removed = {
    id: 'gone',
    text: 'Drop me',
    subscriptionId: 'cal-3',
    externalId: 'gone:2026-12-16',
  };
  const merged = mergeSideEvents([manual, previous, other, removed], {
    activeIds: ['cal-1', 'cal-2'],
    updates: { 'cal-1': parsed.events },
  });
  assert.ok(merged.includes(manual));
  assert.ok(merged.includes(other));
  assert.ok(!merged.includes(previous));
  assert.ok(!merged.includes(removed));
  assert.ok(merged.some((event) => event.subscriptionId === 'cal-1' && event.text === 'Standup'));

  const painted = parsed.events.find((event) => event.text === 'Standup');
  const recolored = mergeSideEvents([{
    ...painted,
    ganttColor: 'coral',
    ganttColorCustom: true,
  }], {
    activeIds: ['cal-1'],
    updates: { 'cal-1': parsed.events },
  }).find((event) => event.id === painted.id);
  assert.strictEqual(recolored.ganttColor, 'coral');
  assert.strictEqual(recolored.ganttColorCustom, true);
  const untouched = mergeSideEvents([{
    ...painted,
    ganttColor: 'coral',
  }], {
    activeIds: ['cal-1'],
    updates: { 'cal-1': parsed.events },
  }).find((event) => event.id === painted.id);
  assert.strictEqual(untouched.ganttColor, 'sky');
  assert.strictEqual(untouched.ganttColorCustom, undefined);

  let called = false;
  await assert.rejects(
    () => fetchCalendarFeed('http://calendar.example/basic.ics', async () => {
      called = true;
      return { ok: true, status: 200, text: async () => ICS };
    }),
    /https/,
  );
  assert.strictEqual(called, false);

  assert.strictEqual(nextCalendarColor([{ color: 'peach' }, { color: 'gold' }]), 'lime');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'supaslash-calendars-'));
  const secretUrl = 'https://calendar.example/secret/basic.ics';
  const safeStorage = {
    isEncryptionAvailable: () => true,
    encryptString(value) {
      return Buffer.from(Buffer.from(String(value), 'utf8').toString('base64'), 'utf8');
    },
    decryptString(value) {
      return Buffer.from(value.toString('utf8'), 'base64').toString('utf8');
    },
  };
  writeCalendarSubscriptions(dir, [{
    id: 'cal-1',
    url: secretUrl,
    name: 'Home',
    color: 'sky',
    lastSyncedAt: null,
    lastError: null,
  }], safeStorage);
  const raw = fs.readFileSync(path.join(dir, CALENDAR_SUBSCRIPTIONS_FILENAME));
  assert.ok(!raw.includes(secretUrl));
  const stored = readCalendarSubscriptions(dir, safeStorage);
  assert.strictEqual(stored[0].url, secretUrl);
  const visible = publicCalendarSubscription(stored[0]);
  assert.strictEqual(visible.url, undefined);
  assert.strictEqual(visible.host, 'calendar.example');
  assert.strictEqual(visible.name, 'Home');
}

runTests().then(() => {
  console.log('calendar feed tests passed');
  process.exit(0);
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
