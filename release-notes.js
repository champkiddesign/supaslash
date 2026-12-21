const RELEASES = {
  '1.0.33': {
    releasedAt: '2026-12-21',
    slides: [
      {
        title: 'All-day events from the date',
        description: 'Hover a day on the week scheduler and a ghost outline appears. Click it to add an all-day event with a title, description, and color. The chip sits with the other all-day events, and you can open it later to edit or delete it.',
      },
      {
        title: 'A color for every session',
        description: 'Each session has a small color circle beside its name. Click the circle to pick a Session Color. New sessions get a color of their own. Tasks you schedule in that session use it unless you recolor the task.',
      },
      {
        title: 'Templates can pick a session',
        description: 'On the Templates screen, each task can have a default session. When you insert the template, that task lands in the chosen session if it still exists.',
      },
      {
        title: 'Pick a session with Command-L',
        description: 'While naming a new scheduler task, Command-L opens a compact session list. Search, use the arrow keys, and the draft takes that session’s color right away. In a task’s details, Command-L jumps to Move to session, and the arrow keys work there too.',
      },
      {
        title: 'Archive and delete from the scheduler',
        description: 'Archiving or deleting a session from the scheduler now shows the confirm dialog on top of the week, including Delete Forever.',
      },
      {
        title: 'Small polish',
        description: 'A few scheduler and modal updates:\n• All-day events can stretch across several days. Hover a chip for the knobs, and the name sits in the middle of the span.\n• Task details can search sessions, and Disable leaves a task out of the day’s estimate while locking the time field.\n• Each day shows its estimate total, and the sprint play button only appears on today.\n• Hold Command and drag a touching task to push and pull its neighbors without leaving gaps.\n• Finished scheduled tasks stay in the queue until you complete the session, or until the day rolls over.\n• Template session menus are wider, Quick Start from the scheduler opens in place, and Escape closes the open modal.\n• Documents backups keep dated copies and thin out older ones.',
      },
    ],
  },
  '1.0.32': {
    releasedAt: '2026-12-20',
    slides: [
      {
        title: 'All-day events from the date',
        description: 'Hover a day on the week scheduler and a ghost outline appears. Click it to add an all-day event with a title, description, and color. The chip sits with the other all-day events, and you can open it later to edit or delete it.',
      },
      {
        title: 'A color for every session',
        description: 'Each session has a small color circle beside its name. Click the circle to pick a Session Color. New sessions get a color of their own. Tasks you schedule in that session use it unless you recolor the task.',
      },
      {
        title: 'Templates can pick a session',
        description: 'On the Templates screen, each task can have a default session. When you insert the template, that task lands in the chosen session if it still exists.',
      },
      {
        title: 'Pick a session with Command-L',
        description: 'While naming a new scheduler task, Command-L opens a compact session list. Search, use the arrow keys, and the draft takes that session’s color right away. In a task’s details, Command-L jumps to Move to session, and the arrow keys work there too.',
      },
      {
        title: 'Archive and delete from the scheduler',
        description: 'Archiving or deleting a session from the scheduler now shows the confirm dialog on top of the week, including Delete Forever.',
      },
    ],
  },
  '1.0.31': {
    releasedAt: '2026-12-20',
    slides: [
      {
        title: 'Bill a single task',
        description: 'A task can be billable on its own. Tap the $ in task details, set a rate and rounding, and that task tracks earnings even when the session is not. If the session already is billable, the task follows it. On the scheduler, a $ sits to the right of billable task names and matches the name color.',
      },
      {
        title: 'Your default rate',
        description: 'Set an hourly rate and rounding once in Personal Profile. New billable sessions and tasks start there. You can still change the rate and rounding on any session or task.',
      },
      {
        title: 'Split a task',
        description: 'Drop a task on the middle of another and a gap opens. Drag left or right to place it, then let go. Dropping on an edge still swaps the two tasks.',
      },
      {
        title: 'Undo',
        description: 'Command-Z undoes the last change, including deleting a session. During a sprint, it undoes the last move on the scheduler. Command-Shift-Z brings it back.',
      },
    ],
  },
  '1.0.30': {
    releasedAt: '2026-12-19',
    slides: [
      {
        title: 'A smoother Scheduler',
        description: 'Pinch the trackpad to zoom the timeline in or out. Set the hours that frame each day, choose how many days sit on the board, and keep scrolling to load more days as you go. Hold Option and drag a task to duplicate it.',
      },
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next. Just launched: give the day the whole screen. Tap the new panel tab and your sessions slide away. One more tap and they glide back.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Subscribe to a calendar',
        description: 'Paste a private iCal link from Google Calendar or Apple Calendar. Those events stay on the week, and you can recolor them.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.29': {
    releasedAt: '2026-12-17',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next. Just launched: give the day the whole screen. Tap the new panel tab and your sessions slide away. One more tap and they glide back.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Subscribe to a calendar',
        description: 'Paste a private iCal link from Google Calendar or Apple Calendar. Those events stay on the week, and you can recolor them.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.28': {
    releasedAt: '2026-12-16',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Subscribe to a calendar',
        description: 'Paste a private iCal link from Google Calendar or Apple Calendar. Those events stay on the week, and you can recolor them.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.27': {
    releasedAt: '2026-12-16',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Subscribe to a calendar',
        description: 'Paste a private iCal link from Google Calendar or Apple Calendar. Those events stay on the week, and you can recolor them.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.26': {
    releasedAt: '2026-12-15',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.25': {
    releasedAt: '2026-12-15',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.24': {
    releasedAt: '2026-12-15',
    slides: [
      {
        title: 'The Scheduler',
        description: 'It opens full screen, with a now line that moves with the clock. Color a task and that color follows it onto the sprint bar, so you can see what\'s next.',
      },
      {
        title: 'Shape the day',
        description: 'Draw, drag, swap, rename, recolor, and add subtasks without leaving the screen. Start sprint and the day runs in that order.',
      },
      {
        title: 'Monday through Sunday',
        description: 'Plan the whole week. Drag a task to any day and its time and length come with it. Today stays lit, and This week brings you back.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stay with every task, completed schedules stay in your history, and polish landed across sessions and the sprint bar.',
      },
    ],
  },
  '1.0.23': {
    releasedAt: '2026-12-08',
    slides: [
      {
        title: 'Plan the whole week',
        description: 'Seven days in the Scheduler. Same lanes, Monday through Sunday. Today stays lit, and you can jump back to this week anytime.',
      },
      {
        title: 'Drag any day',
        description: 'Pull a task onto Tuesday, or off a chip onto Thursday. The time and the length come with it.',
      },
      {
        title: 'Start that day',
        description: 'Hit play on a row and those tasks become the sprint, in order. A running sprint asks before it gets replaced.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Dates stick with each task, today\'s schedule stays put, and the day Scheduler still works the way it did.',
      },
    ],
  },
  '1.0.22': {
    releasedAt: '2026-12-05',
    slides: [
      {
        title: 'The sprint bar, your way',
        description: 'Keep names above the bar, or choose Inside from the sprint menu. Inside puts the name in the fill, and the type flips as the orange passes so it stays readable.',
      },
      {
        title: 'A schedule that always makes room',
        description: 'New tasks land after the last one on the day. When the window is full, every block shrinks together and the new task still gets in.',
      },
      {
        title: 'Draw the task',
        description: 'Drag any empty stretch in the Scheduler. It snaps to five minutes. Then type the name, right there on the block.',
      },
      {
        title: 'Swap it, or push the day',
        description: 'Drop a task on another and they trade places, each keeping its own time. Stretch into the next one and the rest of the day slides later, right down to a five-minute neighbor.',
      },
      {
        title: 'A sharper Scheduler',
        description: 'A cleaner lane, a quieter axis, tighter handles, and chips that finally look like they belong. Same colors. A lot more polish.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'The full-schedule alert is gone, placement stays in order, and smaller fixes landed across the sprint bar and the Scheduler.',
      },
    ],
  },
  '1.0.21': {
    releasedAt: '2026-12-04',
    slides: [
      {
        title: 'Updated Shortcuts!',
        description: 'More control, and shortcuts that fit the way you work. Open Keyboard shortcuts from the menu, click a combo, and press the keys you want. New in Sprint: Control–Option–M opens the menu, S the Scheduler, P pauses, C completes, Left and Right move between unfinished tasks, and D jumps to the dashboard.',
      },
      {
        title: 'Try out the new Scheduler!',
        description: 'It landed in Labs last time. Now it is ready for a real day. Open it over a sprint with Control–Option–S, drag tasks into place, and pull either end to change the length. Finish early and choose: start the next task, or keep the gap as Free Time.',
      },
      {
        title: 'Full Screen Mode got an upgrade!',
        description: 'Control–Option–F still fills the screen. Now you pick what is on it. Turn the timer, the big timer, Session Left, the clock, the Pomodoro, and Percentage Worked on or off until the view is yours.',
      },
      {
        title: 'Bug fixes and under the hood improvements',
        description: 'Sprint shortcuts stick more reliably, a paused sprint shows an orange border, and smaller fixes landed across focus mode and the dashboard.',
      },
    ],
  },
  '1.0.20': {
    releasedAt: '2026-11-28',
    slides: [
      {
        title: 'Scheduler',
        description: 'Turn on Scheduler in Labs, then open it from the pill on a session or in the queue. Set an optional start and end, or leave the day open from midnight. Drag each task into any open stretch, and pull either end to change how long it is. Tasks still cannot overlap. Right-click a task to give it a color.',
      },
      {
        title: 'Free time',
        description: 'A gap between scheduled tasks shows up in Sprint as Free Time, sized like any other task. Move a task later and put another one first, and Sprint picks up with the one that is now earliest.',
      },
      {
        title: 'A bigger sprint clock',
        description: 'In Sprint fullscreen, Show the big timer puts the countdown in the middle of the screen with the task name under it. Show Session Left adds how much of the planned session is still ahead.',
      },
      {
        title: 'Breaks on the clock',
        description: 'Pomodoro can pause the task for a break, or let the break come out of the session while the task keeps running. Either way, the task name switches to the break title and how long is left. On the sprint bar, marks show where the next breaks fall.',
      },
      {
        title: 'Fullscreen from the keyboard',
        description: 'Press Control–Option–F during a timer session to go fullscreen. The same shortcut still toggles Sprint fullscreen.',
      },
    ],
  },
  '1.0.19': {
    releasedAt: '2026-11-20',
    slides: [
      {
        title: 'Sprint',
        description: 'Design Sprint is now just Sprint, everywhere you see it. The docked bar, fullscreen, Labs, and the first-run tour all use the shorter name.',
      },
      {
        title: 'A minute of warning',
        description: 'During the last minute of a sprint task, a red edge glow fades in around the screen. If a Pomodoro break is coming sooner, the glow is blue. It clears when the minute ends, the task changes, or a break starts.',
      },
      {
        title: 'Percentage worked',
        description: 'Sprint fullscreen can show how much of the planned time you have worked, counting up from 0. Turn it on from the fullscreen menu: Show Percentage Worked.',
      },
      {
        title: 'Fullscreen, for real',
        description: 'Timer fullscreen and Sprint fullscreen now cover the menu bar and the Dock. Leaving timer fullscreen no longer stalls the app.',
      },
    ],
  },
  '1.0.18': {
    releasedAt: '2026-11-07',
    hotfix: true,
    slides: [
      {
        title: 'Sprint shortcut',
        description: 'The docked Design Sprint bar stays on screen and lets clicks pass through to whatever is underneath. Press Control–Option–S to open the sprint menu. A welcome note shows the shortcut when a sprint starts.',
      },
      {
        title: 'Design Sprint fullscreen',
        description: 'Open Fullscreen from the current task\'s menu to cover the screen in black while the sprint keeps running. Use the corner menu to show the task timer, the clock, or both. Leave fullscreen and the slim bar comes back with its fade.',
      },
      {
        title: 'A minute to finish',
        description: 'With one minute left, a small note appears above the current task: "Finishing up. Add more time?" The clock keeps running. Tap the note to add time, or dismiss it and keep going. It shows in fullscreen too.',
      },
      {
        title: 'Sprint from Quick Start',
        description: 'When Design Sprints is on in Labs, Quick Start has its own sprint switch. It starts off each time you open Quick Start and applies only to that run. Every task still needs a time limit.',
      },
      {
        title: 'Turn a task into a session',
        description: 'Right-click a task and choose Convert to session. SupaSlash makes a new session with that name. Notes, files, and a time limit come along when the task has them.',
      },
    ],
  },
  '1.0.17': {
    releasedAt: '2026-11-07',
    slides: [
      {
        title: 'Design Sprint fullscreen',
        description: 'Open Fullscreen from the current task\'s menu to cover the screen in black while the sprint keeps running. Use the corner menu to show the task timer, the clock, or both. Leave fullscreen and the slim bar comes back with its fade.',
      },
      {
        title: 'A minute to finish',
        description: 'With one minute left, a small note appears above the current task: "Finishing up. Add more time?" The clock keeps running. Tap the note to add time, or dismiss it and keep going. It shows in fullscreen too.',
      },
      {
        title: 'Sprint from Quick Start',
        description: 'When Design Sprints is on in Labs, Quick Start has its own sprint switch. It starts off each time you open Quick Start and applies only to that run. Every task still needs a time limit.',
      },
      {
        title: 'Turn a task into a session',
        description: 'Right-click a task and choose Convert to session. SupaSlash makes a new session with that name. Notes, files, and a time limit come along when the task has them.',
      },
    ],
  },
  '1.0.16': {
    releasedAt: '2026-10-28',
    hotfix: true,
    slides: [
      {
        title: 'Design Sprints',
        description: 'Enable Design Sprints in Menu → Labs to show the sprint toggle beside Start Session. When it is on, every queued task needs a time limit and focus mode opens a full-width timeline along the bottom of your screen. Segments are sized by each task\'s limit, the active task counts down, and skipped tasks show as skipped. Tap the current task for a quick menu, or tap another task to jump back or ahead.',
      },
      {
        title: 'Quieter timebar',
        description: 'The classic focus timebar keeps the drag grip, task timer, and complete check visible, and puts resize, hide, edit, pause, and skip behind an ellipsis. Open the menu when you need an action; it closes after you choose one.',
      },
      {
        title: 'Under the hood',
        description: 'Under-the-hood performance and reliability improvements, plus polish across focus mode and the edit dashboard.',
      },
    ],
  },
  '1.0.15': {
    releasedAt: '2026-10-28',
    slides: [
      {
        title: 'Design Sprints',
        description: 'Enable Design Sprints in Menu → Labs to show the sprint toggle beside Start Session. When it is on, every queued task needs a time limit and focus mode opens a full-width timeline along the bottom of your screen. Segments are sized by each task\'s limit, the active task counts down, and skipped tasks show as skipped. Tap the current task for a quick menu, or tap another task to jump back or ahead.',
      },
      {
        title: 'Quieter timebar',
        description: 'The classic focus timebar keeps the drag grip, task timer, and complete check visible, and puts resize, hide, edit, pause, and skip behind an ellipsis. Open the menu when you need an action; it closes after you choose one.',
      },
      {
        title: 'Under the hood',
        description: 'Under-the-hood performance and reliability improvements, plus polish across focus mode and the edit dashboard.',
      },
    ],
  },
  '1.0.14': {
    releasedAt: '2026-10-16',
    slides: [
      {
        title: 'Quieter timebar',
        description: 'The focus timebar now keeps the drag grip, task timer, and complete check in view, and tucks expand, hide, edit, pause, and skip behind an ellipsis. Click the ellipsis to open those actions in a row, then they fold back up after you use one.',
      },
    ],
  },
  '1.0.12': {
    releasedAt: '2026-07-22',
    slides: [
      {
        title: 'Smarter custom filters',
        description: 'Create filters that include or exclude specific sessions, or match session names that contain, do not contain, or exactly match a word or phrase. Delete filters you no longer need from the edit filter modal.',
      },
      {
        title: 'Labs',
        description: 'Try experimental features early from Menu → Labs. Turn them on or off anytime — they may change or have bugs while we finish them. New: Quick Start jumps straight into a focus session without building a list first, and you can still add tasks from the timebar tray without interrupting your focus.',
      },
      {
        title: 'Collapse & expand all',
        description: 'Collapse or expand every session in the Sessions list with one click, right next to the filter button.',
      },
      {
        title: 'Under the hood',
        description: 'Under the hood improvements, quality of life changes, and bug fixes.',
      },
    ],
  },
  '1.0.11': {
    releasedAt: '2026-07-19',
    slides: [
      {
        title: 'Pin & filter sessions',
        description: 'Pin important sessions so they stay at the top, and filter your session list to show all, pinned, or recently used sessions.',
      },
      {
        title: 'What\'s New changelog',
        description: 'Browse previous release highlights from the What\'s New modal with version numbers and release dates, so you can catch up after being away.',
      },
      {
        title: 'Update & polish fixes',
        description: 'What\'s New now appears after restarting into a new version, the update prompt no longer looks like a box within a box, the queue action is now labeled Move back, and switching tasks in the timebar tray preserves each task\'s elapsed time.',
      },
    ],
  },
  '1.0.10': {
    releasedAt: '2026-07-16',
    slides: [
      {
        title: 'Task details',
        description: 'Double-click any task or choose Edit details from the context menu to open a full detail view. Update the title, estimated time, notes, and attachments in one place.',
      },
      {
        title: 'Notes & link previews',
        description: 'Add context, links, and reference material in task notes. Paste URLs and SupaSlash fetches a preview card so you can jump back to them later.',
      },
      {
        title: 'File attachments',
        description: 'Attach files to tasks from the detail view. Copies are stored in your SupaSlash data folder, so attachments travel with your tasks and backups.',
      },
      {
        title: 'Move, duplicate & templates',
        description: 'Move tasks between sessions, duplicate with notes and attachments, or add to a template — all from the detail view. Tasks with notes show a subtle dot beside the name in your lists.',
      },
    ],
  },
  '1.0.9': {
    releasedAt: '2026-07-12',
    slides: [
      {
        title: 'License & free trial',
        description: 'Activate your license from Settings → License, or start a free trial to explore SupaSlash before you buy. Your trial status is always visible from the settings menu.',
      },
      {
        title: 'Branded update prompts',
        description: 'Updates now appear in a SupaSlash-styled window instead of generic system dialogs. Check for updates anytime from Settings or the app menu.',
      },
      {
        title: 'Bulk task actions',
        description: 'Select multiple tasks in edit mode with Shift-click ranges or Cmd/Ctrl-click. Complete, delete, or move them together from the context menu or drag handles.',
      },
      {
        title: 'Session time badges',
        description: 'Each session now shows a time badge that totals the estimates on its tasks, so you can see planned session length at a glance. Completed tasks display their actual duration in a badge, and those times roll up into your running session total.',
      },
      {
        title: 'Invoice & billing fixes',
        description: 'Invoice exports now combine same-day work into cleaner line items for a simpler one-page PDF. Toggle billable status on past tasks in Session history and earnings recalculate automatically.',
      },
      {
        title: 'In-app alerts',
        description: 'Errors and notices now appear in a styled in-app modal that matches the rest of SupaSlash. No more jarring native browser alerts breaking the experience.',
      },
    ],
  },
};

function compareReleaseVersions(a, b) {
  const aParts = a.split('.').map(Number);
  const bParts = b.split('.').map(Number);
  for (let i = 0; i < Math.max(aParts.length, bParts.length); i += 1) {
    const av = aParts[i] || 0;
    const bv = bParts[i] || 0;
    if (av !== bv) return av - bv;
  }
  return 0;
}

function getReleaseNotes(version) {
  return RELEASES[version]?.slides || null;
}

function getReleaseDate(version) {
  return RELEASES[version]?.releasedAt || null;
}

function getReleaseDisplayVersion(version) {
  const entry = RELEASES[version];
  if (!entry) return version;
  return entry.hotfix ? `${version} (hotfix)` : version;
}

function getAllReleases() {
  return Object.entries(RELEASES)
    .map(([version, data]) => ({
      version,
      releasedAt: data.releasedAt,
      slides: data.slides,
    }))
    .sort((a, b) => compareReleaseVersions(b.version, a.version));
}

function formatReleaseDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
