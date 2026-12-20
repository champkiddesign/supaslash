const BRAINDUMP_SESSION_ID = 'braindump';
const CALENDAR_SESSION_ID = 'calendar';
const CALENDAR_SESSION_NAME = 'Schedule';
const QUICK_START_SESSION_ID = 'quick-start';
const QUICK_START_DEFAULT_NAME = 'Quick Start';

const state = {
  sessionTasks: [],
  plannedSessions: [],
  archivedPlannedSessions: [],
  expandedSessionIds: new Set(),
  activeAddSessionIds: new Set(),
  addFocusSessionId: null,
  lastAddSessionId: null,
  renamingSessionId: null,
  pendingNewSessionId: null,
  activeSessionName: null,
  currentIndex: 0,
  focusTaskIndex: 0,
  elapsedMs: 0,
  isRunning: false,
  mode: 'edit',
  timerInterval: null,
  sessionStartMs: null,
  totalSessionMs: 0,
  timerView: 'task',
  limitExpired: false,
  limitExpiredKind: null,
  taskOvertimeMode: false,
  selectedTasks: new Set(),
  lastSelected: null,
  timerBarSize: 'normal',
  timerBarSizeBeforeHide: 'normal',
  timerBarSizeBeforeFullscreen: 'normal',
  focusPosition: null,
  focusPositionCustomized: false,
  sessionHistory: [],
  activeSessionRunId: null,
  activeSessionStartedAt: null,
  listTemplates: [],
  fullscreenTaskPanelOpen: false,
  drawerAddFormOpen: false,
  labsFeatures: {
    trayAddTask: false,
    quickStart: false,
    pinnedFilters: false,
    analytics: false,
    designSprints: false,
    pomodoro: false,
    scheduler: false,
    scheduleApi: false,
  },
  pomodoro: {
    workMs: 25 * 60 * 1000,
    breakMs: 5 * 60 * 1000,
    breakTitle: 'Break',
    breakPausesTask: true,
  },
  pomodoroWorkMs: 0,
  pomodoroOnBreak: false,
  pomodoroBreakElapsedMs: 0,
  designSprintMode: false,
  designSprintEnabled: false,
  designSprintFullscreen: false,
  designSprintShowTime: false,
  designSprintShowBigTimer: false,
  designSprintShowLeft: false,
  designSprintShowClock: false,
  designSprintShowPomodoro: false,
  designSprintShowProgress: false,
  designSprintShowColors: false,
  designSprintEdge: 'bottom',
  designSprintLabelsInline: false,
  designSprintShortcutHintDismissed: false,
  invoiceSettings: {
    name: '',
    logoDataUrl: '',
    businessName: '',
    email: '',
    address: '',
    defaultHourlyRate: null,
    defaultBillableRoundMinutes: null,
    defaultBillableRoundScope: 'session',
  },
  lastSeenWhatsNewVersion: null,
  lastLaunchedAppVersion: null,
  onboardingCompleted: false,
  sessionListFilter: 'all',
  sessionListFilters: [],
  pinnedSessionListFilters: [],
  quickStartRateSettings: {
    hourlyRateEnabled: false,
    hourlyRate: null,
    billableRoundMinutes: null,
    billableRoundScope: 'session',
  },
  weekWindowStartMinutes: null,
  weekWindowEndMinutes: null,
  weekStartsOn: 0,
  hiddenWeekdays: [],
  scheduleDayCount: 7,
  sideEvents: [],
  recentGanttColors: [],
  scheduleApiUrl: '',
  scheduleApiUnlocked: false,
};

const licenseState = {
  isLicensed: false,
  status: 'unlicensed',
  expiresAt: null,
  customerEmail: '',
  productName: '',
  offlineGrace: false,
  error: null,
  lastValidatedAt: null,
  checkoutConfigured: false,
};

const editView = document.getElementById('edit-view');
const settingsBtn = document.getElementById('settings-btn');
const settingsMenu = document.getElementById('settings-menu');
const settingsShortcutsBtn = document.getElementById('settings-shortcuts-btn');
const settingsSoundEffectsBtn = document.getElementById('settings-sound-effects-btn');
const settingsSoundEffectsStatus = document.getElementById('settings-sound-effects-status');
const settingsDataBtn = document.getElementById('settings-data-btn');
const settingsInvoiceBtn = document.getElementById('settings-invoice-btn');
const settingsLicenseBtn = document.getElementById('settings-license-btn');
const settingsCheckUpdatesBtn = document.getElementById('settings-check-updates-btn');
const settingsWhatsNewBtn = document.getElementById('settings-whats-new-btn');
const settingsHistoryBtn = document.getElementById('settings-history-btn');
const settingsAnalyticsBtn = document.getElementById('settings-analytics-btn');
const settingsPomodoroBtn = document.getElementById('settings-pomodoro-btn');
const settingsTemplatesBtn = document.getElementById('settings-templates-btn');
const settingsLabsBtn = document.getElementById('settings-labs-btn');
const analyticsModal = document.getElementById('analytics-modal');
const analyticsCloseBtn = document.getElementById('analytics-close-btn');
const analyticsCustomDates = document.getElementById('analytics-custom-dates');
const analyticsRangeStartInput = document.getElementById('analytics-range-start');
const analyticsRangeEndInput = document.getElementById('analytics-range-end');
const analyticsSessionTrigger = document.getElementById('analytics-session-trigger');
const analyticsSessionMenu = document.getElementById('analytics-session-menu');
const analyticsSessionValue = document.getElementById('analytics-session-value');
const analyticsDailyMetricSelect = document.getElementById('analytics-daily-metric');
const analyticsSessionMetricSelect = document.getElementById('analytics-session-metric');
const analyticsSessionPctHeader = document.getElementById('analytics-session-pct-header');
const analyticsCompletedGroupingSelect = document.getElementById('analytics-completed-grouping');
const analyticsCardCompleted = document.getElementById('analytics-card-completed');
const analyticsCardEstimate = document.getElementById('analytics-card-estimate');
const analyticsCardBraindump = document.getElementById('analytics-card-braindump');
const analyticsDailyChart = document.getElementById('analytics-daily-chart');
const analyticsEstActualChart = document.getElementById('analytics-est-actual-chart');
const analyticsSessionTableBody = document.getElementById('analytics-session-table-body');
const analyticsSessionTableFoot = document.getElementById('analytics-session-table-foot');
const analyticsCompletedTableBody = document.getElementById('analytics-completed-table-body');
const analyticsCompletedTableFoot = document.getElementById('analytics-completed-table-foot');
const settingsTutorialBtn = document.getElementById('settings-tutorial-btn');
const settingsOnboardingBtn = document.getElementById('settings-onboarding-btn');
const onboardingModal = document.getElementById('onboarding-modal');
const onboardingKicker = document.getElementById('onboarding-kicker');
const onboardingTitle = document.getElementById('onboarding-title');
const onboardingStage = document.getElementById('onboarding-stage');
const onboardingStepWelcome = document.getElementById('onboarding-step-welcome');
const onboardingStepWork = document.getElementById('onboarding-step-work');
const onboardingStepYou = document.getElementById('onboarding-step-you');
const onboardingStepSession = document.getElementById('onboarding-step-session');
const onboardingSprintBtn = document.getElementById('onboarding-sprint-btn');
const onboardingNameInput = document.getElementById('onboarding-name');
const onboardingBillableBtn = document.getElementById('onboarding-billable-btn');
const onboardingRateRow = document.getElementById('onboarding-rate-row');
const onboardingRateInput = document.getElementById('onboarding-rate');
const onboardingSessionNameInput = document.getElementById('onboarding-session-name');
const onboardingTaskList = document.getElementById('onboarding-task-list');
const onboardingTimeHint = document.getElementById('onboarding-time-hint');
const onboardingAddTaskBtn = document.getElementById('onboarding-add-task-btn');
const onboardingBackBtn = document.getElementById('onboarding-back-btn');
const onboardingSkipBtn = document.getElementById('onboarding-skip-btn');
const onboardingNextBtn = document.getElementById('onboarding-next-btn');
const onboardingDismissBtn = document.getElementById('onboarding-dismiss-btn');
const tutorialOverlay = document.getElementById('tutorial-overlay');
const tutorialDots = document.getElementById('tutorial-dots');
const tutorialTooltip = document.getElementById('tutorial-tooltip');
const tutorialTooltipTitle = document.getElementById('tutorial-tooltip-title');
const tutorialTooltipBody = document.getElementById('tutorial-tooltip-body');
const tutorialDoneBtn = document.getElementById('tutorial-done-btn');
const tutorialSkipBtn = document.getElementById('tutorial-skip-btn');
const tutorialSpotlight = document.getElementById('tutorial-spotlight');
const tutorialBackdrop = document.getElementById('tutorial-backdrop');
const tutorialOverlayHome = tutorialOverlay?.parentElement;
const shortcutsModal = document.getElementById('shortcuts-modal');
const shortcutsCloseBtn = document.getElementById('shortcuts-close-btn');
const shortcutsResetBtn = document.getElementById('shortcuts-reset-btn');
const shortcutsList = document.getElementById('shortcuts-list');
const dataModal = document.getElementById('data-modal');
const dataModalStatus = document.getElementById('data-modal-status');
const dataBackupNowBtn = document.getElementById('data-backup-now-btn');
const dataRestoreBtn = document.getElementById('data-restore-btn');
const dataOpenFolderBtn = document.getElementById('data-open-folder-btn');
const dataCloseBtn = document.getElementById('data-close-btn');
const invoiceSettingsModal = document.getElementById('invoice-settings-modal');
const invoiceSettingsAvatarBtn = document.getElementById('invoice-settings-avatar-btn');
const invoiceSettingsAvatarPreview = document.getElementById('invoice-settings-avatar-preview');
const invoiceSettingsAvatarPlaceholder = document.getElementById('invoice-settings-avatar-placeholder');
const invoiceSettingsAvatarInput = document.getElementById('invoice-settings-avatar-input');
const invoiceSettingsAvatarRemoveBtn = document.getElementById('invoice-settings-avatar-remove-btn');
const invoiceSettingsNameInput = document.getElementById('invoice-settings-name');
const invoiceSettingsBusinessNameInput = document.getElementById('invoice-settings-business-name');
const invoiceSettingsEmailInput = document.getElementById('invoice-settings-email');
const invoiceSettingsAddressInput = document.getElementById('invoice-settings-address');
const invoiceSettingsHourlyRateInput = document.getElementById('invoice-settings-hourly-rate');
const invoiceSettingsRoundOptions = document.getElementById('invoice-settings-round-options');
const invoiceSettingsRoundScopeRow = document.getElementById('invoice-settings-round-scope-row');
const invoiceSettingsRoundScopeOptions = document.getElementById('invoice-settings-round-scope-options');
const invoiceSettingsDoneBtn = document.getElementById('invoice-settings-done-btn');
const invoiceSettingsCancelBtn = document.getElementById('invoice-settings-cancel-btn');
let invoiceSettingsFormLogoDataUrl = '';
let invoiceSettingsFormRoundMinutes = null;
let invoiceSettingsFormRoundScope = 'session';
const licenseModal = document.getElementById('license-modal');
const licenseModalStatus = document.getElementById('license-modal-status');
const licenseModalDetail = document.getElementById('license-modal-detail');
const licenseModalForm = document.getElementById('license-modal-form');
const licenseKeyInput = document.getElementById('license-key-input');
const licenseEmailInput = document.getElementById('license-email-input');
const licenseModalError = document.getElementById('license-modal-error');
const licenseActivateBtn = document.getElementById('license-activate-btn');
const licenseBuyBtn = document.getElementById('license-buy-btn');
const licenseDeactivateBtn = document.getElementById('license-deactivate-btn');
const focusView = document.getElementById('focus-view');
const doneView = document.getElementById('done-view');
const plannedSessionsList = document.getElementById('planned-sessions-list');
const plannedSessionsCollapseAllBtn = document.getElementById('planned-sessions-collapse-all-btn');
const plannedSessionsSavedBtn = document.getElementById('planned-sessions-saved-btn');
const plannedSessionsHeading = document.getElementById('planned-sessions-heading');
const savedForLaterToast = document.getElementById('saved-for-later-toast');
const appToast = document.getElementById('app-toast');
const plannedSessionsFilterBtn = document.getElementById('planned-sessions-filter-btn');
const plannedSessionsFilterMenu = document.getElementById('planned-sessions-filter-menu');
const planSessionBtn = document.getElementById('plan-session-btn');
const newSessionMenu = document.getElementById('new-session-menu');
const quickStartModal = document.getElementById('quick-start-modal');
const quickStartSessionNameInput = document.getElementById('quick-start-session-name');
const quickStartBillableBtn = document.getElementById('quick-start-billable-btn');
const quickStartTaskList = document.getElementById('quick-start-task-list');
const quickStartAddTaskBtn = document.getElementById('quick-start-add-task-btn');
const quickStartSchedulerBtn = document.getElementById('quick-start-scheduler-btn');
const quickStartConfirmBtn = document.getElementById('quick-start-confirm-btn');
const quickStartCancelBtn = document.getElementById('quick-start-cancel-btn');
const quickStartDesignSprintRow = document.getElementById('quick-start-design-sprint-row');
const quickStartDesignSprintBtn = document.getElementById('quick-start-design-sprint-btn');
const sessionList = document.getElementById('session-list');
const startBtn = document.getElementById('start-btn');
const designSprintToggleBtn = document.getElementById('design-sprint-toggle-btn');
const designSprintBar = document.getElementById('design-sprint-bar');
const designSprintWrapUpToast = document.getElementById('design-sprint-wrap-up-toast');
const designSprintTrack = document.getElementById('design-sprint-track');
const designSprintTaskMenu = document.getElementById('design-sprint-task-menu');
const designSprintPauseBtn = document.getElementById('design-sprint-pause-btn');
const designSprintRestartBtn = document.getElementById('design-sprint-restart-btn');
const designSprintCompleteBtn = document.getElementById('design-sprint-complete-btn');
const designSprintExtendBtn = document.getElementById('design-sprint-extend-btn');
const designSprintSkipBtn = document.getElementById('design-sprint-skip-btn');
const designSprintEditBtn = document.getElementById('design-sprint-edit-btn');
const designSprintSchedulerBtn = document.getElementById('design-sprint-scheduler-btn');
const designSprintFullscreenBtn = document.getElementById('design-sprint-fullscreen-btn');
const designSprintColorsBtn = document.getElementById('design-sprint-colors-btn');
const designSprintEdgeBtn = document.getElementById('design-sprint-edge-btn');
const designSprintEdgePanel = document.getElementById('design-sprint-edge-panel');
const designSprintDashboardBtn = document.getElementById('design-sprint-dashboard-btn');
const designSprintFullscreenTimer = document.getElementById('design-sprint-fullscreen-timer');
const designSprintFullscreenTimerTime = document.getElementById('design-sprint-fullscreen-timer-time');
const designSprintFullscreenHero = document.getElementById('design-sprint-fullscreen-hero');
const designSprintFullscreenHeroTime = document.getElementById('design-sprint-fullscreen-hero-time');
const designSprintFullscreenHeroTask = document.getElementById('design-sprint-fullscreen-hero-task');
const designSprintFullscreenLeft = document.getElementById('design-sprint-fullscreen-left');
const designSprintFullscreenLeftTime = document.getElementById('design-sprint-fullscreen-left-time');
const designSprintFullscreenClock = document.getElementById('design-sprint-fullscreen-clock');
const designSprintFullscreenClockTime = document.getElementById('design-sprint-fullscreen-clock-time');
const designSprintFullscreenProgress = document.getElementById('design-sprint-fullscreen-progress');
const designSprintFullscreenProgressValue = document.getElementById('design-sprint-fullscreen-progress-value');
const designSprintApproachGlow = document.getElementById('design-sprint-approach-glow');
const designSprintFullscreenPomodoro = document.getElementById('design-sprint-fullscreen-pomodoro');
const designSprintFullscreenPomodoroLabel = document.getElementById('design-sprint-fullscreen-pomodoro-label');
const designSprintFullscreenPomodoroTime = document.getElementById('design-sprint-fullscreen-pomodoro-time');
const designSprintFullscreenMenuBtn = document.getElementById('design-sprint-fullscreen-menu-btn');
const designSprintFullscreenOptions = document.getElementById('design-sprint-fullscreen-options');
const designSprintShowTimeBtn = document.getElementById('design-sprint-show-time-btn');
const designSprintShowBigTimerBtn = document.getElementById('design-sprint-show-big-timer-btn');
const designSprintShowLeftBtn = document.getElementById('design-sprint-show-left-btn');
const designSprintShowClockBtn = document.getElementById('design-sprint-show-clock-btn');
const designSprintShowPomodoroBtn = document.getElementById('design-sprint-show-pomodoro-btn');
const designSprintShowProgressBtn = document.getElementById('design-sprint-show-progress-btn');
const designSprintShowColorsBtn = document.getElementById('design-sprint-show-colors-btn');
const designSprintTimeModal = document.getElementById('design-sprint-time-modal');
const earlyFinishModal = document.getElementById('design-sprint-early-finish-modal');
const earlyFinishMessage = document.getElementById('design-sprint-early-finish-message');
const earlyFinishNextBtn = document.getElementById('design-sprint-early-finish-next-btn');
const earlyFinishFreeBtn = document.getElementById('design-sprint-early-finish-free-btn');
const designSprintWrapUpStep = document.getElementById('design-sprint-wrap-up-step');
const designSprintExtendStep = document.getElementById('design-sprint-extend-step');
const designSprintWrapUpTaskNameEl = document.getElementById('design-sprint-wrap-up-task-name');
const designSprintWrapUpExtendBtn = document.getElementById('design-sprint-wrap-up-extend-btn');
const designSprintWrapUpContinueBtn = document.getElementById('design-sprint-wrap-up-continue-btn');
const designSprintExtendInput = document.getElementById('design-sprint-extend-input');
const designSprintExtendConfirmBtn = document.getElementById('design-sprint-extend-confirm-btn');
const designSprintExtendCancelBtn = document.getElementById('design-sprint-extend-cancel-btn');
const designSprintExtendStepMessage = document.getElementById('design-sprint-extend-step-message');
const designSprintShortcutModal = document.getElementById('design-sprint-shortcut-modal');
const designSprintShortcutOkBtn = document.getElementById('design-sprint-shortcut-ok-btn');
const designSprintShortcutDismissInput = document.getElementById('design-sprint-shortcut-dismiss');
let clearQueueScopeSessionId = null;
const clearSessionModal = document.getElementById('clear-session-modal');
const clearSessionAllBtn = document.getElementById('clear-session-all-btn');
const clearSessionCompletedBtn = document.getElementById('clear-session-completed-btn');
const clearSessionCancelBtn = document.getElementById('clear-session-cancel-btn');
const archiveSessionModal = document.getElementById('archive-session-modal');
const archiveSessionMessage = document.getElementById('archive-session-message');
const archiveSessionConfirmBtn = document.getElementById('archive-session-confirm-btn');
const archiveSessionDeleteBtn = document.getElementById('archive-session-delete-btn');
const archiveSessionCancelBtn = document.getElementById('archive-session-cancel-btn');
const deleteSessionForeverModal = document.getElementById('delete-session-forever-modal');
const deleteSessionForeverMessage = document.getElementById('delete-session-forever-message');
const deleteSessionForeverConfirmBtn = document.getElementById('delete-session-forever-confirm-btn');
const deleteSessionForeverCancelBtn = document.getElementById('delete-session-forever-cancel-btn');
const deleteHistoryModal = document.getElementById('delete-history-modal');
const deleteHistoryMessage = document.getElementById('delete-history-message');
const deleteHistoryConfirmBtn = document.getElementById('delete-history-confirm-btn');
const deleteHistoryCancelBtn = document.getElementById('delete-history-cancel-btn');
const sprintScheduleModal = document.getElementById('sprint-schedule-modal');
const sprintScheduleMessage = document.getElementById('sprint-schedule-message');
const sprintScheduleLimitInput = document.getElementById('sprint-schedule-limit');
const sprintScheduleConfirmBtn = document.getElementById('sprint-schedule-confirm');
const sprintScheduleSchedulerBtn = document.getElementById('sprint-schedule-scheduler');
const sprintScheduleCancelBtn = document.getElementById('sprint-schedule-cancel');
const appAlertModal = document.getElementById('app-alert-modal');
const appAlertTitle = document.getElementById('app-alert-title');
const appAlertMessage = document.getElementById('app-alert-message');
const appAlertOkBtn = document.getElementById('app-alert-ok-btn');
const whatsNewModal = document.getElementById('whats-new-modal');
const whatsNewSlidesView = document.getElementById('whats-new-slides-view');
const whatsNewHistoryView = document.getElementById('whats-new-history-view');
const whatsNewHistoryList = document.getElementById('whats-new-history-list');
const whatsNewVersion = document.getElementById('whats-new-version');
const whatsNewVersionDate = document.getElementById('whats-new-version-date');
const whatsNewSlideTitle = document.getElementById('whats-new-slide-title');
const whatsNewSlideBody = document.getElementById('whats-new-slide-body');
const whatsNewDots = document.getElementById('whats-new-dots');
const whatsNewBrowseBtn = document.getElementById('whats-new-browse-btn');
const whatsNewPrevBtn = document.getElementById('whats-new-prev-btn');
const whatsNewNextBtn = document.getElementById('whats-new-next-btn');
const whatsNewDoneBtn = document.getElementById('whats-new-done-btn');
const billableModal = document.getElementById('billable-modal');
const billableModalTitle = document.getElementById('billable-modal-title');
const billableToggleBtn = document.getElementById('billable-toggle-btn');
const billableToggleStatus = document.getElementById('billable-toggle-status');
const billableRateRow = document.getElementById('billable-rate-row');
const billableRateInput = document.getElementById('billable-rate-input');
const billableRoundRow = document.getElementById('billable-round-row');
const billableRoundOptions = document.getElementById('billable-round-options');
const billableRoundScopeRow = document.getElementById('billable-round-scope-row');
const billableRoundScopeOptions = document.getElementById('billable-round-scope-options');
const billableDoneBtn = document.getElementById('billable-done-btn');
const billableCancelBtn = document.getElementById('billable-cancel-btn');
const sessionWindowModal = document.getElementById('session-window-modal');
const sessionWindowModalTitle = document.getElementById('session-window-modal-title');
const sessionWindowStartInput = document.getElementById('session-window-start-input');
const sessionWindowEndInput = document.getElementById('session-window-end-input');
const sessionWindowFit = document.getElementById('session-window-fit');
const sessionWindowDoneBtn = document.getElementById('session-window-done-btn');
const sessionWindowClearBtn = document.getElementById('session-window-clear-btn');
const sessionWindowCancelBtn = document.getElementById('session-window-cancel-btn');
const ganttModal = document.getElementById('gantt-modal');
const ganttModalTitle = document.getElementById('gantt-modal-title');
const ganttModalRange = document.getElementById('gantt-modal-range');
const ganttWindow = document.getElementById('gantt-window');
const ganttWindowScope = document.getElementById('gantt-window-scope');
const ganttWindowStartInput = document.getElementById('gantt-window-start');
const ganttWindowEndInput = document.getElementById('gantt-window-end');
const ganttWindowClearBtn = document.getElementById('gantt-window-clear');
const ganttWindowFit = document.getElementById('gantt-window-fit');
const ganttWindowGearBtn = document.getElementById('gantt-window-gear');
const ganttSettingsBtn = document.getElementById('gantt-settings-btn');
const ganttWindowModal = document.getElementById('gantt-window-modal');
const ganttCalendarsSection = document.getElementById('gantt-calendars');
const ganttCalendarsList = document.getElementById('gantt-calendars-list');
const ganttCalendarsEmpty = document.getElementById('gantt-calendars-empty');
const ganttCalendarsUrlInput = document.getElementById('gantt-calendars-url');
const ganttCalendarsNameInput = document.getElementById('gantt-calendars-name');
const ganttCalendarsStatus = document.getElementById('gantt-calendars-status');
const ganttCalendarsAddBtn = document.getElementById('gantt-calendars-add');
const ganttCalendarsSyncBtn = document.getElementById('gantt-calendars-sync');
const ganttChart = document.getElementById('gantt-chart');
const ganttStage = document.getElementById('gantt-stage');
const ganttUnscheduled = document.getElementById('gantt-unscheduled');
const ganttDoneBtn = document.getElementById('gantt-done-btn');
const ganttColorMenu = document.getElementById('gantt-color-menu');
const ganttSideMenu = document.getElementById('gantt-side-menu');
const sideEventHelpModal = document.getElementById('side-event-help-modal');
const ganttToolbar = document.getElementById('gantt-toolbar');
const ganttViewDayBtn = document.getElementById('gantt-view-day');
const ganttViewWeekBtn = document.getElementById('gantt-view-week');
const ganttWeekNav = document.getElementById('gantt-week-nav');
const ganttWeekPrevBtn = document.getElementById('gantt-week-prev');
const ganttWeekNextBtn = document.getElementById('gantt-week-next');
const ganttWeekTodayBtn = document.getElementById('gantt-week-today');
const ganttWeekResetBtn = document.getElementById('gantt-week-reset');
const ganttWeekFocusBtn = document.getElementById('gantt-week-focus');
const ganttWeekSettings = document.getElementById('gantt-week-settings');
const ganttWeekStartDays = document.getElementById('gantt-week-start-days');
const ganttWeekStartSetting = document.getElementById('gantt-week-start-setting');
const ganttWeekDayCount = document.getElementById('gantt-week-day-count');
const ganttWeekShowDays = document.getElementById('gantt-week-show-days');
const ganttWeekRange = document.getElementById('gantt-week-range');
const ganttWeekSprintModal = document.getElementById('gantt-week-sprint-modal');
const ganttWeekSprintMessage = document.getElementById('gantt-week-sprint-message');
const ganttWeekSprintReplaceBtn = document.getElementById('gantt-week-sprint-replace');
const ganttWeekSprintCancelBtn = document.getElementById('gantt-week-sprint-cancel');
const backToEditBtn = document.getElementById('back-to-edit-btn');
const timerSchedulerBtn = document.getElementById('timer-scheduler-btn');
const timerSizeBtn = document.getElementById('timer-size-btn');
const timerHideBtn = document.getElementById('timer-hide-btn');
const timerHideToast = document.getElementById('timer-hide-toast');
const timerActionsToggle = document.getElementById('timer-actions-toggle');
const timerActionsGroup = document.getElementById('timer-actions-group');
const pauseBtn = document.getElementById('pause-btn');
const restartTaskBtn = document.getElementById('restart-task-btn');
const timerDisplay = document.getElementById('timer-display');
const timerModeLabel = document.getElementById('timer-mode-label');
const focusStack = document.getElementById('focus-stack');
const sessionDrawer = document.getElementById('session-drawer');
const sessionDrawerList = document.getElementById('session-drawer-list');
const sessionDrawerAddTrigger = document.getElementById('session-drawer-add-trigger');
const sessionDrawerAddForm = document.getElementById('session-drawer-add-form');
const sessionDrawerAddInput = document.getElementById('session-drawer-add-input');
const sessionDrawerAddLimit = document.getElementById('session-drawer-add-limit');
const timerBar = document.getElementById('timer-bar');
const timerTaskZone = document.getElementById('timer-task-zone');
const currentTaskEl = document.getElementById('current-task');
const completeBtn = document.getElementById('complete-btn');
const skipBtn = document.getElementById('skip-btn');
const expiredActions = document.getElementById('expired-actions');
const expiredCompleteBtn = document.getElementById('expired-complete-btn');
const expiredRestartBtn = document.getElementById('expired-restart-btn');
const extendBtn = document.getElementById('extend-btn');
const extendPanel = document.getElementById('extend-panel');
const extendInput = document.getElementById('extend-input');
const extendConfirmBtn = document.getElementById('extend-confirm-btn');
const extendCancelBtn = document.getElementById('extend-cancel-btn');
const doneHeadline = document.getElementById('done-headline');
const doneSummary = document.getElementById('done-summary');
const doneTime = document.getElementById('done-time');
const celebrateBtn = document.getElementById('celebrate-btn');
const resetBtn = document.getElementById('reset-btn');
const viewHistoryBtn = document.getElementById('view-history-btn');
const historyModal = document.getElementById('history-modal');
const historyList = document.getElementById('history-list');
const historyCloseBtn = document.getElementById('history-close-btn');
const historyTabSessionsBtn = document.getElementById('history-tab-sessions-btn');
const historyTabReportBtn = document.getElementById('history-tab-report-btn');
const historyTabArchiveBtn = document.getElementById('history-tab-archive-btn');
const historySessionsPanel = document.getElementById('history-sessions-panel');
const historyReportPanel = document.getElementById('history-report-panel');
const historyArchivePanel = document.getElementById('history-archive-panel');
const historyArchiveList = document.getElementById('history-archive-list');
const historyDateToolbar = document.getElementById('history-date-toolbar');
const historyReportStartInput = document.getElementById('history-report-start');
const historyReportEndInput = document.getElementById('history-report-end');
const historyReportSessionSelectWrap = document.getElementById('history-report-session-select-wrap');
const historyReportSessionTrigger = document.getElementById('history-report-session-trigger');
const historyReportSessionValue = document.getElementById('history-report-session-value');
const historyReportSessionMenu = document.getElementById('history-report-session-menu');
const historyReportSummary = document.getElementById('history-report-summary');
const historyReportDailyChart = document.getElementById('history-report-daily-chart');
const historyReportSessionChart = document.getElementById('history-report-session-chart');
const historyReportTableBody = document.getElementById('history-report-table-body');
const historyReportTableFoot = document.getElementById('history-report-table-foot');
const historyExportPdfBtn = document.getElementById('history-export-pdf-btn');
const historyExportInvoiceBtn = document.getElementById('history-export-invoice-btn');
const historyExportCsvBtn = document.getElementById('history-export-csv-btn');
const taskContextMenu = document.getElementById('task-context-menu');
const taskContextEditDetailsBtn = document.getElementById('task-context-edit-details');
const taskContextCompleteBtn = document.getElementById('task-context-complete');
const taskContextIncompleteBtn = document.getElementById('task-context-incomplete');
const taskContextDuplicateBtn = document.getElementById('task-context-duplicate');
const taskContextConvertSessionBtn = document.getElementById('task-context-convert-session');
const taskContextDeleteBtn = document.getElementById('task-context-delete');
const fullscreenTaskToggleBtn = document.getElementById('fullscreen-task-toggle');
const sessionContextMenu = document.getElementById('session-context-menu');
const sessionContextFocusBtn = document.getElementById('session-context-focus');
const sessionContextPinBtn = document.getElementById('session-context-pin');
const sessionContextSaveLaterBtn = document.getElementById('session-context-save-later');
const sessionContextSaveTemplateBtn = document.getElementById('session-context-save-template');
const templateAutocomplete = document.getElementById('template-autocomplete');
const saveTemplateModal = document.getElementById('save-template-modal');
const saveTemplateMessage = document.getElementById('save-template-message');
const saveTemplateNameInput = document.getElementById('save-template-name-input');
const saveTemplateError = document.getElementById('save-template-error');
const saveTemplateConfirmBtn = document.getElementById('save-template-confirm-btn');
const saveTemplateCancelBtn = document.getElementById('save-template-cancel-btn');
const createSessionFilterModal = document.getElementById('create-session-filter-modal');
const createSessionFilterNameInput = document.getElementById('create-session-filter-name-input');
const createSessionFilterTypeOptions = document.getElementById('create-session-filter-type-options');
const createSessionFilterMembershipFields = document.getElementById('create-session-filter-membership-fields');
const createSessionFilterSessionsLabel = document.getElementById('create-session-filter-sessions-label');
const createSessionFilterSessionList = document.getElementById('create-session-filter-session-list');
const createSessionFilterPhraseFields = document.getElementById('create-session-filter-phrase-fields');
const createSessionFilterPhraseLabel = document.getElementById('create-session-filter-phrase-label');
const createSessionFilterPhraseInput = document.getElementById('create-session-filter-phrase-input');
const createSessionFilterError = document.getElementById('create-session-filter-error');
const createSessionFilterConfirmBtn = document.getElementById('create-session-filter-confirm-btn');
const createSessionFilterDeleteBtn = document.getElementById('create-session-filter-delete-btn');
const createSessionFilterCancelBtn = document.getElementById('create-session-filter-cancel-btn');
const createSessionFilterTitle = document.getElementById('create-session-filter-title');
const deleteSessionFilterModal = document.getElementById('delete-session-filter-modal');
const deleteSessionFilterConfirmBtn = document.getElementById('delete-session-filter-confirm-btn');
const deleteSessionFilterCancelBtn = document.getElementById('delete-session-filter-cancel-btn');
const templatesModal = document.getElementById('templates-modal');
const templatesModalBody = document.getElementById('templates-modal-body');
const templatesCloseBtn = document.getElementById('templates-close-btn');
const labsModal = document.getElementById('labs-modal');
const labsModalBody = document.getElementById('labs-modal-body');
const labsCloseBtn = document.getElementById('labs-close-btn');
const pomodoroModal = document.getElementById('pomodoro-modal');
const pomodoroModalBody = document.getElementById('pomodoro-modal-body');
const pomodoroCloseBtn = document.getElementById('pomodoro-close-btn');
const completeTaskModal = document.getElementById('complete-task-modal');
const completeTaskNameEl = document.getElementById('complete-task-name');
const completeTaskDurationInput = document.getElementById('complete-task-duration-input');
const completeTaskConfirmBtn = document.getElementById('complete-task-confirm-btn');
const completeTaskCancelBtn = document.getElementById('complete-task-cancel-btn');
const taskDetailModal = document.getElementById('task-detail-modal');
const taskDetailMenuBtn = document.getElementById('task-detail-menu-btn');
const taskDetailOverflowMenu = document.getElementById('task-detail-overflow-menu');
const taskDetailSessionBadge = document.getElementById('task-detail-session-badge');
const taskDetailNameInput = document.getElementById('task-detail-name-input');
const taskDetailLimitInput = document.getElementById('task-detail-limit-input');
const taskDetailBillableBtn = document.getElementById('task-detail-billable-btn');
const taskDetailBillableOptions = document.getElementById('task-detail-billable-options');
const taskDetailBillableRateInput = document.getElementById('task-detail-billable-rate-input');
const taskDetailBillableRoundOptions = document.getElementById('task-detail-billable-round-options');
const taskDetailBillableRoundScopeRow = document.getElementById('task-detail-billable-round-scope-row');
const taskDetailBillableRoundScopeOptions = document.getElementById('task-detail-billable-round-scope-options');
const taskDetailNotesInput = document.getElementById('task-detail-notes-input');
const taskDetailLinkPreviews = document.getElementById('task-detail-link-previews');
const taskDetailSubtasksList = document.getElementById('task-detail-subtasks-list');
const taskDetailSubtaskAdd = document.getElementById('task-detail-subtask-add');
const taskDetailAddAttachmentBtn = document.getElementById('task-detail-add-attachment-btn');
const taskDetailAttachmentsList = document.getElementById('task-detail-attachments-list');
const taskDetailDeleteBtn = document.getElementById('task-detail-delete-btn');
const taskDetailDuplicateBtn = document.getElementById('task-detail-duplicate-btn');
const taskDetailMoveSelectWrap = document.getElementById('task-detail-move-select-wrap');
const taskDetailMoveTrigger = document.getElementById('task-detail-move-trigger');
const taskDetailMoveValue = document.getElementById('task-detail-move-value');
const taskDetailMoveMenu = document.getElementById('task-detail-move-menu');
const taskDetailMoveBtn = document.getElementById('task-detail-move-btn');
const taskDetailTemplateSelectWrap = document.getElementById('task-detail-template-select-wrap');
const taskDetailTemplateTrigger = document.getElementById('task-detail-template-trigger');
const taskDetailTemplateValue = document.getElementById('task-detail-template-value');
const taskDetailTemplateMenu = document.getElementById('task-detail-template-menu');
const taskDetailAddTemplateBtn = document.getElementById('task-detail-add-template-btn');
const taskDetailNewTemplateBtn = document.getElementById('task-detail-new-template-btn');
const taskDetailDoneBtn = document.getElementById('task-detail-done-btn');

let taskContextMenuTarget = null;
let sessionContextMenuTarget = null;
let pendingArchiveSessionId = null;
let pendingDeleteForeverSessionId = null;
let pendingDeleteForeverSource = null;
let pendingDeleteHistoryEntryId = null;
let pendingBillableSessionId = null;
let pendingSessionWindowId = null;
let ganttTarget = null;
let schedulerPlacementUndo = [];
let ganttView = 'day';
let ganttWeekStartKey = null;
let ganttFocusToday = false;
let ganttWeekLoadedStart = null;
let ganttWeekLoadedEnd = null;
let ganttWeekJumpToWindow = true;
let ganttWeekDaySnapTimer = 0;
let ganttWeekLastScrollTop = 0;
let ganttWeekScrollAnchor = null;
const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
let ganttWeekFittedKey = null;
let ganttWeekScrollIntent = false;
let ganttWeekSnapTimers = [];
let ganttWeekResizeObserver = null;
let ganttWeekLayoutLock = false;
let ganttTimeZoom = 1;
const GANTT_TIME_ZOOM_STEP = 1.25;
const GANTT_TIME_ZOOM_MAX = 8;
let ganttWeekSprintDate = null;
let ganttDrag = null;
let ganttCreateDraft = null;
let sideEventDraft = null;
let sideEventRenameId = null;
let sideEventMenuId = null;
let sideCreateContext = null;
let sideEventClickAt = 0;
let sideEventClickId = null;
let ganttRenameTaskIndex = null;
let ganttNowLineTimer = null;
let ganttSwapAnimating = false;
let ganttSuppressBackdropClick = false;
let inQueueRailExpanded = false;
let templateRailExpanded = false;
let schedulerSessionsCollapsed = false;
let schedulerSessionsMotion = 0;
let sprintQueueRailPending = false;
let ganttColorTaskIndex = null;
let billableSnapshot = null;
let quickStartBillableDraft = null;
let quickStartDesignSprint = false;
let quickStartSchedulerDraft = null;
let pendingSaveTemplate = null;
let pendingCompleteTask = null;
let pendingTaskDetail = null;
let taskDetailMoveListId = '';
let taskDetailTemplateId = '';
let taskDetailMoveMenuOpen = false;
let taskDetailTemplateMenuOpen = false;
let taskDetailOverflowMenuOpen = false;
let taskDetailLinkPreviewTimer = null;
let taskDetailLinkPreviewRequestId = 0;
let templateAutocompleteState = null;
let templateEditorState = null;
let focusDimensionsRaf = null;
let drawerOpen = false;
let drawerCloseTimer = null;
let sessionExpandTimer = null;
let timerBarHideTimeout = null;
let timerBarHideNoticeTimeout = null;
let timerHideShortcutFailureAlerted = false;
let focusBarWidthCache = null;
let lastEarningsSplitDisplayText = '';
let isInitializing = true;
let expandedHistoryEntryIds = new Set();
let expandedArchivedSessionIds = new Set();
let historyHighlightRunId = null;
let historyModalTab = 'sessions';
let metaKeyHeld = false;
let historyReportSessionFilter = '';
let historyReportSessionMenuOpen = false;
let plannedSessionsFilterMenuOpen = false;
let plannedSessionsFilterAnchor = null;
let sessionFocusId = null;
let savedForLaterView = false;
let savedForLaterToastTimer = null;
const SAVED_FOR_LATER_TOAST_MS = 4000;
let analyticsPreset = 'last14';
let analyticsSessionFilter = '';
let analyticsSessionMenuOpen = false;
let analyticsDailyMetric = 'tasks';
let analyticsSessionMetric = 'tasks';
let analyticsCompletedGrouping = 'none';

const SESSION_LIST_FILTERS = ['all', 'pinned', 'recent'];
const SESSION_LIST_FILTER_LABELS = {
  all: 'All sessions',
  pinned: 'Pinned sessions',
  recent: 'Recent sessions',
};
const CUSTOM_SESSION_FILTER_TYPES = ['include', 'exclude', 'contains', 'notContains', 'exact'];
const CUSTOM_SESSION_FILTER_MEMBERSHIP_TYPES = new Set(['include', 'exclude']);
const RECENT_SESSIONS_LIMIT = 15;
let createSessionFilterSelectedIds = new Set();
let createSessionFilterType = 'include';
let editingSessionFilterId = null;

const SESSION_HISTORY_MAX = 200;

const FOCUS_BAR_BASE_HEIGHT = 56;
const FOCUS_BAR_BASE_MIN_WIDTH = 300;
const FOCUS_BAR_BASE_MAX_WIDTH = 450;
const FOCUS_BAR_ACTIONS_OPEN_EXTRA = 228;
const FOCUS_BAR_SCALE_SMALL = 0.75;
const DESIGN_SPRINT_BAR_HEIGHT = 30;
const DESIGN_SPRINT_BAR_HEIGHT_INLINE = 18;
const DESIGN_SPRINT_WRAP_UP_TOAST_EXTRA = 44;
const DESIGN_SPRINT_TASK_MENU_GAP = 10;
const DESIGN_SPRINT_TASK_MENU_MIN_EXTRA = 52;
let designSprintActionsMenuOpen = false;
let designSprintEdgePanelOpen = false;
let designSprintMenuCentered = false;
let designSprintFullscreenOptionsOpen = false;
let designSprintWallClockInterval = null;
let designSprintActionsMenuExtraHeight = 0;
let designSprintMenuAnchorSegment = null;
let designSprintWrapUpPromptTaskIndex = null;
/** User chose to keep going without extending — skip auto wrap-up for this task. */
let designSprintWrapUpSuppressedForTaskIndex = null;
let designSprintPauseForTimeModal = false;
let designSprintTimeModalFromWrapUp = false;

const DESIGN_SPRINT_SEGMENT_CHECK_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const DESIGN_SPRINT_WRAP_UP_MS = 60 * 1000;
const TIMER_BAR_HIDE_DURATION_MS = 5 * 60 * 1000;
const TIMER_BAR_HIDE_NOTICE_MS = 4000;
const TIMER_BAR_HIDE_NOTICE_WIDTH = 460;
const FOCUS_DRAWER_GAP = 6;
const DRAWER_CLOSE_DELAY_MS = 280;
const SESSION_EXPAND_DELAY_MS = 400;

const FUN_SESSION_NAMES = [
  'Research Flying Wombats',
  'Design a Tricycle',
  'Create a Language',
  'Invent Underwater Wi-Fi',
  'Train Secret Squirrels',
  'Build a Cloud Castle',
  'Study Moon Cheese',
  'Plan a Dragon Parade',
  'Draft Robot Poetry',
  'Organize Penguin Elections',
  'Develop Invisible Ink Recipes',
  'Map the Sock Dimension',
  'Negotiate with Houseplants',
  'Reverse Engineer Rainbows',
  'Assemble a Time Machine',
  'Catalog Mythical Traffic Laws',
  'Prototype a Hover Toaster',
  'Translate Whale Songs',
  'Choreograph Cloud Formations',
  'Invent Silent Fireworks',
  'Research Left-Handed Scissors',
  'Design Intergalactic Postcards',
  'Create a Spaghetti Algorithm',
  'Build a Haunted Spreadsheet',
  'Study Ancient Meme Archaeology',
  'Plan a Submarine Picnic',
  'Draft Laws for Fictional Towns',
  'Organize a Library of Smells',
  'Develop Self-Folding Laundry',
  'Map Emotion Color Codes',
  'Negotiate Nap Time Policies',
  'Reverse Engineer Dreams',
  'Assemble a Peanut Butter Engine',
  'Catalog Impossible Inventions',
  'Prototype Emotion-Powered Cars',
  'Translate Cat Disapproval',
  'Choreograph Ant Parades',
  'Invent Gravity-Optional Shoes',
  'Research Why Tuesdays Feel Long',
  'Design Furniture for Ghosts',
  'Create a Diplomatic Fruit Treaty',
  'Build a Museum of Lost Keys',
  'Study the Physics of Hugs',
  'Plan a Zero-Gravity Bake Sale',
  'Draft a Manifesto for Pigeons',
  'Organize a Tournament of Yawns',
  'Develop Edible Music Notes',
  'Map the Underground Tea Network',
  'Negotiate with Door Handles',
  'Reverse Engineer Laughter',
  'Assemble a Perpetual Snack Machine',
  'Catalog Rare Cloud Species',
  'Prototype a Mood-Reactive Hat',
  'Translate Dolphin Sarcasm',
  'Choreograph Falling Leaves',
  'Invent a Portable Sunrise',
  'Research Competitive Napping',
  'Design a Submarine Skyscraper',
  'Create Alphabet Soup Fonts',
  'Build a Secret Treehouse Embassy',
  'Study the History of Bubbles',
  'Plan a Mars Grocery Run',
  'Draft Rules for Polite Robots',
  'Organize a Socks Reunion',
  'Develop Self-Watering Books',
  'Map the Kingdom of Lost Buttons',
  'Negotiate with Alarm Clocks',
  'Reverse Engineer Déjà Vu',
  'Assemble a Sandwich Compass',
  'Catalog Imaginary Sports',
  'Prototype a Weather Machine',
  'Translate Owl Philosophy',
  'Choreograph Thunder Applause',
  'Invent Edible Bubble Wrap',
  'Research Invisible Paint',
  'Design a Roller Coaster for Turtles',
  'Create a Code of Hammock Ethics',
  'Build a Lighthouse on Mars',
  'Study the Aerodynamics of Paper Planes',
  'Plan a Festival of Unused Ideas',
  'Draft a Treaty with Robots',
  'Organize a Parade of Hats',
  'Develop Glow-in-the-Dark Soup',
  'Map Uncharted Fridge Territories',
  'Negotiate Lunch Break Extensions',
  'Reverse Engineer Magic Tricks',
  'Assemble a Robot Orchestra',
  'Catalog Forgotten Superpowers',
  'Prototype a Thinking Cap 2.0',
  'Translate Snowflake Opinions',
  'Choreograph Synchronized Blinking',
  'Invent Portable Night Mode for the Sun',
  'Research Competitive Whistling',
  'Design a Staircase to Nowhere',
  'Create a Museum of Almost Ideas',
  'Build a Submarine Bicycle',
  'Study the Lifecycle of Excuses',
  'Plan a Zero-Spam Email Utopia',
  'Draft a Constitution for Chairs',
  'Organize a Convention of Shadows',
];

const DONE_HEADLINES = [
  'You rock!',
  'Slayed it!',
  'Nailed it!',
  'Crushed it!',
  'Look at you go!',
  'Mission complete!',
  'Absolute legend!',
  "Chef's kiss!",
  'On fire today!',
  'Mic drop!',
  'Peak performance!',
  'No notes!',
  "That's a wrap!",
  'Unstoppable!',
  'Main character energy!',
  'Zero left behind!',
  'Fully slashed!',
  'All gas, no brakes!',
  'You showed up!',
  'Gold star energy!',
  'Done and dusted!',
  "That's the move!",
  'Beast mode!',
  'Big win energy!',
  'Consider it handled!',
  'Hat tip to you!',
];

let doneHeadlineIndex = Math.floor(Math.random() * DONE_HEADLINES.length);

function getNextDoneHeadline() {
  const headline = DONE_HEADLINES[doneHeadlineIndex];
  doneHeadlineIndex = (doneHeadlineIndex + 1) % DONE_HEADLINES.length;
  return headline;
}

function getRandomFunSessionName() {
  return FUN_SESSION_NAMES[Math.floor(Math.random() * FUN_SESSION_NAMES.length)];
}
const FOCUS_DRAWER_SLOT = 180 + 16 + 6 + 8 + 44;
const DRAWER_ADD_FOOTER_HEIGHT = 40;

function getTimerBarScale() {
  return state.timerBarSize === 'small' ? FOCUS_BAR_SCALE_SMALL : 1;
}

function isTimerBarFullscreen() {
  return state.timerBarSize === 'fullscreen';
}

function normalizeTimerBarSize(size) {
  if (size === 'small' || size === 'fullscreen') return size;
  return 'normal';
}

function getScaledFocusBarHeight() {
  return Math.round(FOCUS_BAR_BASE_HEIGHT * getTimerBarScale());
}

function getScaledFocusBarMinWidth() {
  return Math.round(FOCUS_BAR_BASE_MIN_WIDTH * getTimerBarScale());
}

function getScaledFocusBarMaxWidth() {
  return Math.round(FOCUS_BAR_BASE_MAX_WIDTH * getTimerBarScale());
}

function applyTimerBarSizeClass() {
  const inFocus = state.mode === 'focus';
  const sprint = isDesignSprintFocus();
  document.body.classList.toggle('timer-bar-size-small', inFocus && !sprint && state.timerBarSize === 'small');
  document.body.classList.toggle('timer-bar-size-fullscreen', inFocus && !sprint && state.timerBarSize === 'fullscreen');
}

function isDesignSprintFocus() {
  return state.mode === 'focus'
    && state.designSprintMode
    && isLabsFeatureEnabled('designSprints');
}

function normalizeDesignSprintEdge(edge) {
  if (edge === 'top' || edge === 'left' || edge === 'right') return edge;
  return 'bottom';
}

function isDesignSprintVerticalEdge(edge = state.designSprintEdge) {
  const normalized = normalizeDesignSprintEdge(edge);
  return normalized === 'left' || normalized === 'right';
}

function getDesignSprintLayoutEdge() {
  if (!isDesignSprintFocus() || isDesignSprintFullscreen()) return 'bottom';
  return normalizeDesignSprintEdge(state.designSprintEdge);
}

function syncDesignSprintEdgeClass() {
  const edge = getDesignSprintLayoutEdge();
  document.body.classList.toggle('design-sprint-edge-top', edge === 'top');
  document.body.classList.toggle('design-sprint-edge-left', edge === 'left');
  document.body.classList.toggle('design-sprint-edge-right', edge === 'right');
  const currentEdge = normalizeDesignSprintEdge(state.designSprintEdge);
  document.querySelectorAll('[data-design-sprint-edge]').forEach((button) => {
    const on = button.getAttribute('data-design-sprint-edge') === currentEdge;
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  if (designSprintEdgeBtn) {
    const edgeLabels = { bottom: 'bottom', top: 'top', left: 'left', right: 'right' };
    designSprintEdgeBtn.dataset.edge = currentEdge;
    designSprintEdgeBtn.setAttribute('aria-label', `Bar orientation, ${edgeLabels[currentEdge]}`);
  }
  syncDesignSprintLabelStyleClass();
}

function isDesignSprintFullscreen() {
  return isDesignSprintFocus() && !!state.designSprintFullscreen;
}

function syncDesignSprintFullscreenClass() {
  document.body.classList.toggle('design-sprint-fullscreen', isDesignSprintFullscreen());
  document.body.classList.toggle(
    'design-sprint-big-timer',
    isDesignSprintFullscreen() && !!state.designSprintShowBigTimer
  );
  document.body.classList.toggle(
    'design-sprint-task-colors',
    isDesignSprintFocus() && sprintTaskColorsActive()
  );
  syncDesignSprintEdgeClass();
}

function getDesignSprintTimeModalOverlayHeight() {
  const avail = window.screen?.availHeight;
  if (Number.isFinite(avail) && avail > DESIGN_SPRINT_BAR_HEIGHT) {
    return Math.floor(avail);
  }
  return 720;
}

let sprintSchedulerOpen = false;

function isDesignSprintOverlayOpen() {
  return isDesignSprintTimeModalOpen()
    || isDesignSprintShortcutModalOpen()
    || isEarlyFinishModalOpen()
    || designSprintMenuCentered
    || sprintSchedulerOpen;
}

function measureDesignSprintInwardSize(element) {
  if (!element) return 0;
  const rect = element.getBoundingClientRect();
  return Math.ceil(isDesignSprintVerticalEdge() ? rect.width : rect.height);
}

function getDesignSprintBarHeight() {
  return state.designSprintLabelsInline ? DESIGN_SPRINT_BAR_HEIGHT_INLINE : DESIGN_SPRINT_BAR_HEIGHT;
}

function syncDesignSprintLabelStyleClass() {
  document.body.classList.toggle('design-sprint-labels-inline', !!state.designSprintLabelsInline);
  document.querySelectorAll('[data-design-sprint-labels]').forEach((button) => {
    const inside = button.getAttribute('data-design-sprint-labels') === 'inside';
    const on = inside === !!state.designSprintLabelsInline;
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-checked', on ? 'true' : 'false');
  });
}

function getDesignSprintStripExtent() {
  let extent = getDesignSprintBarHeight();
  if (isDesignSprintWrapUpToastVisible() && !isDesignSprintFullscreen()) {
    const toastExtra = isDesignSprintVerticalEdge()
      ? measureDesignSprintInwardSize(designSprintWrapUpToast) + 16
      : DESIGN_SPRINT_WRAP_UP_TOAST_EXTRA;
    extent += Math.max(DESIGN_SPRINT_WRAP_UP_TOAST_EXTRA, toastExtra);
  }
  if (designSprintActionsMenuOpen && !designSprintMenuCentered) {
    extent = Math.max(
      extent,
      getDesignSprintBarHeight() + Math.max(
        DESIGN_SPRINT_TASK_MENU_MIN_EXTRA,
        designSprintActionsMenuExtraHeight,
      ),
    );
  }
  return extent;
}

function getDesignSprintWindowOptions() {
  if (isDesignSprintFullscreen()) {
    return { designSprint: true, fullscreen: true };
  }
  const overlay = isDesignSprintOverlayOpen();
  return {
    designSprint: true,
    overlay,
    edge: normalizeDesignSprintEdge(state.designSprintEdge),
    height: overlay ? getDesignSprintTimeModalOverlayHeight() : getDesignSprintStripExtent(),
  };
}

function syncDesignSprintTimeModalPresentation(open) {
  document.body.classList.toggle('design-sprint-time-modal-open', !!open);
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
}

function isClassicFocusSchedulerOpen() {
  return state.mode === 'focus' && sprintSchedulerOpen && !isDesignSprintFocus();
}

function getFocusWindowModeOptions() {
  if (isDesignSprintFocus()) return getDesignSprintWindowOptions();
  if (isClassicFocusSchedulerOpen() && !isTimerBarFullscreen()) {
    return {
      overlay: true,
      height: getDesignSprintTimeModalOverlayHeight(),
    };
  }
  if (isTimerBarFullscreen()) {
    return { fullscreen: true };
  }
  return {
    height: getScaledFocusBarHeight(),
    focusPosition: state.focusPosition,
    focusPositionCustomized: state.focusPositionCustomized,
  };
}

function getFocusDimensionsPayload(barWidth) {
  if (isDesignSprintFocus()) {
    return {
      ...getDesignSprintWindowOptions(),
      preservePosition: false,
      focusPositionCustomized: false,
    };
  }
  if (isClassicFocusSchedulerOpen() && !isTimerBarFullscreen()) {
    return {
      overlay: true,
      height: getDesignSprintTimeModalOverlayHeight(),
      preservePosition: false,
      focusPositionCustomized: false,
    };
  }
  if (isTimerBarFullscreen()) {
    return {
      fullscreen: true,
      preservePosition: false,
      focusPositionCustomized: false,
    };
  }
  return {
    width: barWidth,
    height: getScaledFocusBarHeight(),
    x: state.focusPosition?.x,
    y: state.focusPosition?.y,
    preservePosition: state.focusPositionCustomized,
    focusPositionCustomized: state.focusPositionCustomized,
  };
}

function applyDesignSprintPresentation() {
  const active = isDesignSprintFocus();
  if (!active) {
    closeDesignSprintActionsModal();
    closeDesignSprintFullscreenOptions();
  }
  document.body.classList.toggle('design-sprint-active', active);
  syncDesignSprintFullscreenClass();
  syncDesignSprintEdgeClass();
  if (designSprintBar) {
    designSprintBar.classList.toggle('hidden', !active);
    designSprintBar.setAttribute('aria-hidden', active ? 'false' : 'true');
  }
  if (active) {
    renderDesignSprintBar();
  } else if (designSprintTrack) {
    designSprintTrack.innerHTML = '';
  }
  syncDesignSprintInteraction();
  syncDesignSprintApproachGlow();
}

function syncDesignSprintAfterLayout() {
  if (!isDesignSprintFocus()) return;
  applyDesignSprintPresentation();
  scheduleFocusDimensionsUpdate();
}

function getDesignSprintTasks() {
  return state.sessionTasks.filter((task) => task.limitMs && task.limitMs > 0);
}

function getDesignSprintTotalLimitMs(tasks) {
  return tasks.reduce((sum, task) => sum + (task.limitMs || 0), 0);
}

function getDesignSprintWorkedMs(tasks) {
  return tasks.reduce((sum, task) => {
    const taskIndex = state.sessionTasks.indexOf(task);
    if (task.completed) return sum + (task.limitMs || 0);
    if (task.skipped || taskIndex !== state.focusTaskIndex) return sum;
    const elapsed = Math.max(0, getDesignSprintTaskElapsedMs(task, taskIndex));
    return sum + Math.min(task.limitMs || 0, elapsed);
  }, 0);
}

function getDesignSprintWorkedPercent() {
  const tasks = getDesignSprintTasks();
  const total = getDesignSprintTotalLimitMs(tasks);
  if (!total) return null;
  return Math.min(100, Math.round((getDesignSprintWorkedMs(tasks) / total) * 100));
}

function getDesignSprintSegmentState(task, taskIndex) {
  if (task.completed) return 'completed';
  if (task.skipped) return 'skipped';
  if (taskIndex === state.focusTaskIndex) return 'current';
  return 'upcoming';
}

function designSprintSegmentClass(task, segmentState) {
  const classes = ['design-sprint-segment', `design-sprint-segment--${segmentState}`];
  if (task.freeTime) classes.push('design-sprint-segment--free');
  if (segmentState === 'current' && state.limitExpired && state.limitExpiredKind === 'task') {
    classes.push('design-sprint-segment--expired');
  }
  if (segmentState === 'current' && designSprintActionsMenuOpen) {
    classes.push('design-sprint-segment--menu-open');
  }
  return classes.join(' ');
}

function getDesignSprintTaskElapsedMs(task, taskIndex) {
  if (taskIndex === state.focusTaskIndex && !task.completed) {
    return state.elapsedMs;
  }
  return task.elapsedMs || 0;
}

function isDesignSprintTaskOvertimeActive(task, taskIndex) {
  if (taskIndex === state.focusTaskIndex && !task.completed) {
    return isTaskOvertimeActive();
  }
  return !!task.taskOvertimeMode;
}

function getDesignSprintBarSpan(task, taskIndex) {
  const limitMs = task?.limitMs || 0;
  if (!limitMs || task.completed || isDesignSprintTaskOvertimeActive(task, taskIndex)) return null;
  const remainingMs = taskIndex === state.focusTaskIndex
    ? Math.max(0, getTaskDisplayMs(task))
    : Math.max(0, getTaskDisplayMsForElapsed(task, getDesignSprintTaskElapsedMs(task, taskIndex), false));
  return {
    taskIndex,
    limitMs,
    remainingMs,
    consumedMs: Math.max(0, limitMs - remainingMs),
  };
}

function getDesignSprintProgressRatio(task, taskIndex) {
  if (task.completed) return 1;
  if (!task.limitMs) return 0;
  if (isDesignSprintTaskOvertimeActive(task, taskIndex)) return 1;
  const span = getDesignSprintBarSpan(task, taskIndex);
  if (!span) return 0;
  return Math.min(1, span.consumedMs / span.limitMs);
}

function getDesignSprintSegmentLabelText(task, taskIndex) {
  if (task.completed) {
    return task.text.toUpperCase();
  }
  if (task.skipped) {
    return `${task.text.toUpperCase()} (skipped)`;
  }
  if (taskIndex === state.focusTaskIndex && isPomodoroBreakActive()) {
    return `${getPomodoroBreakTitle().toUpperCase()} (${formatTime(getPomodoroBreakRemainingMs())})`;
  }
  const elapsedMs = getDesignSprintTaskElapsedMs(task, taskIndex);
  if (task.limitMs && (taskIndex === state.focusTaskIndex || elapsedMs > 0)) {
    const overtimeActive = isDesignSprintTaskOvertimeActive(task, taskIndex);
    const displayMs = taskIndex === state.focusTaskIndex && !task.completed
      ? getTaskDisplayMs(task)
      : getTaskDisplayMsForElapsed(task, elapsedMs, overtimeActive);
    return `${task.text.toUpperCase()} (${formatTime(displayMs)})`;
  }
  return `${task.text.toUpperCase()} (${formatTime(task.limitMs || 0)})`;
}

function getDesignSprintSegmentLabelHtml(task, taskIndex) {
  const segmentState = getDesignSprintSegmentState(task, taskIndex);
  if (segmentState === 'completed') {
    return `<span class="design-sprint-segment-check">${DESIGN_SPRINT_SEGMENT_CHECK_SVG}</span><span class="design-sprint-segment-label-text">${escapeHtml(task.text.toUpperCase())}</span>`;
  }
  const label = getDesignSprintSegmentLabelText(task, taskIndex);
  return `<span class="design-sprint-segment-label-text">${escapeHtml(label)}</span>`;
}

function syncDesignSprintSegmentLabelElement(segment, task, taskIndex) {
  const html = getDesignSprintSegmentLabelHtml(task, taskIndex);
  const segmentState = getDesignSprintSegmentState(task, taskIndex);
  const title = segmentState === 'completed' ? task.text : getDesignSprintSegmentLabelText(task, taskIndex);
  segment.querySelectorAll('.design-sprint-segment-label').forEach((labelEl) => {
    labelEl.innerHTML = html;
    labelEl.title = title;
  });
}

function shouldShowDesignSprintSegmentProgress(task, taskIndex, segmentState) {
  if (task.completed) return false;
  if (segmentState === 'current') return true;
  return getDesignSprintProgressRatio(task, taskIndex) > 0;
}

function syncDesignSprintSegmentProgressElement(segment, task, taskIndex, segmentState) {
  const track = segment.querySelector('.design-sprint-segment-track');
  if (!track) return;

  const showProgress = shouldShowDesignSprintSegmentProgress(task, taskIndex, segmentState);
  let progressEl = segment.querySelector('.design-sprint-segment-progress');

  if (!showProgress) {
    progressEl?.remove();
    return;
  }

  if (!progressEl) {
    progressEl = document.createElement('div');
    progressEl.className = 'design-sprint-segment-progress';
    if (state.designSprintLabelsInline) {
      const fill = document.createElement('div');
      fill.className = 'design-sprint-segment-label design-sprint-segment-label--fill';
      progressEl.appendChild(fill);
    }
    track.appendChild(progressEl);
  } else if (state.designSprintLabelsInline && !progressEl.querySelector('.design-sprint-segment-label--fill')) {
    const fill = document.createElement('div');
    fill.className = 'design-sprint-segment-label design-sprint-segment-label--fill';
    progressEl.appendChild(fill);
  }

  const progressPct = (getDesignSprintProgressRatio(task, taskIndex) * 100).toFixed(2);
  progressEl.style.setProperty('--design-sprint-progress', `${progressPct}%`);
  progressEl.style.width = '';
}

function getDesignSprintPomodoroSpan(task, taskIndex) {
  const limitMs = task?.limitMs || 0;
  if (!limitMs || task.completed || isDesignSprintTaskOvertimeActive(task, taskIndex)) return null;
  const elapsedMs = Math.max(0, getDesignSprintTaskElapsedMs(task, taskIndex));
  const remainingMs = Math.max(0, limitMs - elapsedMs);
  if (remainingMs <= 0) return null;
  return {
    taskIndex,
    limitMs,
    remainingMs,
    consumedMs: Math.min(limitMs, elapsedMs),
  };
}

function getDesignSprintPomodoroMarkPlacements() {
  if (!isPomodoroEnabled() || isPomodoroBreakActive()) return [];
  const workMs = getPomodoroWorkLimitMs();
  let untilBreakMs = workMs - state.pomodoroWorkMs;
  if (!Number.isFinite(workMs) || workMs < 1000) return [];
  if (!Number.isFinite(untilBreakMs) || untilBreakMs <= 0) untilBreakMs = workMs;

  const spans = [];
  let started = false;
  getDesignSprintTasks().forEach((task) => {
    const taskIndex = state.sessionTasks.indexOf(task);
    if (taskIndex === state.focusTaskIndex) started = true;
    if (!started) return;
    const span = getDesignSprintPomodoroSpan(task, taskIndex);
    if (!span) return;
    spans.push(span);
  });

  const total = spans.reduce((sum, span) => sum + span.remainingMs, 0);
  const placements = [];
  for (let offset = untilBreakMs; offset <= total; offset += workMs) {
    let remaining = offset;
    for (const span of spans) {
      if (remaining > span.remainingMs) {
        remaining -= span.remainingMs;
        continue;
      }
      placements.push({
        taskIndex: span.taskIndex,
        ratio: Math.min(1, Math.max(0, (span.consumedMs + remaining) / span.limitMs)),
      });
      break;
    }
  }
  return placements;
}

function syncDesignSprintPomodoroMark() {
  if (!designSprintTrack) return;
  const placements = getDesignSprintPomodoroMarkPlacements();
  const existing = [...designSprintTrack.querySelectorAll('.design-sprint-pomodoro-mark')];
  if (!placements.length) {
    existing.forEach((mark) => mark.remove());
    return;
  }

  const vertical = isDesignSprintVerticalEdge(getDesignSprintLayoutEdge());
  placements.forEach((placement, index) => {
    const track = designSprintTrack.querySelector(
      `[data-task-index="${placement.taskIndex}"] .design-sprint-segment-track`
    );
    if (!track) return;
    let mark = existing[index];
    if (!mark) {
      mark = document.createElement('div');
      mark.className = 'design-sprint-pomodoro-mark';
      mark.setAttribute('aria-hidden', 'true');
    }
    if (mark.parentElement !== track) track.appendChild(mark);
    const pct = `${(placement.ratio * 100).toFixed(2)}%`;
    mark.style.left = vertical ? '' : pct;
    mark.style.top = vertical ? pct : '';
  });
  existing.slice(placements.length).forEach((mark) => mark.remove());
}

function isDesignSprintSegmentInteractive(task, segmentState) {
  if (task.completed) return false;
  return segmentState === 'current' || segmentState === 'skipped' || segmentState === 'upcoming';
}

function renderDesignSprintBar() {
  if (!designSprintTrack || !isDesignSprintFocus()) return;

  const tasks = getDesignSprintTasks();
  const totalLimitMs = getDesignSprintTotalLimitMs(tasks);
  if (!totalLimitMs) {
    designSprintTrack.innerHTML = '<p class="design-sprint-empty">Add a time limit to each queued task to see the sprint timeline.</p>';
    return;
  }

  designSprintTrack.innerHTML = tasks.map((task) => {
    const taskIndex = state.sessionTasks.indexOf(task);
    const segmentState = getDesignSprintSegmentState(task, taskIndex);
    const progressPct = (getDesignSprintProgressRatio(task, taskIndex) * 100).toFixed(2);
    const label = getDesignSprintSegmentLabelText(task, taskIndex);
    const labelHtml = getDesignSprintSegmentLabelHtml(task, taskIndex);
    const interactive = isDesignSprintSegmentInteractive(task, segmentState);
    const showProgress = shouldShowDesignSprintSegmentProgress(task, taskIndex, segmentState);
    const progress = showProgress
      ? `<div class="design-sprint-segment-progress" style="--design-sprint-progress: ${progressPct}%;">${state.designSprintLabelsInline ? `<div class="design-sprint-segment-label design-sprint-segment-label--fill" title="${escapeHtml(label)}">${labelHtml}</div>` : ''}</div>`
      : '';
    const body = state.designSprintLabelsInline
      ? `<div class="design-sprint-segment-track"><div class="design-sprint-segment-label design-sprint-segment-label--base" title="${escapeHtml(label)}">${labelHtml}</div>${progress}</div>`
      : `<div class="design-sprint-segment-label" title="${escapeHtml(label)}">${labelHtml}</div><div class="design-sprint-segment-track">${progress}</div>`;
    return `
      <div
        class="${designSprintSegmentClass(task, segmentState)}"
        style="flex: ${task.limitMs} 1 0; min-width: 0;${sprintTaskColorStyle(task)}"
        data-task-index="${taskIndex}"
        role="${interactive ? 'button' : 'presentation'}"
        tabindex="${interactive ? '0' : '-1'}"
        aria-label="${segmentState === 'current' ? `Current task: ${escapeHtml(task.text)}` : escapeHtml(label)}"
      >
        ${body}
      </div>
    `;
  }).join('');

  syncDesignSprintPomodoroMark();

  if (designSprintMenuCentered) return;
  if (designSprintActionsMenuOpen && designSprintMenuAnchorSegment) {
    const currentSegment = designSprintTrack.querySelector('.design-sprint-segment--current');
    if (currentSegment) {
      designSprintMenuAnchorSegment = currentSegment;
      currentSegment.classList.add('design-sprint-segment--menu-open');
      requestAnimationFrame(() => {
        if (designSprintActionsMenuOpen && !designSprintMenuCentered && designSprintMenuAnchorSegment) {
          positionDesignSprintTaskMenu(designSprintMenuAnchorSegment);
        }
      });
    } else {
      closeDesignSprintActionsModal();
    }
  }
}

function updateDesignSprintBarProgress() {
  if (!designSprintTrack || !isDesignSprintFocus()) return;

  const tasks = getDesignSprintTasks();
  tasks.forEach((task) => {
    const taskIndex = state.sessionTasks.indexOf(task);
    const segment = designSprintTrack.querySelector(`[data-task-index="${taskIndex}"]`);
    if (!segment) {
      renderDesignSprintBar();
      return;
    }
    const segmentState = getDesignSprintSegmentState(task, taskIndex);
    segment.className = designSprintSegmentClass(task, segmentState);
    applySprintTaskColor(segment, task);
    syncDesignSprintSegmentProgressElement(segment, task, taskIndex, segmentState);
    syncDesignSprintSegmentLabelElement(segment, task, taskIndex);
    segment.setAttribute('role', isDesignSprintSegmentInteractive(task, segmentState) ? 'button' : 'presentation');
    segment.tabIndex = isDesignSprintSegmentInteractive(task, segmentState) ? 0 : -1;
  });

  syncDesignSprintPomodoroMark();

  if (designSprintActionsMenuOpen) {
    syncDesignSprintTaskMenuContent();
  }
  if (isDesignSprintWrapUpToastVisible()) {
    positionDesignSprintWrapUpToast();
  }
}

function syncDesignSprintTaskMenuContent() {
  const current = getCurrentTask();
  if (!current) return false;
  if (designSprintPauseBtn) {
    const label = state.isRunning ? 'Pause' : 'Resume';
    designSprintPauseBtn.classList.toggle('is-paused', !state.isRunning);
    designSprintPauseBtn.setAttribute('aria-label', label);
    designSprintPauseBtn.title = `${label} (${shortcutLabel('sprintPause')})`;
    const pauseLabel = designSprintPauseBtn.querySelector('.design-sprint-task-menu-label');
    if (pauseLabel) pauseLabel.textContent = label;
  }
  if (designSprintCompleteBtn) {
    designSprintCompleteBtn.title = `Complete (${shortcutLabel('sprintComplete')})`;
    designSprintCompleteBtn.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintComplete')));
  }
  if (designSprintFullscreenBtn) {
    const label = isDesignSprintFullscreen() ? 'Exit' : 'Full';
    const labelEl = designSprintFullscreenBtn.querySelector('.design-sprint-task-menu-label');
    if (labelEl) labelEl.textContent = label;
    designSprintFullscreenBtn.setAttribute('aria-label', isDesignSprintFullscreen() ? 'Exit fullscreen' : 'Fullscreen');
    designSprintFullscreenBtn.title = `${isDesignSprintFullscreen() ? 'Exit fullscreen' : 'Fullscreen'} (${shortcutLabel('sprintFullscreen')})`;
  }
  if (designSprintColorsBtn) {
    const show = isLabsFeatureEnabled('scheduler');
    const on = show && !!state.designSprintShowColors;
    designSprintColorsBtn.classList.toggle('hidden', !show);
    designSprintColorsBtn.classList.toggle('is-on', on);
    designSprintColorsBtn.setAttribute('aria-checked', on ? 'true' : 'false');
  }
  if (designSprintSkipBtn) {
    const onBreak = isPomodoroBreakActive();
    const skipLabel = designSprintSkipBtn.querySelector('.design-sprint-task-menu-label');
    if (skipLabel) skipLabel.textContent = onBreak ? 'End' : 'Skip';
    designSprintSkipBtn.setAttribute('aria-label', onBreak ? 'End break' : 'Skip');
    designSprintSkipBtn.title = onBreak ? 'End break' : 'Skip';
    designSprintSkipBtn.disabled = onBreak ? false : getIncompleteCount() <= 1;
  }
  if (designSprintCompleteBtn) designSprintCompleteBtn.disabled = isPomodoroBreakActive();
  if (designSprintExtendBtn) designSprintExtendBtn.disabled = isPomodoroBreakActive();
  if (designSprintSchedulerBtn) {
    const sessionId = sprintSchedulerSessionId();
    const show = isLabsFeatureEnabled('scheduler') && !!sessionId;
    designSprintSchedulerBtn.classList.toggle('hidden', !show);
    designSprintSchedulerBtn.disabled = !show;
  }
  return true;
}

function sprintSchedulerSessionId() {
  const current = getCurrentTask();
  if (current?.sourceSessionId) return current.sourceSessionId;
  const queued = state.sessionTasks.find((task) => task.sourceSessionId && !task.completed && !task.freeTime);
  return queued?.sourceSessionId || null;
}

function syncTimerSchedulerButton() {
  if (!timerSchedulerBtn) return;
  const sessionId = sprintSchedulerSessionId();
  const show = state.mode === 'focus'
    && !isDesignSprintFocus()
    && isLabsFeatureEnabled('scheduler')
    && !!sessionId;
  timerSchedulerBtn.classList.toggle('hidden', !show);
  timerSchedulerBtn.disabled = !show;
}

function openSchedulerFromFocus() {
  const sessionId = sprintSchedulerSessionId();
  if (!isLabsFeatureEnabled('scheduler') || !sessionId || state.mode !== 'focus') return;
  if (isDesignSprintFocus()) closeDesignSprintActionsModal();
  else {
    setTimerActionsOpen(false);
    closeSessionDrawer({ immediate: true });
  }
  sprintSchedulerOpen = true;
  document.body.classList.add('design-sprint-scheduler-open');
  openGanttChart('queue', sessionId);
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  syncDesignSprintPauseBorder();
}

function openSchedulerFromSprint() {
  openSchedulerFromFocus();
}

function returnToSprintFromScheduler() {
  sprintSchedulerOpen = false;
  document.body.classList.remove('design-sprint-scheduler-open');
  if (isDesignSprintFocus()) {
    alignSprintToScheduleClock({ sync: true });
    renderDesignSprintBar();
  } else {
    renderFocusView();
  }
  updateTimerDisplay();
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  syncDesignSprintPauseBorder();
}

function measureDesignSprintTaskMenuExtent() {
  if (!designSprintTaskMenu) return DESIGN_SPRINT_TASK_MENU_MIN_EXTRA;

  const menu = designSprintTaskMenu;
  const wasHidden = menu.classList.contains('hidden');
  menu.classList.remove('hidden');
  menu.style.visibility = 'hidden';
  menu.style.pointerEvents = 'none';
  const inward = measureDesignSprintInwardSize(menu);
  const panelExtra = designSprintEdgePanel
    && !designSprintEdgePanel.classList.contains('hidden')
    && !isDesignSprintFullscreen()
    ? measureDesignSprintInwardSize(designSprintEdgePanel) + 8
    : 0;
  menu.style.visibility = '';
  menu.style.pointerEvents = '';
  if (wasHidden) menu.classList.add('hidden');

  return Math.max(
    DESIGN_SPRINT_TASK_MENU_MIN_EXTRA,
    inward + panelExtra + DESIGN_SPRINT_TASK_MENU_GAP + 8,
  );
}

function hideDesignSprintEdgePanel() {
  designSprintEdgePanelOpen = false;
  designSprintEdgePanel?.classList.add('hidden');
  designSprintEdgeBtn?.setAttribute('aria-expanded', 'false');
}

function setDesignSprintEdgePanelOpen(open) {
  const next = !!open && !isDesignSprintFullscreen();
  if (next === designSprintEdgePanelOpen) return;
  designSprintEdgePanelOpen = next;
  designSprintEdgePanel?.classList.toggle('hidden', !next);
  designSprintEdgeBtn?.setAttribute('aria-expanded', next ? 'true' : 'false');
  if (!designSprintActionsMenuOpen || designSprintMenuCentered || isDesignSprintFullscreen()) return;
  designSprintActionsMenuExtraHeight = measureDesignSprintTaskMenuExtent();
  void applyFocusWindowSize();
}

function clearDesignSprintTaskMenuOffset() {
  if (!designSprintTaskMenu) return;
  designSprintTaskMenu.style.left = '';
  designSprintTaskMenu.style.right = '';
  designSprintTaskMenu.style.top = '';
  designSprintTaskMenu.style.bottom = '';
  designSprintTaskMenu.style.removeProperty('--design-sprint-menu-arrow-x');
  designSprintTaskMenu.style.removeProperty('--design-sprint-menu-arrow-y');
}

function positionDesignSprintTaskMenu(segment) {
  if (designSprintMenuCentered) return;
  if (!designSprintTaskMenu || !designSprintBar || !segment) return;

  const barRect = designSprintBar.getBoundingClientRect();
  const segRect = segment.getBoundingClientRect();
  const menuWidth = designSprintTaskMenu.offsetWidth;
  const menuHeight = designSprintTaskMenu.offsetHeight;
  const edge = getDesignSprintLayoutEdge();
  clearDesignSprintTaskMenuOffset();

  if (edge === 'left' || edge === 'right') {
    const segCenterY = segRect.top + segRect.height / 2;
    let top = segCenterY - menuHeight / 2;
    const minTop = barRect.top + 8;
    const maxTop = barRect.bottom - menuHeight - 8;
    top = Math.max(minTop, Math.min(top, Math.max(minTop, maxTop)));
    designSprintTaskMenu.style.top = `${top - barRect.top}px`;
    if (edge === 'left') {
      designSprintTaskMenu.style.left = `${segRect.right - barRect.left + DESIGN_SPRINT_TASK_MENU_GAP}px`;
    } else {
      designSprintTaskMenu.style.right = `${barRect.right - segRect.left + DESIGN_SPRINT_TASK_MENU_GAP}px`;
    }
    designSprintTaskMenu.style.setProperty(
      '--design-sprint-menu-arrow-y',
      `${segCenterY - top}px`,
    );
    return;
  }

  const segCenterX = segRect.left + segRect.width / 2;
  let left = segCenterX - menuWidth / 2;
  const minLeft = barRect.left + 8;
  const maxLeft = barRect.right - menuWidth - 8;
  left = Math.max(minLeft, Math.min(left, Math.max(minLeft, maxLeft)));
  designSprintTaskMenu.style.left = `${left - barRect.left}px`;
  if (edge === 'top') {
    designSprintTaskMenu.style.top = `${segRect.bottom - barRect.top + DESIGN_SPRINT_TASK_MENU_GAP}px`;
  } else {
    designSprintTaskMenu.style.bottom = `${barRect.bottom - segRect.top + DESIGN_SPRINT_TASK_MENU_GAP}px`;
  }
  designSprintTaskMenu.style.setProperty(
    '--design-sprint-menu-arrow-x',
    `${segCenterX - left}px`,
  );
}

function setDesignSprintTaskMenuSegmentHighlight(active) {
  designSprintTrack?.querySelectorAll('.design-sprint-segment--menu-open').forEach((el) => {
    el.classList.remove('design-sprint-segment--menu-open');
  });
  if (active && designSprintMenuAnchorSegment) {
    designSprintMenuAnchorSegment.classList.add('design-sprint-segment--menu-open');
  }
}

function openDesignSprintActionsModal(anchorSegment, { centered = false } = {}) {
  if (!designSprintTaskMenu || !isDesignSprintFocus()) return;
  const segment = anchorSegment
    || designSprintTrack?.querySelector('.design-sprint-segment--current');
  if (!centered && !segment) return;
  if (!syncDesignSprintTaskMenuContent()) return;

  designSprintMenuAnchorSegment = segment || null;
  designSprintMenuCentered = centered;
  designSprintActionsMenuOpen = true;
  designSprintActionsMenuExtraHeight = centered ? 0 : measureDesignSprintTaskMenuExtent();
  document.body.classList.add('design-sprint-menu-open');
  document.body.classList.toggle('design-sprint-menu-centered', centered);
  designSprintTaskMenu.classList.remove('hidden');
  if (centered) {
    clearDesignSprintTaskMenuOffset();
    designSprintTaskMenu.classList.add('design-sprint-task-menu--centered', 'design-sprint-task-menu--anchored');
  } else {
    designSprintTaskMenu.classList.remove('design-sprint-task-menu--anchored', 'design-sprint-task-menu--centered');
  }
  setDesignSprintTaskMenuSegmentHighlight(!centered);
  syncDesignSprintInteraction();

  const anchorMenu = () => {
    if (!designSprintActionsMenuOpen) return;
    if (designSprintMenuCentered) {
      clearDesignSprintTaskMenuOffset();
      designSprintTaskMenu.classList.add('design-sprint-task-menu--centered', 'design-sprint-task-menu--anchored');
    } else if (designSprintMenuAnchorSegment) {
      positionDesignSprintTaskMenu(designSprintMenuAnchorSegment);
      designSprintTaskMenu.classList.add('design-sprint-task-menu--anchored');
    }
    designSprintPauseBtn?.focus({ preventScroll: true });
  };

  void applyFocusWindowSize().then(anchorMenu);
}

function closeDesignSprintActionsModal({ syncInteraction = true } = {}) {
  if (!designSprintTaskMenu) return;
  const wasOpen = designSprintActionsMenuOpen
    || !designSprintTaskMenu.classList.contains('hidden');
  designSprintActionsMenuOpen = false;
  designSprintMenuCentered = false;
  designSprintActionsMenuExtraHeight = 0;
  designSprintMenuAnchorSegment = null;
  hideDesignSprintEdgePanel();
  document.body.classList.remove('design-sprint-menu-open', 'design-sprint-menu-centered');
  designSprintTaskMenu.classList.add('hidden');
  designSprintTaskMenu.classList.remove('design-sprint-task-menu--anchored', 'design-sprint-task-menu--centered');
  clearDesignSprintTaskMenuOffset();
  setDesignSprintTaskMenuSegmentHighlight(false);
  if (syncInteraction) syncDesignSprintInteraction();
  if (wasOpen && isDesignSprintFocus()) {
    void applyFocusWindowSize();
  }
}

function isDesignSprintTimeModalOpen() {
  return designSprintTimeModal && !designSprintTimeModal.classList.contains('hidden');
}

function isDesignSprintShortcutModalOpen() {
  return designSprintShortcutModal && !designSprintShortcutModal.classList.contains('hidden');
}

function openDesignSprintShortcutModal() {
  if (!designSprintShortcutModal || !isDesignSprintFocus()) return;
  if (state.designSprintShortcutHintDismissed) return;
  if (designSprintShortcutDismissInput) designSprintShortcutDismissInput.checked = false;
  designSprintShortcutModal.classList.remove('hidden');
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  requestAnimationFrame(() => designSprintShortcutOkBtn?.focus());
}

function closeDesignSprintShortcutModal() {
  if (!isDesignSprintShortcutModalOpen()) return;
  const dismissHint = !!designSprintShortcutDismissInput?.checked;
  designSprintShortcutModal.classList.add('hidden');
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  if (!dismissHint || state.designSprintShortcutHintDismissed) return;
  state.designSprintShortcutHintDismissed = true;
  if (!isInitializing) persist({ skipUndoCheckpoint: true, progressOnly: false });
}

function showDesignSprintTimeModalStep(step) {
  if (!designSprintWrapUpStep || !designSprintExtendStep || !designSprintTimeModal) return;
  const wrapUp = step === 'wrapUp';
  designSprintWrapUpStep.classList.toggle('hidden', !wrapUp);
  designSprintExtendStep.classList.toggle('hidden', wrapUp);
  designSprintTimeModal.setAttribute(
    'aria-labelledby',
    wrapUp ? 'design-sprint-time-modal-title' : 'design-sprint-extend-step-title',
  );
}

function pauseTimerForDesignSprintTimeModal() {
  designSprintPauseForTimeModal = state.isRunning;
  if (state.isRunning) stopTimer();
}

function closeDesignSprintTimeModal({ resumeTimer = false } = {}) {
  if (!designSprintTimeModal) return;
  const wasOpen = !designSprintTimeModal.classList.contains('hidden');
  designSprintTimeModal.classList.add('hidden');
  designSprintTimeModalFromWrapUp = false;
  showDesignSprintTimeModalStep('wrapUp');
  if (wasOpen) {
    syncDesignSprintTimeModalPresentation(false);
  }
  if (resumeTimer && designSprintPauseForTimeModal) {
    startTimer();
  }
  designSprintPauseForTimeModal = false;
}

function isDesignSprintWrapUpToastVisible() {
  return !!(designSprintWrapUpToast && !designSprintWrapUpToast.classList.contains('hidden'));
}

function hideDesignSprintWrapUpToast({ blurIfFocused = false } = {}) {
  if (!isDesignSprintWrapUpToastVisible()) return;
  designSprintWrapUpToast.classList.remove('is-shown');
  designSprintWrapUpToast.classList.add('hidden');
  designSprintWrapUpToast.setAttribute('aria-hidden', 'true');
  if (!isDesignSprintFullscreen()) scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction({ blurIfFocused });
}

function positionDesignSprintWrapUpToast() {
  if (!isDesignSprintWrapUpToastVisible() || !designSprintBar) return;
  const toast = designSprintWrapUpToast;
  const segment = designSprintTrack?.querySelector('.design-sprint-segment--current');
  const edge = getDesignSprintLayoutEdge();
  toast.style.right = 'auto';
  toast.style.bottom = 'auto';
  if (!segment) {
    if (edge === 'left') {
      toast.style.left = '8px';
      toast.style.top = '50%';
    } else if (edge === 'right') {
      toast.style.left = 'auto';
      toast.style.right = '8px';
      toast.style.top = '50%';
    } else if (edge === 'top') {
      toast.style.left = '50%';
      toast.style.top = 'auto';
      toast.style.bottom = '8px';
    } else {
      toast.style.left = '50%';
      toast.style.top = '8px';
    }
    return;
  }
  const barRect = designSprintBar.getBoundingClientRect();
  const segRect = segment.getBoundingClientRect();
  if (edge === 'left' || edge === 'right') {
    const toastHeight = toast.offsetHeight;
    const center = segRect.top + segRect.height / 2 - barRect.top;
    const minTop = toastHeight / 2 + 8;
    const maxTop = Math.max(minTop, barRect.height - toastHeight / 2 - 8);
    toast.style.top = `${Math.max(minTop, Math.min(center, maxTop))}px`;
    toast.style.left = edge === 'left' ? `${segRect.right - barRect.left + 8}px` : 'auto';
    toast.style.right = edge === 'right' ? `${barRect.right - segRect.left + 8}px` : 'auto';
    return;
  }
  const toastWidth = toast.offsetWidth;
  const toastHeight = toast.offsetHeight;
  const center = segRect.left + segRect.width / 2 - barRect.left;
  const minLeft = toastWidth / 2 + 8;
  const maxLeft = Math.max(minLeft, barRect.width - toastWidth / 2 - 8);
  toast.style.left = `${Math.max(minLeft, Math.min(center, maxLeft))}px`;
  if (edge === 'top') {
    toast.style.top = `${segRect.bottom - barRect.top + 8}px`;
  } else {
    toast.style.top = `${segRect.top - barRect.top - toastHeight - 8}px`;
  }
}

function revealDesignSprintWrapUpToast() {
  positionDesignSprintWrapUpToast();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!isDesignSprintWrapUpToastVisible()) return;
      designSprintWrapUpToast.classList.add('is-shown');
      designSprintWrapUpToast.setAttribute('aria-hidden', 'false');
      void refreshDesignSprintToastCaptureFromCursor();
    });
  });
}

function showDesignSprintWrapUpToast() {
  if (!designSprintWrapUpToast) return;
  const wasHidden = designSprintWrapUpToast.classList.contains('hidden');
  if (!wasHidden) return;
  playDesignSprintWrapUpSound();
  designSprintWrapUpToast.classList.remove('is-shown');
  designSprintWrapUpToast.classList.remove('hidden');
  designSprintWrapUpToast.setAttribute('aria-hidden', 'true');
  syncDesignSprintInteraction();
  if (!isDesignSprintFullscreen()) {
    void applyFocusWindowSize().then(() => revealDesignSprintWrapUpToast());
    return;
  }
  revealDesignSprintWrapUpToast();
}

function dismissDesignSprintWrapUpToast() {
  designSprintWrapUpSuppressedForTaskIndex = state.focusTaskIndex;
  hideDesignSprintWrapUpToast({ blurIfFocused: true });
}

function openDesignSprintWrapUpFromToast() {
  designSprintWrapUpPromptTaskIndex = state.focusTaskIndex;
  hideDesignSprintWrapUpToast();
  openDesignSprintWrapUpModal();
}

let designSprintToastPointerListening = false;
let designSprintToastCaptureActive = false;

function isPointOverDesignSprintToast(x, y) {
  if (!designSprintWrapUpToast?.classList.contains('is-shown')) return false;
  const rect = designSprintWrapUpToast.getBoundingClientRect();
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function setDesignSprintToastPointerCapture(capturing) {
  if (!window.slashIt?.setDesignSprintToastCapture) return;
  if (capturing === designSprintToastCaptureActive) return;
  designSprintToastCaptureActive = capturing;
  window.slashIt.setDesignSprintToastCapture(capturing);
}

function handleDesignSprintToastPointerMove(event) {
  setDesignSprintToastPointerCapture(isPointOverDesignSprintToast(event.clientX, event.clientY));
}

function handleDesignSprintToastPointerLeave() {
  setDesignSprintToastPointerCapture(false);
}

function syncDesignSprintToastPointerListener() {
  const listen = shouldDesignSprintPassClicks() && isDesignSprintWrapUpToastVisible();
  if (listen === designSprintToastPointerListening) return;
  designSprintToastPointerListening = listen;
  if (listen) {
    window.addEventListener('mousemove', handleDesignSprintToastPointerMove, true);
    window.addEventListener('mouseleave', handleDesignSprintToastPointerLeave, true);
    return;
  }
  window.removeEventListener('mousemove', handleDesignSprintToastPointerMove, true);
  window.removeEventListener('mouseleave', handleDesignSprintToastPointerLeave, true);
  setDesignSprintToastPointerCapture(false);
}

async function refreshDesignSprintToastCaptureFromCursor() {
  await designSprintInteractionPromise;
  if (!designSprintToastPointerListening || !window.slashIt?.getCursorInWindow) return;
  const point = await window.slashIt.getCursorInWindow();
  if (!point || !designSprintToastPointerListening) return;
  setDesignSprintToastPointerCapture(isPointOverDesignSprintToast(point.x, point.y));
}

function openDesignSprintWrapUpModal() {
  if (!designSprintTimeModal || !isDesignSprintFocus()) return;
  const current = getCurrentTask();
  if (!current) return;
  closeDesignSprintActionsModal({ syncInteraction: false });
  pauseTimerForDesignSprintTimeModal();
  designSprintTimeModalFromWrapUp = true;
  if (designSprintWrapUpTaskNameEl) {
    designSprintWrapUpTaskNameEl.textContent = current.text.toUpperCase();
  }
  showDesignSprintTimeModalStep('wrapUp');
  designSprintTimeModal.classList.remove('hidden');
  syncDesignSprintTimeModalPresentation(true);
  requestAnimationFrame(() => designSprintWrapUpContinueBtn?.focus());
}

function openDesignSprintExtendModal({ source = 'menu' } = {}) {
  if (!designSprintTimeModal || !isDesignSprintFocus()) return;
  if (source === 'menu') {
    closeDesignSprintActionsModal({ syncInteraction: false });
    designSprintTimeModalFromWrapUp = false;
    pauseTimerForDesignSprintTimeModal();
  } else {
    designSprintTimeModalFromWrapUp = true;
  }
  if (designSprintExtendInput) {
    designSprintExtendInput.value = '5m';
  }
  if (designSprintExtendStepMessage) {
    designSprintExtendStepMessage.textContent = source === 'menu'
      ? 'Grab extra time whenever you want — a few minutes now beats a panic later.'
      : 'Add a buffer so you can finish strong — no shame in the extension.';
  }
  showDesignSprintTimeModalStep('extend');
  const wasOpen = isDesignSprintTimeModalOpen();
  designSprintTimeModal.classList.remove('hidden');
  if (!wasOpen) {
    syncDesignSprintTimeModalPresentation(true);
  }
  requestAnimationFrame(() => {
    designSprintExtendInput?.focus();
    designSprintExtendInput?.select();
  });
}

function continueDesignSprintWrapUpModal() {
  designSprintWrapUpSuppressedForTaskIndex = state.focusTaskIndex;
  designSprintWrapUpPromptTaskIndex = state.focusTaskIndex;
  closeDesignSprintTimeModal({ resumeTimer: true });
}

function cancelDesignSprintExtendModal() {
  if (designSprintTimeModalFromWrapUp) {
    showDesignSprintTimeModalStep('wrapUp');
    designSprintTimeModalFromWrapUp = true;
    requestAnimationFrame(() => designSprintWrapUpContinueBtn?.focus());
    return;
  }
  closeDesignSprintTimeModal({ resumeTimer: true });
}

function resetDesignSprintWrapUpTaskFlags() {
  designSprintWrapUpPromptTaskIndex = null;
  designSprintWrapUpSuppressedForTaskIndex = null;
  hideDesignSprintWrapUpToast();
}

function isDesignSprintTaskMenuOpen() {
  return !!(designSprintActionsMenuOpen
    || (designSprintTaskMenu && !designSprintTaskMenu.classList.contains('hidden')));
}

function shouldDesignSprintPassClicks() {
  return isDesignSprintFocus()
    && !isDesignSprintFullscreen()
    && !isDesignSprintTaskMenuOpen()
    && !isDesignSprintTimeModalOpen()
    && !isDesignSprintShortcutModalOpen()
    && !isEarlyFinishModalOpen()
    && !sprintSchedulerOpen;
}

let designSprintShortcutFailureAlerted = false;
let designSprintInteractionPromise = Promise.resolve();

function syncDesignSprintInteraction({ blurIfFocused = false } = {}) {
  if (!window.slashIt?.setDesignSprintInteraction) return;
  const shortcut = state.mode === 'focus';
  const clickThrough = shouldDesignSprintPassClicks();
  const forwardMouse = clickThrough && isDesignSprintWrapUpToastVisible();
  syncDesignSprintToastPointerListener();
  designSprintInteractionPromise = window.slashIt.setDesignSprintInteraction({
    clickThrough,
    shortcut,
    forwardMouse,
    blurIfFocused,
  }).then((registered) => {
    if (shortcut && registered === false && !designSprintShortcutFailureAlerted) {
      designSprintShortcutFailureAlerted = true;
      showAppAlert(
        'A timer shortcut is already in use, so the keyboard controls could not all be registered.',
        { title: 'Timer' },
      );
    }
  }).catch((err) => {
    console.error('Failed to update Design Sprint interaction:', err);
  });
}

function restoreHiddenTimerBarForShortcut() {
  if (state.mode !== 'focus' || state.timerBarSize !== 'hidden') return false;
  restoreTimerBarFromHide();
  return true;
}

function handleDesignSprintSchedulerShortcut() {
  if (state.mode !== 'focus') return;
  if (restoreHiddenTimerBarForShortcut()) return;
  if (isDesignSprintShortcutModalOpen()) {
    closeDesignSprintShortcutModal();
    return;
  }
  if (sprintSchedulerOpen) {
    closeGanttChart();
    return;
  }
  if (isDesignSprintTimeModalOpen() || isEarlyFinishModalOpen()) return;
  openSchedulerFromFocus();
}

function goToDashboardFromSprint() {
  if (sprintSchedulerOpen) {
    schedulerPlacementUndo = [];
    setSchedulerWindowOpen(false);
    sprintSchedulerOpen = false;
    document.body.classList.remove('design-sprint-scheduler-open');
    endGanttDrag();
    hideGanttColorMenu();
    ganttTarget = null;
    finishGanttScreenHide();
  }
  closeDesignSprintTimeModal();
  closeEarlyFinishModal();
  backToEdit();
}

function handleDesignSprintDashboardShortcut() {
  if (state.mode !== 'focus') return;
  restoreHiddenTimerBarForShortcut();
  goToDashboardFromSprint();
}

function handleDesignSprintCompleteShortcut() {
  if (state.mode !== 'focus' || sprintSchedulerOpen) return;
  if (isDesignSprintShortcutModalOpen() || isEarlyFinishModalOpen()) return;
  restoreHiddenTimerBarForShortcut();
  closeDesignSprintActionsModal();
  completeCurrentTask();
}

function handleDesignSprintPauseShortcut() {
  if (state.mode !== 'focus') return;
  if (isDesignSprintShortcutModalOpen() || isDesignSprintTimeModalOpen() || isEarlyFinishModalOpen()) return;
  restoreHiddenTimerBarForShortcut();
  toggleTimer();
}

let lastDesignSprintTaskNavAt = 0;

function handleDesignSprintTaskShortcut(direction) {
  if (state.mode !== 'focus' || sprintSchedulerOpen) return;
  if (isDesignSprintShortcutModalOpen() || isDesignSprintTimeModalOpen() || isEarlyFinishModalOpen()) return;
  restoreHiddenTimerBarForShortcut();
  const now = Date.now();
  if (now - lastDesignSprintTaskNavAt < 50) return;
  lastDesignSprintTaskNavAt = now;
  const current = getFocusTaskIndex();
  if (current < 0) return;
  const step = direction < 0 ? -1 : 1;
  let next = -1;
  for (let index = current + step; index >= 0 && index < state.sessionTasks.length; index += step) {
    const task = state.sessionTasks[index];
    if (task && !task.completed) {
      next = index;
      break;
    }
  }
  if (next < 0) return;
  closeDesignSprintActionsModal();
  switchToTask(next);
}

function handleDesignSprintShortcut() {
  if (state.mode !== 'focus' || sprintSchedulerOpen) return;
  restoreHiddenTimerBarForShortcut();
  if (isDesignSprintFocus()) {
    if (isDesignSprintShortcutModalOpen()) {
      closeDesignSprintShortcutModal();
      return;
    }
    if (isDesignSprintTimeModalOpen() || isEarlyFinishModalOpen()) return;
    if (isDesignSprintTaskMenuOpen()) {
      closeDesignSprintActionsModal();
      return;
    }
    if (isDesignSprintWrapUpToastVisible()) {
      openDesignSprintWrapUpFromToast();
      return;
    }
    openDesignSprintActionsModal(null, { centered: true });
    return;
  }
  setTimerActionsOpen(!timerBar.classList.contains('timer-actions-open'));
}

function handleDesignSprintFullscreenShortcut() {
  if (state.mode !== 'focus') return;
  if (sprintSchedulerOpen) return;
  restoreHiddenTimerBarForShortcut();
  if (isDesignSprintFocus()) {
    toggleDesignSprintFullscreen();
    return;
  }
  toggleTimerFullscreen();
}

function dismissOpenDesignSprintWrapUpForFullscreen() {
  if (!isDesignSprintTimeModalOpen()) return;
  const onWrapUpStep = !designSprintExtendStep || designSprintExtendStep.classList.contains('hidden');
  if (!onWrapUpStep) return;
  closeDesignSprintTimeModal({ resumeTimer: true });
  if (designSprintWrapUpPromptTaskIndex === state.focusTaskIndex) {
    designSprintWrapUpPromptTaskIndex = null;
  }
}

function enterDesignSprintFullscreen() {
  if (!isDesignSprintFocus() || state.designSprintFullscreen) return;
  state.designSprintFullscreen = true;
  syncDesignSprintFullscreenClass();
  closeDesignSprintFullscreenOptions();
  dismissOpenDesignSprintWrapUpForFullscreen();
  const menuOpen = isDesignSprintTaskMenuOpen();
  closeDesignSprintActionsModal();
  if (!menuOpen) applyFocusWindowSizeImmediate();
  updateDesignSprintFullscreenClock();
  syncDesignSprintApproachGlow();
  syncDesignSprintPauseBorder();
  if (!isInitializing) persist();
  syncDesignSprintInteraction();
}

function exitDesignSprintFullscreen() {
  if (!state.designSprintFullscreen) return;
  state.designSprintFullscreen = false;
  syncDesignSprintFullscreenClass();
  closeDesignSprintFullscreenOptions();
  updateDesignSprintFullscreenClock();
  syncDesignSprintApproachGlow();
  syncDesignSprintPauseBorder();
  const menuOpen = isDesignSprintTaskMenuOpen();
  closeDesignSprintActionsModal();
  if (!menuOpen && state.mode === 'focus') applyFocusWindowSizeImmediate();
  if (!isInitializing) persist();
  syncDesignSprintInteraction();
}

function toggleDesignSprintFullscreen() {
  if (isDesignSprintFullscreen()) exitDesignSprintFullscreen();
  else enterDesignSprintFullscreen();
}

function setDesignSprintEdge(edge) {
  const next = normalizeDesignSprintEdge(edge);
  if (next === normalizeDesignSprintEdge(state.designSprintEdge)) return;
  state.designSprintEdge = next;
  syncDesignSprintEdgeClass();
  if (!isInitializing) persist();
  if (!isDesignSprintFocus() || isDesignSprintFullscreen()) return;
  if (designSprintActionsMenuOpen && !designSprintMenuCentered) {
    designSprintActionsMenuExtraHeight = measureDesignSprintTaskMenuExtent();
  }
  void applyFocusWindowSize().then(() => {
    if (isDesignSprintWrapUpToastVisible()) positionDesignSprintWrapUpToast();
  });
}

function setDesignSprintLabelsInline(inline) {
  const next = !!inline;
  if (next === !!state.designSprintLabelsInline) return;
  state.designSprintLabelsInline = next;
  syncDesignSprintLabelStyleClass();
  if (isDesignSprintFocus()) renderDesignSprintBar();
  if (!isInitializing) persist();
  if (!isDesignSprintFocus() || isDesignSprintFullscreen()) return;
  void applyFocusWindowSize().then(() => {
    if (isDesignSprintWrapUpToastVisible()) positionDesignSprintWrapUpToast();
  });
}

let designSprintApproachGlowKey = '';
let designSprintApproachGlowTaskIndex = null;

function getDesignSprintApproachGlowState() {
  if (!isDesignSprintFocus() || !state.isRunning || state.limitExpired || isPomodoroBreakActive()) return null;

  let chosen = null;
  const current = getCurrentTask();
  if (current?.limitMs && !isTaskOvertimeActive()) {
    const remaining = getTaskDisplayMs(current);
    if (remaining > 0 && remaining <= DESIGN_SPRINT_WRAP_UP_MS) {
      chosen = { remaining, tone: 'task' };
    }
  }

  if (isPomodoroEnabled() && getPomodoroWorkLimitMs() > 0) {
    const untilBreak = getPomodoroWorkLimitMs() - state.pomodoroWorkMs;
    if (untilBreak > 0 && untilBreak <= DESIGN_SPRINT_WRAP_UP_MS && (!chosen || untilBreak < chosen.remaining)) {
      chosen = { remaining: untilBreak, tone: 'break' };
    }
  }

  if (!chosen) return null;
  return {
    opacity: Math.min(1, Math.max(0, 1 - chosen.remaining / DESIGN_SPRINT_WRAP_UP_MS)),
    tone: chosen.tone,
    fullscreen: isDesignSprintFullscreen(),
  };
}

function applyDesignSprintApproachGlow(next) {
  const showInPage = !!(next && next.fullscreen && next.opacity > 0);
  if (designSprintApproachGlow) {
    designSprintApproachGlow.classList.toggle('is-on', showInPage);
    designSprintApproachGlow.classList.toggle('is-break', showInPage && next.tone === 'break');
    designSprintApproachGlow.hidden = !showInPage;
    designSprintApproachGlow.setAttribute('aria-hidden', showInPage ? 'false' : 'true');
    if (showInPage) {
      designSprintApproachGlow.style.setProperty('--approach-opacity', next.opacity.toFixed(3));
    }
  }
  if (!window.slashIt?.setSprintApproachGlow) return;
  if (!next || next.fullscreen || next.opacity <= 0) {
    window.slashIt.setSprintApproachGlow(null);
    return;
  }
  window.slashIt.setSprintApproachGlow({ opacity: next.opacity, tone: next.tone });
}

let designSprintPauseBorderOn = null;

function focusPauseBorderUsesOverlay() {
  if (isDesignSprintFocus()) return !isDesignSprintFullscreen();
  return !(state.mode === 'focus' && isTimerBarFullscreen());
}

function syncDesignSprintPauseBorder() {
  const paused = state.mode === 'focus'
    && !state.isRunning
    && !state.limitExpired
    && !isDesignSprintTimeModalOpen()
    && !isEarlyFinishModalOpen();
  document.body.classList.toggle('design-sprint-paused', paused);
  const overlay = paused && focusPauseBorderUsesOverlay();
  if (overlay === designSprintPauseBorderOn) return;
  designSprintPauseBorderOn = overlay;
  window.slashIt?.setSprintPauseBorder?.(overlay);
}

function syncDesignSprintApproachGlow() {
  syncDesignSprintPauseBorder();
  if (state.focusTaskIndex !== designSprintApproachGlowTaskIndex) {
    designSprintApproachGlowTaskIndex = state.focusTaskIndex;
    designSprintApproachGlowKey = '';
  }
  const next = getDesignSprintApproachGlowState();
  const key = next
    ? `${next.tone}:${next.opacity.toFixed(3)}:${next.fullscreen ? 'full' : 'dock'}`
    : 'off';
  if (key === designSprintApproachGlowKey) return;
  designSprintApproachGlowKey = key;
  applyDesignSprintApproachGlow(next);
}

function checkDesignSprintTimerMilestones() {
  syncDesignSprintApproachGlow();
  if (isPomodoroBreakActive()) return;
  if (!isDesignSprintFocus() || isDesignSprintTimeModalOpen()) return;
  if (!state.isRunning) return;
  const current = getCurrentTask();
  if (!current?.limitMs || isTaskOvertimeActive()) {
    hideDesignSprintWrapUpToast();
    return;
  }
  const remaining = getTaskDisplayMs(current);
  if (remaining <= 0 || remaining > DESIGN_SPRINT_WRAP_UP_MS) {
    hideDesignSprintWrapUpToast();
    return;
  }
  if (designSprintWrapUpSuppressedForTaskIndex === state.focusTaskIndex) return;
  if (designSprintWrapUpPromptTaskIndex === state.focusTaskIndex) return;
  showDesignSprintWrapUpToast();
}

function exitDesignSprintToTimerBar() {
  state.designSprintMode = false;
  state.designSprintFullscreen = false;
  closeDesignSprintTimeModal();
  closeDesignSprintActionsModal();
  resetDesignSprintWrapUpTaskFlags();
  applyDesignSprintPresentation();
  applyTimerBarSizeClass();
  scheduleFocusDimensionsUpdate();
  if (!isInitializing) persist();
}

function handleDesignSprintTrackClick(event) {
  event.stopPropagation();
  const segment = event.target.closest('.design-sprint-segment');
  if (!segment || !designSprintTrack?.contains(segment)) return;

  const taskIndex = Number.parseInt(segment.dataset.taskIndex, 10);
  if (!Number.isFinite(taskIndex)) return;
  const task = state.sessionTasks[taskIndex];
  if (!task || task.completed) return;

  if (segment.classList.contains('design-sprint-segment--current')) {
    if (designSprintActionsMenuOpen) {
      closeDesignSprintActionsModal();
      return;
    }
    openDesignSprintActionsModal(segment);
    return;
  }

  closeDesignSprintActionsModal();
  switchToTask(taskIndex);
}

function handleDesignSprintTrackKeydown(event) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const segment = event.target.closest('.design-sprint-segment');
  if (!segment || !designSprintTrack?.contains(segment)) return;
  event.preventDefault();

  const taskIndex = Number.parseInt(segment.dataset.taskIndex, 10);
  if (!Number.isFinite(taskIndex)) return;
  const task = state.sessionTasks[taskIndex];
  if (!task || task.completed) return;

  if (segment.classList.contains('design-sprint-segment--current')) {
    if (designSprintActionsMenuOpen) {
      closeDesignSprintActionsModal();
      return;
    }
    openDesignSprintActionsModal(segment);
    return;
  }

  closeDesignSprintActionsModal();
  switchToTask(taskIndex);
}

function handleDesignSprintDocumentPointerDown(event) {
  if (designSprintFullscreenOptionsOpen
    && !event.target.closest('#design-sprint-fullscreen-tools')) {
    closeDesignSprintFullscreenOptions();
  }
  if (!designSprintActionsMenuOpen) return;
  if (event.target.closest('#design-sprint-menu-cluster')) return;
  if (event.target.closest('#design-sprint-task-menu')) return;
  if (event.target.closest('.design-sprint-segment--current')) return;
  closeDesignSprintActionsModal();
}

function syncDesignSprintFullscreenOption(button, on) {
  if (!button) return;
  button.setAttribute('aria-checked', on ? 'true' : 'false');
  button.classList.toggle('is-on', !!on);
}

function syncDesignSprintShowTimeMenu() {
  syncDesignSprintFullscreenOption(designSprintShowTimeBtn, state.designSprintShowTime);
  syncDesignSprintFullscreenOption(designSprintShowBigTimerBtn, state.designSprintShowBigTimer);
  syncDesignSprintFullscreenOption(designSprintShowLeftBtn, state.designSprintShowLeft);
  syncDesignSprintFullscreenOption(designSprintShowClockBtn, state.designSprintShowClock);
  const pomodoroAvailable = isPomodoroEnabled();
  designSprintShowPomodoroBtn?.classList.toggle('hidden', !pomodoroAvailable);
  syncDesignSprintFullscreenOption(
    designSprintShowPomodoroBtn,
    pomodoroAvailable && state.designSprintShowPomodoro
  );
  syncDesignSprintFullscreenOption(designSprintShowProgressBtn, state.designSprintShowProgress);
  const colorsAvailable = isLabsFeatureEnabled('scheduler');
  designSprintShowColorsBtn?.classList.toggle('hidden', !colorsAvailable);
  syncDesignSprintFullscreenOption(
    designSprintShowColorsBtn,
    colorsAvailable && state.designSprintShowColors
  );
}

function formatWallClock(date = new Date()) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function getDesignSprintSessionLeftMs() {
  const focusIndex = state.focusTaskIndex;
  return state.sessionTasks.reduce((sum, task, index) => {
    if (!task || task.completed || task.skipped || !task.limitMs || index < focusIndex) return sum;
    if (index > focusIndex) return sum + task.limitMs;
    if (isTaskOvertimeActive() || state.elapsedMs >= task.limitMs) return sum;
    return sum + getTaskDisplayMs(task);
  }, 0);
}

function getDesignSprintBigTimerContent() {
  const task = getCurrentTask();
  if (isPomodoroBreakActive()) {
    return {
      time: formatTime(pomodoroBreakPausesTask() ? getPomodoroBreakRemainingMs() : getTaskDisplayMs(task)),
      label: pomodoroBreakPausesTask()
        ? getPomodoroBreakTitle()
        : `${getPomodoroBreakTitle()} (${formatTime(getPomodoroBreakRemainingMs())})`,
    };
  }
  return {
    time: formatTime(getTaskDisplayMs(task)),
    label: task?.text || '',
  };
}

function updateDesignSprintFullscreenHero() {
  if (!designSprintFullscreenHero) return;
  const show = isDesignSprintFullscreen() && !!state.designSprintShowBigTimer;
  designSprintFullscreenHero.classList.toggle('hidden', !show);
  designSprintFullscreenHero.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  const content = getDesignSprintBigTimerContent();
  if (designSprintFullscreenHeroTime) designSprintFullscreenHeroTime.textContent = content.time;
  if (designSprintFullscreenHeroTask) designSprintFullscreenHeroTask.textContent = content.label;
  designSprintFullscreenHero.setAttribute('aria-label', `${content.label} ${content.time}`.trim());
}

function updateDesignSprintFullscreenLeft() {
  if (!designSprintFullscreenLeft) return;
  const show = isDesignSprintFullscreen() && !!state.designSprintShowLeft;
  designSprintFullscreenLeft.classList.toggle('hidden', !show);
  designSprintFullscreenLeft.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  const leftMs = getDesignSprintSessionLeftMs();
  if (designSprintFullscreenLeftTime) {
    designSprintFullscreenLeftTime.textContent = formatTime(leftMs);
  }
  designSprintFullscreenLeft.setAttribute('aria-label', `${formatTime(leftMs)} left in session`);
}

function updateDesignSprintFullscreenTimer() {
  if (!designSprintFullscreenTimer) return;
  const show = isDesignSprintFullscreen() && !!state.designSprintShowTime && !state.designSprintShowBigTimer;
  designSprintFullscreenTimer.classList.toggle('hidden', !show);
  designSprintFullscreenTimer.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  if (designSprintFullscreenTimerTime) {
    designSprintFullscreenTimerTime.textContent = formatTime(getTaskDisplayMs(getCurrentTask()));
  }
}

function updateDesignSprintFullscreenProgress() {
  if (!designSprintFullscreenProgress) return;
  const percent = getDesignSprintWorkedPercent();
  const show = isDesignSprintFullscreen() && !!state.designSprintShowProgress && percent != null;
  designSprintFullscreenProgress.classList.toggle('hidden', !show);
  designSprintFullscreenProgress.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  if (designSprintFullscreenProgressValue) {
    designSprintFullscreenProgressValue.textContent = `${percent}%`;
  }
  designSprintFullscreenProgress.setAttribute('aria-label', `${percent}% of sprint time worked`);
}

function getPomodoroFullscreenDisplayMs() {
  if (isPomodoroBreakActive()) return getPomodoroBreakRemainingMs();
  return Math.max(0, getPomodoroWorkLimitMs() - state.pomodoroWorkMs);
}

function updateDesignSprintFullscreenPomodoro() {
  if (!designSprintFullscreenPomodoro) return;
  const show = isDesignSprintFullscreen()
    && isPomodoroEnabled()
    && !!state.designSprintShowPomodoro;
  designSprintFullscreenPomodoro.classList.toggle('hidden', !show);
  designSprintFullscreenPomodoro.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  const onBreak = isPomodoroBreakActive();
  const label = onBreak ? getPomodoroBreakTitle() : 'Pomodoro';
  if (designSprintFullscreenPomodoroLabel) designSprintFullscreenPomodoroLabel.textContent = label;
  if (designSprintFullscreenPomodoroTime) {
    designSprintFullscreenPomodoroTime.textContent = formatTime(getPomodoroFullscreenDisplayMs());
  }
  designSprintFullscreenPomodoro.setAttribute(
    'aria-label',
    onBreak ? `${label} remaining` : 'Time until the next pomodoro break'
  );
}

function updateDesignSprintFullscreenWallClock() {
  if (!designSprintFullscreenClock) return;
  const show = isDesignSprintFullscreen() && !!state.designSprintShowClock;
  designSprintFullscreenClock.classList.toggle('hidden', !show);
  designSprintFullscreenClock.setAttribute('aria-hidden', show ? 'false' : 'true');
  if (!show) return;
  if (designSprintFullscreenClockTime) {
    designSprintFullscreenClockTime.textContent = formatWallClock();
  }
}

function syncDesignSprintWallClockInterval() {
  const shouldRun = isDesignSprintFullscreen() && !!state.designSprintShowClock;
  if (shouldRun && !designSprintWallClockInterval) {
    designSprintWallClockInterval = setInterval(updateDesignSprintFullscreenWallClock, 1000);
    return;
  }
  if (!shouldRun && designSprintWallClockInterval) {
    clearInterval(designSprintWallClockInterval);
    designSprintWallClockInterval = null;
  }
}

function updateDesignSprintFullscreenClock() {
  syncDesignSprintFullscreenClass();
  updateDesignSprintFullscreenHero();
  updateDesignSprintFullscreenTimer();
  updateDesignSprintFullscreenLeft();
  updateDesignSprintFullscreenWallClock();
  updateDesignSprintFullscreenPomodoro();
  updateDesignSprintFullscreenProgress();
  syncDesignSprintWallClockInterval();
}

function closeDesignSprintFullscreenOptions() {
  designSprintFullscreenOptionsOpen = false;
  designSprintFullscreenOptions?.classList.add('hidden');
  designSprintFullscreenMenuBtn?.setAttribute('aria-expanded', 'false');
}

function toggleDesignSprintFullscreenOptions() {
  if (!isDesignSprintFullscreen()) return;
  if (designSprintFullscreenOptionsOpen) {
    closeDesignSprintFullscreenOptions();
    return;
  }
  designSprintFullscreenOptionsOpen = true;
  designSprintFullscreenOptions.classList.remove('hidden');
  designSprintFullscreenMenuBtn?.setAttribute('aria-expanded', 'true');
  syncDesignSprintShowTimeMenu();
}

function toggleDesignSprintShowTime() {
  state.designSprintShowTime = !state.designSprintShowTime;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowBigTimer() {
  state.designSprintShowBigTimer = !state.designSprintShowBigTimer;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowLeft() {
  state.designSprintShowLeft = !state.designSprintShowLeft;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowClock() {
  state.designSprintShowClock = !state.designSprintShowClock;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowPomodoro() {
  if (!isPomodoroEnabled()) return;
  state.designSprintShowPomodoro = !state.designSprintShowPomodoro;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowProgress() {
  state.designSprintShowProgress = !state.designSprintShowProgress;
  syncDesignSprintShowTimeMenu();
  updateDesignSprintFullscreenClock();
  if (!isInitializing) persist();
}

function toggleDesignSprintShowColors() {
  if (!isLabsFeatureEnabled('scheduler')) return;
  state.designSprintShowColors = !state.designSprintShowColors;
  syncDesignSprintShowTimeMenu();
  syncDesignSprintTaskMenuContent();
  updateDesignSprintFullscreenClock();
  if (isDesignSprintFocus()) renderDesignSprintBar();
  if (!isInitializing) persist();
}

function clearTimerBarHideTimeout() {
  if (timerBarHideTimeout) {
    clearTimeout(timerBarHideTimeout);
    timerBarHideTimeout = null;
  }
}

function clearTimerBarHideNoticeTimeout() {
  if (timerBarHideNoticeTimeout) {
    clearTimeout(timerBarHideNoticeTimeout);
    timerBarHideNoticeTimeout = null;
  }
}

function dismissTimerBarHideNotice() {
  clearTimerBarHideNoticeTimeout();
  document.body.classList.remove('timer-bar-hide-notice');
  timerHideToast?.classList.add('hidden');
}

function setTimerBarHideShortcut(enabled) {
  if (!window.slashIt?.setTimerBarHideShortcut) return;
  window.slashIt.setTimerBarHideShortcut(!!enabled).then((registered) => {
    if (enabled && registered === false && !timerHideShortcutFailureAlerted) {
      timerHideShortcutFailureAlerted = true;
      showAppAlert(
        `${shortcutLabel('sprintScheduler')} is already in use, so the timebar cannot be shown again from the keyboard. It still comes back on its own after 5 minutes.`,
        { title: 'Timebar hidden' },
      );
    }
  }).catch((err) => {
    console.error('Failed to update the timebar hide shortcut:', err);
  });
}

function showTimerBarHideNotice() {
  document.body.classList.add('timer-bar-hide-notice');
  timerHideToast?.classList.remove('hidden');
  void window.slashIt.setFocusDimensions({
    width: TIMER_BAR_HIDE_NOTICE_WIDTH,
    height: FOCUS_BAR_BASE_HEIGHT,
    preservePosition: state.focusPositionCustomized,
    focusPositionCustomized: state.focusPositionCustomized,
    fullscreen: false,
    designSprint: false,
  });
}

function finishTimerBarHide() {
  clearTimerBarHideNoticeTimeout();
  if (state.mode !== 'focus' || state.timerBarSize !== 'hidden' || isDesignSprintFocus()) return;
  dismissTimerBarHideNotice();
  window.slashIt.hideFocusWindow();
}

function invalidateFocusBarWidthCache() {
  focusBarWidthCache = null;
}

function isTimerBarExpandedLayout() {
  return state.limitExpired;
}

function isTimerBarWideLayout() {
  return isTimerBarExpandedLayout()
    || (state.mode === 'focus'
      && state.timerView === 'earnings'
      && shouldShowEarningsRoundingDisplay());
}

function clampBarWidth(width, scale = getTimerBarScale()) {
  const minWidth = Math.round(FOCUS_BAR_BASE_MIN_WIDTH * scale);
  if (isTimerBarWideLayout()) {
    return Math.max(minWidth, width);
  }
  const actionsExtra = timerBar.classList.contains('timer-actions-open')
    ? Math.round(FOCUS_BAR_ACTIONS_OPEN_EXTRA * scale)
    : 0;
  const maxWidth = Math.round(FOCUS_BAR_BASE_MAX_WIDTH * scale) + actionsExtra;
  return Math.max(minWidth, Math.min(maxWidth, width));
}

function setTimerActionsOpen(open) {
  const next = !!open;
  if (timerBar.classList.contains('timer-actions-open') === next) return;
  timerBar.classList.toggle('timer-actions-open', next);
  if (timerActionsToggle) {
    timerActionsToggle.setAttribute('aria-expanded', next ? 'true' : 'false');
    timerActionsToggle.title = next ? 'Hide actions' : 'More actions';
    timerActionsToggle.setAttribute('aria-label', next ? 'Hide actions' : 'More actions');
  }
  invalidateFocusBarWidthCache();
  scheduleFocusDimensionsUpdate();
}

function updateTimerBarExpandedLayout() {
  const expanded = isTimerBarExpandedLayout();
  timerBar.classList.toggle('timer-bar--expanded', expanded);
  if (focusStack) focusStack.classList.toggle('focus-stack--expanded', expanded);
}

function measureTimerBarWidthFromDom() {
  applyTimerBarSizeClass();
  const clone = timerBar.cloneNode(true);
  clone.removeAttribute('id');
  clone.style.position = 'absolute';
  clone.style.visibility = 'hidden';
  clone.style.pointerEvents = 'none';
  clone.style.left = '-10000px';
  clone.style.top = '0';
  clone.style.width = 'max-content';
  clone.style.maxWidth = 'none';
  document.body.appendChild(clone);

  const width = Math.ceil(clone.getBoundingClientRect().width);
  document.body.removeChild(clone);
  return width;
}

function updateTimerBarControlLabels() {
  if (timerSizeBtn) {
    timerSizeBtn.classList.remove('timer-size-btn--next-fullscreen');
    const fullscreenShortcut = shortcutLabel('sprintFullscreen');
    if (state.timerBarSize === 'small') {
      timerSizeBtn.title = `Fullscreen timer (${fullscreenShortcut})`;
      timerSizeBtn.setAttribute('aria-label', 'Enter fullscreen timer mode');
      timerSizeBtn.classList.add('timer-size-btn--next-fullscreen');
    } else if (state.timerBarSize === 'fullscreen') {
      timerSizeBtn.title = `Normal timer bar (${fullscreenShortcut})`;
      timerSizeBtn.setAttribute('aria-label', 'Return to normal timer bar size');
    } else {
      timerSizeBtn.title = `Smaller timer bar (${fullscreenShortcut} for fullscreen)`;
      timerSizeBtn.setAttribute('aria-label', 'Make timer bar smaller');
    }
  }
  if (timerHideBtn) {
    timerHideBtn.title = 'Hide timer bar for 5 minutes';
    timerHideBtn.setAttribute('aria-label', 'Hide timer bar for 5 minutes');
  }
  if (timerActionsToggle) {
    const menuOpen = timerBar.classList.contains('timer-actions-open');
    const menuLabel = menuOpen ? 'Hide actions' : 'More actions';
    timerActionsToggle.title = `${menuLabel} (${shortcutLabel('sprintMenu')})`;
    timerActionsToggle.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintMenu')));
  }
  if (timerSchedulerBtn) {
    timerSchedulerBtn.title = `Scheduler (${shortcutLabel('sprintScheduler')})`;
    timerSchedulerBtn.setAttribute('aria-label', 'Scheduler');
    timerSchedulerBtn.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintScheduler')));
  }
  if (backToEditBtn) {
    backToEditBtn.title = `Dashboard (${shortcutLabel('sprintDashboard')})`;
    backToEditBtn.setAttribute('aria-label', 'Dashboard');
    backToEditBtn.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintDashboard')));
  }
  if (pauseBtn) {
    const pauseLabel = state.isRunning ? 'Pause' : 'Resume';
    pauseBtn.title = `${pauseLabel} (${shortcutLabel('sprintPause')})`;
    pauseBtn.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintPause')));
  }
  if (completeBtn) {
    completeBtn.title = `Complete task (${shortcutLabel('sprintComplete')})`;
    completeBtn.setAttribute('aria-keyshortcuts', bindingToAccelerator(getShortcutBinding('sprintComplete')));
  }
  syncTimerSchedulerButton();
}

function measureTimerBarWidth() {
  const scale = getTimerBarScale();
  if (focusBarWidthCache != null) {
    return clampBarWidth(Math.round(focusBarWidthCache * scale), scale);
  }

  const width = measureTimerBarWidthFromDom();
  focusBarWidthCache = width / scale;
  return clampBarWidth(width, scale);
}

function notifyFocusWindowLayoutChanged() {
  window.dispatchEvent(new Event('resize'));
}

function applyFocusWindowSizeImmediate() {
  if (state.mode !== 'focus') return;
  if (!isDesignSprintFocus() && state.timerBarSize === 'hidden') return;
  const payload = isDesignSprintFocus() || isTimerBarFullscreen() || isClassicFocusSchedulerOpen()
    ? getFocusDimensionsPayload()
    : getFocusDimensionsPayload(measureTimerBarWidth());
  void window.slashIt.setFocusDimensions(payload).then(() => {
    if (state.mode !== 'focus') return;
    if (!isDesignSprintFocus() && state.timerBarSize === 'hidden') return;
    notifyFocusWindowLayoutChanged();
    if (isDesignSprintFocus()) {
      renderDesignSprintBar();
      return;
    }
    if (drawerOpen && !isTimerBarFullscreen() && !isClassicFocusSchedulerOpen()) {
      void window.slashIt.showSessionDrawer(getDrawerPayload());
    }
  });
}

async function applyFocusWindowSize() {
  if (state.mode !== 'focus') return;
  if (!isDesignSprintFocus() && state.timerBarSize === 'hidden') return;
  const payload = isDesignSprintFocus() || isTimerBarFullscreen() || isClassicFocusSchedulerOpen()
    ? getFocusDimensionsPayload()
    : getFocusDimensionsPayload(measureTimerBarWidth());
  await window.slashIt.setFocusDimensions(payload);
  if (state.mode !== 'focus') return;
  if (!isDesignSprintFocus() && state.timerBarSize === 'hidden') return;
  notifyFocusWindowLayoutChanged();
  if (isDesignSprintFocus()) {
    renderDesignSprintBar();
    return;
  }
  if (drawerOpen && !isTimerBarFullscreen() && !isClassicFocusSchedulerOpen()) {
    await window.slashIt.showSessionDrawer(getDrawerPayload());
  }
}

function restoreTimerBarFromHide() {
  if (state.timerBarSize !== 'hidden') return;
  clearTimerBarHideTimeout();
  dismissTimerBarHideNotice();
  setTimerBarHideShortcut(false);
  state.timerBarSize = state.timerBarSizeBeforeHide || 'normal';
  applyTimerBarSizeClass();
  updateTimerBarControlLabels();
  window.slashIt.showFocusWindow();
  applyFocusWindowSizeImmediate();
  syncDesignSprintPauseBorder();
  persist();
}

function hideTimerBar() {
  if (isDesignSprintFocus()) return;
  if (state.mode !== 'focus' || state.timerBarSize === 'hidden') return;
  state.timerBarSizeBeforeHide = normalizeTimerBarSize(state.timerBarSize);
  state.timerBarSize = 'hidden';
  closeSessionDrawer({ immediate: true });
  applyTimerBarSizeClass();
  updateTimerBarControlLabels();
  showTimerBarHideNotice();
  setTimerBarHideShortcut(true);
  clearTimerBarHideTimeout();
  clearTimerBarHideNoticeTimeout();
  timerBarHideNoticeTimeout = setTimeout(finishTimerBarHide, TIMER_BAR_HIDE_NOTICE_MS);
  timerBarHideTimeout = setTimeout(restoreTimerBarFromHide, TIMER_BAR_HIDE_DURATION_MS);
  syncDesignSprintPauseBorder();
  persist();
}

function rememberTimerBarSizeBeforeFullscreen() {
  const size = state.timerBarSize === 'hidden'
    ? state.timerBarSizeBeforeHide
    : state.timerBarSize;
  const normalized = normalizeTimerBarSize(size);
  state.timerBarSizeBeforeFullscreen = normalized === 'fullscreen' ? 'normal' : normalized;
}

function toggleTimerFullscreen() {
  if (isDesignSprintFocus() || state.mode !== 'focus') return;
  if (state.timerBarSize === 'hidden') {
    clearTimerBarHideTimeout();
    dismissTimerBarHideNotice();
    setTimerBarHideShortcut(false);
    window.slashIt.showFocusWindow();
    rememberTimerBarSizeBeforeFullscreen();
    state.timerBarSize = 'fullscreen';
    closeSessionDrawer({ immediate: true });
    state.fullscreenTaskPanelOpen = false;
  } else if (state.timerBarSize === 'fullscreen') {
    state.timerBarSize = normalizeTimerBarSize(state.timerBarSizeBeforeFullscreen);
    if (state.timerBarSize === 'fullscreen') state.timerBarSize = 'normal';
    state.fullscreenTaskPanelOpen = false;
  } else {
    rememberTimerBarSizeBeforeFullscreen();
    state.timerBarSize = 'fullscreen';
    closeSessionDrawer({ immediate: true });
    state.fullscreenTaskPanelOpen = false;
  }
  invalidateFocusBarWidthCache();
  applyTimerBarSizeClass();
  updateTimerBarControlLabels();
  applyFocusWindowSizeImmediate();
  updateFullscreenTaskPanel();
  syncDesignSprintPauseBorder();
  persist();
}

function toggleTimerBarSize() {
  if (isDesignSprintFocus()) return;
  if (state.mode !== 'focus' || state.timerBarSize === 'hidden') return;
  if (state.timerBarSize === 'normal') {
    state.timerBarSize = 'small';
  } else if (state.timerBarSize === 'small') {
    state.timerBarSizeBeforeFullscreen = 'small';
    state.timerBarSize = 'fullscreen';
    closeSessionDrawer({ immediate: true });
    state.fullscreenTaskPanelOpen = false;
  } else {
    state.timerBarSize = 'normal';
    state.fullscreenTaskPanelOpen = false;
  }
  invalidateFocusBarWidthCache();
  applyTimerBarSizeClass();
  updateTimerBarControlLabels();
  applyFocusWindowSizeImmediate();
  updateFullscreenTaskPanel();
  syncDesignSprintPauseBorder();
  persist();
}

const FOCUS_SHELL_HEIGHT = FOCUS_BAR_BASE_HEIGHT + FOCUS_DRAWER_SLOT;

function scheduleFocusDimensionsUpdate() {
  if (state.mode !== 'focus') return;
  if (focusDimensionsRaf) cancelAnimationFrame(focusDimensionsRaf);
  focusDimensionsRaf = requestAnimationFrame(() => {
    focusDimensionsRaf = null;
    if (state.mode !== 'focus') return;
    applyFocusWindowSize();
  });
}

function cancelFocusDimensionsUpdate() {
  if (focusDimensionsRaf) {
    cancelAnimationFrame(focusDimensionsRaf);
    focusDimensionsRaf = null;
  }
}

function getDrawerTaskDurationText(task, index, focusIndex) {
  if (task.completed) {
    return task.durationMs != null ? formatTime(task.durationMs) : '';
  }
  if (index === focusIndex) return formatTime(getTaskDisplayMs(task));
  if (task.elapsedMs) {
    return formatTime(getTaskDisplayMsForElapsed(task, task.elapsedMs, task.taskOvertimeMode));
  }
  return '';
}

let lastDrawerSyncSignature = '';

const SESSION_DRAWER_SUBTASK_CHECK_SVG = '<svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

function visibleTaskSubtasks(task) {
  if (!Array.isArray(task?.subtasks)) return [];
  return task.subtasks.filter((item) => (
    item && typeof item === 'object' && item.id && String(item.text || '').trim()
  )).map((item) => ({
    id: String(item.id),
    text: String(item.text).trim(),
    done: !!item.done,
  }));
}

function drawerSubtaskSignature(task) {
  return visibleTaskSubtasks(task).map((item) => `${item.id}\u0002${item.done ? 1 : 0}\u0002${item.text}`).join('\u0003');
}

function sessionDrawerSubtasksHtml(subtasks) {
  if (!subtasks?.length) return '';
  return `<ul class="session-drawer-subtasks">${subtasks.map((item) => `
    <li class="session-drawer-subtask${item.done ? ' session-drawer-subtask--done' : ''}" data-subtask-id="${escapeHtml(item.id)}">
      <button type="button" class="session-drawer-subtask-check" aria-pressed="${item.done ? 'true' : 'false'}" aria-label="${item.done ? 'Mark subtask not done' : 'Mark subtask done'}">${item.done ? SESSION_DRAWER_SUBTASK_CHECK_SVG : ''}</button>
      <span class="session-drawer-subtask-name">${escapeHtml(item.text)}</span>
    </li>
  `).join('')}</ul>`;
}

function getDrawerSyncSignature() {
  const focusIndex = getFocusTaskIndex();
  const parts = [
    measureTimerBarWidth(),
    state.activeSessionName || '',
    formatTime(getSessionDisplayMs()),
    focusIndex,
    drawerSubtaskSignature(state.sessionTasks[focusIndex]),
    state.drawerAddFormOpen ? 1 : 0,
    isLabsFeatureEnabled('trayAddTask') ? 1 : 0,
  ];
  state.sessionTasks.forEach((task, index) => {
    parts.push(
      index,
      task.text,
      getDrawerTaskStatus(task, index, focusIndex),
      getDrawerTaskDurationText(task, index, focusIndex),
    );
  });
  return parts.join('\u0001');
}

function syncOpenSessionDrawer() {
  if (!drawerOpen) return false;
  const signature = getDrawerSyncSignature();
  if (signature === lastDrawerSyncSignature) return false;
  lastDrawerSyncSignature = signature;
  void window.slashIt.updateSessionDrawer(getDrawerPayload());
  return true;
}

function getDrawerPayload() {
  const focusIndex = getFocusTaskIndex();
  const barWidth = measureTimerBarWidth();
  const drawerWidth = Math.round(barWidth * 0.85);
  const drawerHeight = getDrawerContentHeight();

  const tasks = state.sessionTasks.map((task, index) => {
    const entry = {
      text: task.text,
      status: getDrawerTaskStatus(task, index, focusIndex),
      durationText: getDrawerTaskDurationText(task, index, focusIndex),
      index,
    };
    if (index === focusIndex) {
      const subtasks = visibleTaskSubtasks(task);
      if (subtasks.length) entry.subtasks = subtasks;
    }
    return entry;
  });

  return {
    drawerWidth,
    drawerHeight,
    sessionTitle: state.activeSessionName || 'Braindump',
    sessionDurationText: formatTime(getSessionDisplayMs()),
    tasks,
    addFormOpen: !!state.drawerAddFormOpen && isLabsFeatureEnabled('trayAddTask'),
    trayAddEnabled: isLabsFeatureEnabled('trayAddTask'),
  };
}

let drawerHeightCacheKey = '';
let drawerHeightCacheValue = 0;

function getDrawerContentHeight() {
  const focusIndex = getFocusTaskIndex();
  const cacheKey = [
    measureTimerBarWidth(),
    focusIndex,
    state.activeSessionName || '',
    isLabsFeatureEnabled('trayAddTask') ? 1 : 0,
    state.sessionTasks.map((task) => task.text).join('\u0001'),
  ].join('\u0002');
  if (cacheKey === drawerHeightCacheKey) return drawerHeightCacheValue;

  const tempTitle = document.createElement('div');
  tempTitle.className = 'session-drawer-title-row';
  tempTitle.style.position = 'absolute';
  tempTitle.style.visibility = 'hidden';
  tempTitle.style.left = '-10000px';
  tempTitle.style.width = '240px';
  tempTitle.style.display = 'flex';
  tempTitle.style.alignItems = 'center';
  tempTitle.style.gap = '8px';
  tempTitle.innerHTML = `
    <span class="session-drawer-title-name">${escapeHtml(state.activeSessionName || 'Braindump')}</span>
    <span class="session-drawer-title-time">${formatTime(getSessionDisplayMs())}</span>
  `;
  document.body.appendChild(tempTitle);
  const titleHeight = tempTitle.offsetHeight + 8;
  document.body.removeChild(tempTitle);

  const tempList = document.createElement('ul');
  tempList.className = 'session-drawer-list';
  tempList.style.position = 'absolute';
  tempList.style.visibility = 'hidden';
  tempList.style.left = '-10000px';
  state.sessionTasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'session-drawer-task';
    li.textContent = task.text;
    tempList.appendChild(li);
    if (index === focusIndex) li.textContent += ' 0:00';
  });
  document.body.appendChild(tempList);
  const listHeight = tempList.scrollHeight;
  document.body.removeChild(tempList);
  const addFooter = isLabsFeatureEnabled('trayAddTask') ? DRAWER_ADD_FOOTER_HEIGHT : 0;
  drawerHeightCacheValue = Math.min(180, listHeight) + titleHeight + 16 + addFooter;
  drawerHeightCacheKey = cacheKey;
  return drawerHeightCacheValue;
}

function getActiveQueueSourceMeta() {
  const focusTask = state.sessionTasks[getFocusTaskIndex()];
  if (focusTask?.sourceSessionId) {
    return {
      sourceSessionId: focusTask.sourceSessionId,
      sourceSessionName: focusTask.sourceSessionName || 'Session',
    };
  }
  const any = state.sessionTasks.find((task) => task.sourceSessionId);
  if (any) {
    return {
      sourceSessionId: any.sourceSessionId,
      sourceSessionName: any.sourceSessionName || 'Session',
    };
  }
  return {
    sourceSessionId: BRAINDUMP_SESSION_ID,
    sourceSessionName: state.activeSessionName || 'Braindump',
  };
}

function appendTaskFromTray({ text, limitValue } = {}) {
  if (state.mode !== 'focus') return false;
  if (!isLabsFeatureEnabled('trayAddTask')) return false;
  const parsed = parseTaskInput(text || '', limitValue || '');
  if (!parsed.text) return false;

  const sourceMeta = getActiveQueueSourceMeta();
  state.sessionTasks.push(toSessionTaskFromBraindump({
    text: parsed.text,
    limitMs: parsed.limitMs,
    createdAt: Date.now(),
  }, sourceMeta));
  persist();

  syncOpenSessionDrawer();
  if (state.fullscreenTaskPanelOpen) {
    renderSessionDrawer();
    syncFullscreenDrawerAddForm({ focus: true });
  }
  return true;
}

function setDrawerAddFormOpen(open) {
  state.drawerAddFormOpen = !!open;
  if (state.drawerAddFormOpen) {
    clearTimeout(drawerCloseTimer);
  }
  syncOpenSessionDrawer();
}

function syncFullscreenDrawerAddForm({ focus = false } = {}) {
  const enabled = isLabsFeatureEnabled('trayAddTask');
  const open = enabled && !!state.drawerAddFormOpen;
  document.getElementById('session-drawer-add')?.classList.toggle('hidden', !enabled);
  sessionDrawerAddTrigger?.classList.toggle('hidden', !enabled || open);
  sessionDrawerAddForm?.classList.toggle('hidden', !enabled || !open);
  if (open && focus) {
    requestAnimationFrame(() => {
      sessionDrawerAddInput?.focus();
      sessionDrawerAddInput?.select();
    });
  }
}

function openFullscreenDrawerAddForm() {
  if (!isLabsFeatureEnabled('trayAddTask')) return;
  state.drawerAddFormOpen = true;
  syncFullscreenDrawerAddForm({ focus: true });
}

function closeFullscreenDrawerAddForm() {
  state.drawerAddFormOpen = false;
  if (sessionDrawerAddInput) sessionDrawerAddInput.value = '';
  if (sessionDrawerAddLimit) sessionDrawerAddLimit.value = '';
  syncFullscreenDrawerAddForm();
}

function submitFullscreenDrawerAddTask() {
  const text = sessionDrawerAddInput?.value || '';
  const limitValue = sessionDrawerAddLimit?.value || '';
  if (!appendTaskFromTray({ text, limitValue })) return;
  if (sessionDrawerAddInput) sessionDrawerAddInput.value = '';
  if (sessionDrawerAddLimit) sessionDrawerAddLimit.value = '';
  requestAnimationFrame(() => sessionDrawerAddInput?.focus());
}

function getDrawerTaskStatus(task, index, focusIndex) {
  if (task.completed) return 'done';
  if (index === focusIndex) return 'current';
  if (task.skipped) return 'skipped';
  return 'pending';
}

function renderSessionDrawer() {
  const focusIndex = getFocusTaskIndex();

  sessionDrawerList.innerHTML = '';
  state.sessionTasks.forEach((task, index) => {
    const status = getDrawerTaskStatus(task, index, focusIndex);
    const statusClass = `session-drawer-task--${status}`;
    const durationText = getDrawerTaskDurationText(task, index, focusIndex);

    const li = document.createElement('li');
    li.className = `session-drawer-task ${statusClass}`;
    li.dataset.taskIndex = String(index);
    if (!task.completed) {
      li.classList.add('session-drawer-task--clickable');
    }
    li.innerHTML = `
      <span class="session-drawer-task-name">${escapeHtml(task.text)}</span>
      <span class="session-drawer-task-time">${durationText}</span>
    `;
    sessionDrawerList.appendChild(li);
  });
  syncFullscreenDrawerAddForm();
}

if (sessionDrawerList) {
  sessionDrawerList.addEventListener('click', (e) => {
    const li = e.target.closest('.session-drawer-task--clickable');
    if (!li) return;
    const index = parseInt(li.dataset.taskIndex, 10);
    if (Number.isInteger(index)) {
      playClickSound();
      switchToTask(index);
    }
  });
}

function closeFullscreenTaskPanel() {
  state.fullscreenTaskPanelOpen = false;
  state.drawerAddFormOpen = false;
  updateFullscreenTaskPanel();
}

function toggleFullscreenTaskPanel() {
  if (!isTimerBarFullscreen() || state.mode !== 'focus') return;
  state.fullscreenTaskPanelOpen = !state.fullscreenTaskPanelOpen;
  updateFullscreenTaskPanel();
}

function updateFullscreenTaskPanel() {
  if (!fullscreenTaskToggleBtn || !sessionDrawer) return;

  const inFullscreen = isTimerBarFullscreen() && state.mode === 'focus';
  fullscreenTaskToggleBtn.classList.toggle('hidden', !inFullscreen);

  if (!inFullscreen) {
    state.fullscreenTaskPanelOpen = false;
    sessionDrawer.classList.add('hidden');
    sessionDrawer.setAttribute('aria-hidden', 'true');
    fullscreenTaskToggleBtn.setAttribute('aria-expanded', 'false');
    fullscreenTaskToggleBtn.classList.remove('fullscreen-task-chevron--open');
    return;
  }

  renderSessionDrawer();

  const isOpen = state.fullscreenTaskPanelOpen;
  sessionDrawer.classList.toggle('hidden', !isOpen);
  sessionDrawer.setAttribute('aria-hidden', String(!isOpen));
  fullscreenTaskToggleBtn.setAttribute('aria-expanded', String(isOpen));
  fullscreenTaskToggleBtn.classList.toggle('fullscreen-task-chevron--open', isOpen);
  fullscreenTaskToggleBtn.setAttribute('aria-label', isOpen ? 'Hide session tasks' : 'Show session tasks');
}

async function openSessionDrawer() {
  if (drawerOpen || state.mode !== 'focus' || isTimerBarFullscreen()) return;
  clearTimeout(drawerCloseTimer);
  drawerOpen = true;
  lastDrawerSyncSignature = '';
  const payload = getDrawerPayload();
  lastDrawerSyncSignature = getDrawerSyncSignature();
  await window.slashIt.showSessionDrawer(payload);
}

function closeSessionDrawer({ immediate = false } = {}) {
  if (!drawerOpen) return;

  clearTimeout(drawerCloseTimer);
  drawerOpen = false;
  lastDrawerSyncSignature = '';
  state.drawerAddFormOpen = false;
  void window.slashIt.hideSessionDrawer(immediate);
}

function scheduleCloseSessionDrawer() {
  clearTimeout(drawerCloseTimer);
  drawerCloseTimer = setTimeout(() => {
    closeSessionDrawer();
  }, DRAWER_CLOSE_DELAY_MS);
}

function isLeavingTaskZoneUpward(e) {
  const rect = timerTaskZone.getBoundingClientRect();
  return e.clientY <= rect.top;
}

function handleFocusStackMouseEnter() {
  clearTimeout(drawerCloseTimer);
  openSessionDrawer();
}

function blurTimerZoneMouseFocus(container) {
  const active = document.activeElement;
  if (!active || !container.contains(active) || active.matches(':focus-visible')) return;
  active.blur();
}

function handleFocusHoverMouseLeave(e) {
  if (isLeavingTaskZoneUpward(e)) return;
  scheduleCloseSessionDrawer();
  blurTimerZoneMouseFocus(timerTaskZone);
}

function handleTimerBarMouseLeave(e) {
  if (e.relatedTarget && timerBar.contains(e.relatedTarget)) return;
  blurTimerZoneMouseFocus(timerTaskZone);
}

function handleFocusViewMouseLeave(e) {
  if (isLeavingTaskZoneUpward(e)) return;
  scheduleCloseSessionDrawer();
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatCurrency(amount) {
  return currencyFormatter.format(amount || 0);
}

const reportDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const reportDayFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
});

function formatReportDate(timestamp) {
  if (!timestamp) return '—';
  return reportDateFormatter.format(new Date(timestamp));
}

function formatReportDay(timestamp) {
  if (!timestamp) return '—';
  return reportDayFormatter.format(new Date(timestamp));
}

function formatDateInputValue(ms) {
  const date = new Date(ms);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateInputToStartMs(dateStr) {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0).getTime();
}

function parseDateInputToEndMs(dateStr) {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day, 23, 59, 59, 999).getTime();
}

function getLocalDateKey(timestamp) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatHourlyRate(rate) {
  if (rate == null) return '—';
  return `${formatCurrency(rate)}/hr`;
}

function limitUnitToMs(value, unit) {
  const u = unit.toLowerCase();
  if (u.startsWith('h')) return Math.round(value * 3600000);
  if (u.startsWith('s')) return Math.round(value * 1000);
  if (u.startsWith('m')) return Math.round(value * 60000);
  return null;
}

function formatLimitField(limitMs) {
  if (!limitMs) return '';
  const totalSeconds = Math.round(limitMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  if (minutes > 0) return `${minutes}m`;
  return `${seconds}s`;
}

function formatClockMinutes(minutes) {
  const normalized = normalizeWindowMinutes(minutes);
  if (normalized == null) return '';
  let hour = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const period = hour >= 12 ? 'PM' : 'AM';
  hour %= 12;
  if (hour === 0) hour = 12;
  return `${hour}:${String(minute).padStart(2, '0')} ${period}`;
}

function parseManualLimit(str) {
  if (!str || !str.trim()) return null;
  const trimmed = str.trim();

  const compoundMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*h(?:rs?|ours?)?\s*(\d+(?:\.\d+)?)\s*m(?:ins?|inutes?)?$/i);
  if (compoundMatch) {
    const hours = parseFloat(compoundMatch[1]);
    const minutes = parseFloat(compoundMatch[2]);
    return Math.round(hours * 3600000 + minutes * 60000);
  }

  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(h|hrs?|hours?|m|mins?|minutes?|s|secs?|seconds?)?$/i);
  if (!match) return null;
  const value = parseFloat(match[1]);
  const unit = match[2] || 'm';
  return limitUnitToMs(value, unit);
}

function parseClockTime(str) {
  const trimmed = str.trim().replace(/\.$/, '');
  const match12 = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.?\s*m\.?)$/i);
  if (match12) {
    let hour = parseInt(match12[1], 10);
    const minute = match12[2] ? parseInt(match12[2], 10) : 0;
    const period = match12[3].toLowerCase().replace(/\./g, '').replace(/\s/g, '');
    if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return null;
    if (period.startsWith('p') && hour !== 12) hour += 12;
    if (period.startsWith('a') && hour === 12) hour = 0;
    return { hour, minute };
  }

  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})$/);
  if (match24) {
    const hour = parseInt(match24[1], 10);
    const minute = parseInt(match24[2], 10);
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return { hour, minute };
  }

  return null;
}

function msUntilClockTime(hour, minute, now = new Date()) {
  const target = new Date(now);
  target.setSeconds(0, 0);
  target.setMilliseconds(0);
  target.setHours(hour, minute, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target.getTime() - now.getTime();
}

const CLOCK_TIME_PATTERN = '(\\d{1,2}(?::\\d{2})?\\s*(?:am|pm|a\\.?\\s*m\\.?)?|\\d{1,2}:\\d{2})';

function parseClockDeadlineMatch(text) {
  const trimmed = text.trim();
  const keywordMatch = trimmed.match(
    new RegExp(`^(.+?)\\s+(?:to|until|till|by)\\s+(${CLOCK_TIME_PATTERN})\\.?$`, 'i'),
  );
  if (keywordMatch) {
    return { cleanText: keywordMatch[1].trim(), timeStr: keywordMatch[2] };
  }

  const suffixMatch = trimmed.match(
    new RegExp(`^(.+?)\\s+(${CLOCK_TIME_PATTERN})\\.?$`, 'i'),
  );
  if (suffixMatch) {
    return { cleanText: suffixMatch[1].trim(), timeStr: suffixMatch[2] };
  }

  const onlyTimeMatch = trimmed.match(
    new RegExp(`^(${CLOCK_TIME_PATTERN})\\.?$`, 'i'),
  );
  if (onlyTimeMatch) {
    return { cleanText: onlyTimeMatch[1].trim(), timeStr: onlyTimeMatch[1] };
  }

  return null;
}

function parseClockDeadlineFromTitle(text) {
  const parsed = parseClockDeadlineMatch(text);
  if (!parsed) return null;

  const clock = parseClockTime(parsed.timeStr);
  if (!clock) return null;

  const limitMs = msUntilClockTime(clock.hour, clock.minute);
  if (!limitMs) return null;

  return { text: parsed.cleanText, limitMs };
}

function parseDurationFromTitle(text) {
  const clockParsed = parseClockDeadlineFromTitle(text);
  if (clockParsed) return clockParsed;

  const patterns = [
    /^(.+?)\s+for\s+(\d+(?:\.\d+)?)\s*(hours?|hrs?|h)\.?$/i,
    /^(.+?)\s+for\s+(\d+(?:\.\d+)?)\s*(minutes?|mins?|m)\.?$/i,
    /^(.+?)\s+for\s+(\d+(?:\.\d+)?)\s*(seconds?|secs?|s)\.?$/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (!match) continue;
    const cleanText = match[1].trim();
    const value = parseFloat(match[2]);
    const unit = match[3].toLowerCase();
    const limitMs = limitUnitToMs(value, unit);
    if (limitMs === null) continue;
    return { text: cleanText, limitMs };
  }
  return null;
}

function parseTaskInput(text, manualLimit) {
  const manualMs = parseManualLimit(manualLimit);
  let cleanText = text.trim();
  let limitMs = manualMs;

  if (!limitMs) {
    const parsed = parseDurationFromTitle(cleanText);
    if (parsed) {
      cleanText = parsed.text;
      limitMs = parsed.limitMs;
    }
  }

  return { text: cleanText, completed: false, limitMs: limitMs || null };
}

function normalizeTaskAttachment(attachment) {
  if (!attachment || !attachment.id || !attachment.storedName) return null;
  const normalized = {
    id: attachment.id,
    name: attachment.name || attachment.storedName,
    storedName: attachment.storedName,
    addedAt: attachment.addedAt || Date.now(),
  };
  if (attachment.size != null) normalized.size = attachment.size;
  if (attachment.storageKind === 'template') normalized.storageKind = 'template';
  return normalized;
}

function normalizeTaskAttachments(attachments) {
  return (attachments || [])
    .map(normalizeTaskAttachment)
    .filter(Boolean);
}

function normalizeSubtasks(subtasks) {
  if (!Array.isArray(subtasks)) return [];
  return subtasks.map((item) => {
    if (!item || typeof item !== 'object') return null;
    const text = typeof item.text === 'string' ? item.text.trim() : '';
    if (!text) return null;
    return {
      id: typeof item.id === 'string' && item.id ? item.id : crypto.randomUUID(),
      text,
      done: !!item.done,
    };
  }).filter(Boolean);
}

function applyTaskBillableFields(normalized, task) {
  if (!task?.hourlyRateEnabled) return normalized;
  normalized.hourlyRateEnabled = true;
  normalized.hourlyRate = parseHourlyRate(task.hourlyRate);
  normalized.billableRoundMinutes = normalizeBillableRoundMinutes(task.billableRoundMinutes);
  normalized.billableRoundScope = normalizeBillableRoundScope(task.billableRoundScope);
  return normalized;
}

function applyTaskDetailFields(normalized, task) {
  normalized.notes = typeof task.notes === 'string' ? task.notes : '';
  const attachments = normalizeTaskAttachments(task.attachments);
  if (attachments.length > 0) normalized.attachments = attachments;
  const subtasks = normalizeSubtasks(task?.subtasks);
  if (subtasks.length) normalized.subtasks = subtasks;
  applyTaskBillableFields(normalized, task);
  return normalized;
}

function applyTaskCreatedAt(normalized, task) {
  if (typeof task?.createdAt === 'number' && Number.isFinite(task.createdAt)) {
    normalized.createdAt = task.createdAt;
  }
  return normalized;
}

function taskHasNotes(task) {
  return typeof task.notes === 'string' && task.notes.trim().length > 0;
}

function taskSubtaskIconSvg() {
  return `<svg class="task-subtask-icon" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.15" y="1" width="9.7" height="4.15" rx="1.15"/><path d="M7.2 4.85h1.6v2.15H12.1c.55 0 1 .45 1 1V9.85h-1.6V8.2H4.5v1.65H2.9V8c0-.55.45-1 1-1h3.3V4.85z"/><rect x="1.15" y="9.4" width="5.5" height="4.15" rx="1.15"/><rect x="9.35" y="9.4" width="5.5" height="4.15" rx="1.15"/></svg>`;
}

function taskSubtaskBadgeHtml(task) {
  const subtasks = visibleTaskSubtasks(task);
  if (!subtasks.length) return '';
  const remaining = subtasks.filter((item) => !item.done).length;
  const label = remaining === 0
    ? 'All subtasks done'
    : remaining === 1
      ? '1 subtask left'
      : `${remaining} subtasks left`;
  return `<span class="task-subtask-badge" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">(${remaining})</span>`;
}

function normalizeSessionTask(task) {
  const normalized = {
    text: task.text || '',
    completed: !!task.completed,
    limitMs: task.limitMs ?? null,
    windowStartMinutes: normalizeTaskWindowStart(task),
    durationMs: task.durationMs ?? null,
    elapsedMs: task.elapsedMs ?? 0,
    taskOvertimeMode: !!task.taskOvertimeMode,
    skipped: !!task.skipped,
  };
  if (task.sourceSessionId) {
    normalized.sourceSessionId = task.sourceSessionId;
    normalized.sourceSessionName = task.sourceSessionName || 'Session';
  }
  if (task.billableDurationMs != null) {
    normalized.billableDurationMs = task.billableDurationMs;
  }
  if (task.historyRecorded) {
    normalized.historyRecorded = true;
  }
  applyGanttColorFields(normalized, task);
  if (task.freeTime) normalized.freeTime = true;
  if (task.startedEarly) normalized.startedEarly = true;
  const scheduledDate = scheduledDateForTask(task, normalized.windowStartMinutes);
  if (scheduledDate) normalized.scheduledDate = scheduledDate;
  applyTaskCreatedAt(normalized, task);
  return applyTaskDetailFields(normalized, task);
}

function normalizeBraindumpTask(task) {
  const windowStartMinutes = normalizeTaskWindowStart(task);
  const normalized = applyTaskDetailFields(applyTaskCreatedAt({
    text: task.text || '',
    limitMs: task.limitMs ?? null,
    windowStartMinutes,
  }, task), task);
  if (task.completed) {
    normalized.completed = true;
    normalized.durationMs = task.durationMs ?? null;
  }
  if (task.historyRecorded) normalized.historyRecorded = true;
  if (task.billableDurationMs != null) normalized.billableDurationMs = task.billableDurationMs;
  const scheduledDate = scheduledDateForTask(task, windowStartMinutes);
  if (scheduledDate) normalized.scheduledDate = scheduledDate;
  applyGanttColorFields(normalized, task);
  return normalized;
}

function withoutCompletionFields(task) {
  if (!task) return task;
  delete task.completed;
  delete task.durationMs;
  delete task.historyRecorded;
  delete task.billableDurationMs;
  return task;
}

function parseHourlyRate(value) {
  if (value == null || value === '') return null;
  const parsed = typeof value === 'number'
    ? value
    : parseFloat(String(value).replace(/[$,\s]/g, ''));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function formatHourlyRateField(rate) {
  if (rate == null || !Number.isFinite(rate)) return '';
  return String(rate);
}

const BILLABLE_ROUND_OPTIONS = [10, 15, 20, 30];

function normalizeBillableRoundMinutes(value) {
  if (value == null || value === '' || value === 0) return null;
  const parsed = Number(value);
  return BILLABLE_ROUND_OPTIONS.includes(parsed) ? parsed : null;
}

function normalizeBillableRoundScope(value) {
  return value === 'task' ? 'task' : 'session';
}

function roundUpBillableMs(ms, roundMinutes) {
  if (!roundMinutes || ms <= 0) return ms;
  const intervalMs = roundMinutes * 60000;
  return Math.ceil(ms / intervalMs) * intervalMs;
}

function calculateBillableEarnings(durationMs, rate, roundMinutes) {
  if (!rate || durationMs == null || durationMs <= 0) return 0;
  const ms = roundUpBillableMs(durationMs, roundMinutes);
  return (ms / 3600000) * rate;
}

function calculateBillableEarningsFromMs(ms, rate) {
  if (!rate || ms == null || ms <= 0) return 0;
  return (ms / 3600000) * rate;
}

function entryHasBillableTasks(entry) {
  return (entry?.tasks || []).some(
    (task) => task.hourlyRateEnabled && task.hourlyRate && task.durationMs > 0,
  );
}

function getTaskBillableDurationMs(task, durationMs, roundMinutes, roundScope) {
  if (!durationMs || durationMs <= 0) return null;
  if (roundScope === 'task') {
    if (task.billableDurationMs != null) return task.billableDurationMs;
    if (roundMinutes) return roundUpBillableMs(durationMs, roundMinutes);
    return durationMs;
  }
  return roundUpBillableMs(durationMs, roundMinutes);
}

function normalizeTaskWindowStart(task) {
  const start = normalizeWindowMinutes(task?.windowStartMinutes);
  if (start == null || !(task?.limitMs > 0)) return null;
  return start;
}

function todayDateKey(from = new Date()) {
  const date = from instanceof Date ? from : new Date(from);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isDateKey(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function parseDateKey(key) {
  if (!isDateKey(key)) return null;
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function addDateKeys(key, days) {
  const date = parseDateKey(key);
  if (!date) return todayDateKey();
  date.setDate(date.getDate() + days);
  return todayDateKey(date);
}

function normalizeWeekStartsOn(value) {
  const day = Number(value);
  return Number.isInteger(day) && day >= 0 && day <= 6 ? day : 0;
}

function normalizeHiddenWeekdays(value) {
  if (!Array.isArray(value)) return [];
  const days = [...new Set(value.map((day) => Number(day)).filter((day) => Number.isInteger(day) && day >= 0 && day <= 6))];
  return days.length >= 7 ? [] : days.sort((a, b) => a - b);
}

function normalizeScheduleDayCount(value) {
  const count = Number(value);
  return count === 3 || count === 10 ? count : 7;
}

function scheduleDayCount() {
  return normalizeScheduleDayCount(state.scheduleDayCount);
}

function scheduleWindowUsesWeekStart() {
  return scheduleDayCount() === 7;
}

function weekStartDateKey(key) {
  const date = parseDateKey(key) || new Date();
  const start = normalizeWeekStartsOn(state.weekStartsOn);
  const delta = (date.getDay() - start + 7) % 7;
  date.setDate(date.getDate() - delta);
  return todayDateKey(date);
}

function scheduleWindowStartForDate(key) {
  const dateKey = isDateKey(key) ? key : todayDateKey();
  return scheduleWindowUsesWeekStart() ? weekStartDateKey(dateKey) : dateKey;
}

function currentScheduleWindowStartKey() {
  return ganttWeekStartKey || scheduleWindowStartForDate(todayDateKey());
}

function formatWeekdayLabel(key) {
  const date = parseDateKey(key);
  if (!date) return '';
  const weekday = date.toLocaleDateString(undefined, { weekday: 'short' });
  return `${weekday} ${date.getDate()}`;
}

function formatWeekRangeLabel(startKey) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(addDateKeys(startKey, scheduleDayCount() - 1));
  if (!start || !end) return '';
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const startLabel = start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const endLabel = end.toLocaleDateString(undefined, sameMonth
    ? { day: 'numeric' }
    : { month: 'short', day: 'numeric' });
  return `${startLabel} – ${endLabel}`;
}

function taskIsScheduled(task) {
  return task?.windowStartMinutes != null && task.limitMs > 0;
}

function scheduledDateForTask(task, windowStart) {
  if (task?.freeTime) return null;
  if (windowStart == null || !(task?.limitMs > 0)) return null;
  if (isDateKey(task?.scheduledDate)) return task.scheduledDate;
  return todayDateKey();
}

function clearTaskSchedule(task) {
  if (!task) return;
  task.windowStartMinutes = null;
  task.scheduledDate = null;
}

function taskScheduledOnDate(task, date, now = Date.now()) {
  if (!taskIsScheduled(task)) return false;
  if (!isDateKey(task.scheduledDate)) return date === todayDateKey(new Date(now));
  return task.scheduledDate === date;
}

const GANTT_SNAP_MINUTES = 5;

const GANTT_COLORS = [
  { id: 'peach', name: 'Peach', value: '#FF7A3D' },
  { id: 'gold', name: 'Gold', value: '#FFC21A' },
  { id: 'lime', name: 'Lime', value: '#A6EF2A' },
  { id: 'mint', name: 'Mint', value: '#2ED9A8' },
  { id: 'sky', name: 'Sky', value: '#3AA8FF' },
  { id: 'lilac', name: 'Lilac', value: '#B07CFF' },
  { id: 'pink', name: 'Pink', value: '#FF4D8D' },
  { id: 'coral', name: 'Coral', value: '#FF5A4F' },
  { id: 'gray', name: 'Gray', value: '#B8BEC8' },
];

function normalizeGanttHex(value) {
  const raw = String(value || '').trim();
  const short = raw.match(/^#?([0-9a-fA-F]{3})$/);
  if (short) {
    const [red, green, blue] = short[1].split('');
    return `#${red}${red}${green}${green}${blue}${blue}`.toUpperCase();
  }
  const match = raw.match(/^#?([0-9a-fA-F]{6})$/);
  return match ? `#${match[1].toUpperCase()}` : null;
}

function normalizeGanttColor(value) {
  if (GANTT_COLORS.some((color) => color.id === value)) return value;
  return normalizeGanttHex(value);
}

function ganttColorValue(id) {
  const preset = GANTT_COLORS.find((color) => color.id === id);
  if (preset) return preset.value;
  return normalizeGanttHex(id) || GANTT_COLORS[0].value;
}

function ganttColorLuminance(color) {
  const hex = normalizeGanttHex(color);
  if (!hex) return 1;
  const value = parseInt(hex.slice(1), 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => {
    const scaled = channel / 255;
    return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
  });
  return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
}

function ganttFillNeedsLightText(color) {
  const luminance = ganttColorLuminance(color);
  const darkText = 0.0069;
  const onDark = (luminance + 0.05) / (darkText + 0.05);
  const onLight = 1.05 / (luminance + 0.05);
  return onLight > onDark;
}

function normalizeRecentGanttColors(list) {
  const seen = new Set(GANTT_COLORS.map((color) => color.value.toUpperCase()));
  const recent = [];
  (Array.isArray(list) ? list : []).forEach((item) => {
    const hex = normalizeGanttHex(item);
    if (!hex || seen.has(hex)) return;
    seen.add(hex);
    recent.push(hex);
  });
  return recent.slice(0, 6);
}

function rememberRecentGanttColor(value) {
  const hex = normalizeGanttHex(value);
  if (!hex || GANTT_COLORS.some((color) => color.value.toUpperCase() === hex)) return false;
  const next = normalizeRecentGanttColors([hex, ...(state.recentGanttColors || [])]);
  const changed = next.join() !== (state.recentGanttColors || []).join();
  state.recentGanttColors = next;
  return changed;
}

function ganttColorOptionsMarkup(current) {
  const swatch = (color) => `
    <button
      type="button"
      class="gantt-color-swatch${color.id === current ? ' gantt-color-swatch--current' : ''}"
      data-gantt-color="${escapeHtml(color.id)}"
      style="background:${color.value}"
      title="${escapeHtml(color.name)}"
      aria-label="${escapeHtml(color.name)}"
    ></button>
  `;
  const swatches = GANTT_COLORS.map(swatch).join('');
  const recent = normalizeRecentGanttColors(state.recentGanttColors)
    .map((hex) => swatch({ id: hex, name: hex, value: hex }))
    .join('');
  const hexValue = current ? ganttColorValue(current) : '';
  return `
    <div class="gantt-color-swatches">${swatches}</div>
    <div class="gantt-color-swatches">${recent}<button type="button" class="gantt-color-swatch gantt-color-add" data-gantt-color-add aria-label="Add color" title="Add color">+</button></div>
    <form class="gantt-color-hex" data-gantt-hex-form>
      <input class="gantt-color-hex-input" type="text" maxlength="7" spellcheck="false" autocomplete="off" placeholder="#HEX" aria-label="Hex color" title="Type a hex color and press Enter" value="${escapeHtml(hexValue)}" />
    </form>
  `;
}

function openGanttCustomColorPicker(target) {
  const input = document.getElementById('gantt-custom-color');
  if (!input) return;
  let current = null;
  if (target === 'side') {
    if (!sideEventMenuId) return;
    input.dataset.target = 'side';
    input.dataset.sideId = sideEventMenuId;
    current = ganttColorValue(sideEventById(sideEventMenuId)?.ganttColor || 'gray');
  } else {
    if (ganttColorTaskIndex == null) return;
    input.dataset.target = 'task';
    input.dataset.taskIndex = String(ganttColorTaskIndex);
    current = taskScheduleColor(ganttEntryByIndex(ganttColorTaskIndex)?.task);
  }
  const hex = normalizeGanttHex(current);
  if (hex) input.value = hex.toLowerCase();
  input.click();
}

function bindGanttHexForm(menu, apply) {
  menu?.addEventListener('input', (event) => {
    if (event.target.matches('.gantt-color-hex-input')) event.target.classList.remove('is-invalid');
  });
  menu?.addEventListener('submit', (event) => {
    if (!event.target.matches('[data-gantt-hex-form]')) return;
    event.preventDefault();
    const input = event.target.querySelector('.gantt-color-hex-input');
    const hex = normalizeGanttHex(input?.value);
    if (!hex) {
      input?.classList.add('is-invalid');
      input?.focus();
      return;
    }
    apply(hex);
  });
}

function applyGanttColorFields(normalized, task) {
  const ganttColor = normalizeGanttColor(task?.ganttColor);
  if (ganttColor) normalized.ganttColor = ganttColor;
  if (task?.ganttColorCustom && ganttColor) normalized.ganttColorCustom = true;
}

const WEEKDAY_COLORS = [
  '#B07CFF',
  '#3AA8FF',
  '#2ED9A8',
  '#A6EF2A',
  '#FFC21A',
  '#FF7A3D',
  '#FF4D8D',
];

function weekdayColorValue(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return null;
  return WEEKDAY_COLORS[date.getDay()] || null;
}

function taskScheduleColor(task, dateKey) {
  if (task?.ganttColorCustom && normalizeGanttColor(task.ganttColor)) {
    return ganttColorValue(task.ganttColor);
  }
  return weekdayColorValue(dateKey || task?.scheduledDate) || ganttColorValue(task?.ganttColor);
}

function sprintTaskColorsActive() {
  return isLabsFeatureEnabled('scheduler') && !!state.designSprintShowColors;
}

function sprintTaskColorValue(task) {
  if (!sprintTaskColorsActive()) return '';
  if (task?.ganttColorCustom && normalizeGanttColor(task.ganttColor)) {
    return ganttColorValue(task.ganttColor);
  }
  return weekdayColorValue(task?.scheduledDate) || 'var(--accent)';
}

function sprintTaskColorStyle(task) {
  const color = sprintTaskColorValue(task);
  return color ? `--sprint-task-color:${color};` : '';
}

function applySprintTaskColor(segment, task) {
  const color = sprintTaskColorValue(task);
  if (color) segment.style.setProperty('--sprint-task-color', color);
  else segment.style.removeProperty('--sprint-task-color');
}

function pickGanttColor(previousId, used) {
  const unused = GANTT_COLORS.filter((color) => color.id !== previousId && !used.has(color.id));
  const pool = unused.length
    ? unused
    : GANTT_COLORS.filter((color) => color.id !== previousId);
  const choice = pool[Math.floor(Math.random() * pool.length)] || GANTT_COLORS[0];
  return choice.id;
}

function assignGanttColors(tasks) {
  const used = new Set();
  let previous = null;
  let changed = false;
  tasks.forEach((task) => {
    const current = normalizeGanttColor(task.ganttColor);
    if (current) {
      if (task.ganttColor !== current) {
        task.ganttColor = current;
        changed = true;
      }
      used.add(current);
      previous = current;
      return;
    }
    const color = pickGanttColor(previous, used);
    task.ganttColor = color;
    used.add(color);
    previous = color;
    changed = true;
  });
  return changed;
}

function windowSpanMinutes(session) {
  const ms = getSessionWindowDurationMs(session);
  return ms ? Math.round(ms / 60000) : 0;
}

function offsetInSession(session, clockMinutes) {
  const span = windowSpanMinutes(session);
  if (!span || clockMinutes == null) return null;
  return (clockMinutes - session.windowStartMinutes + 1440) % 1440;
}

function clockFromOffset(session, offsetMinutes) {
  return (session.windowStartMinutes + offsetMinutes) % 1440;
}

function fitTaskInSessionWindow(session, startMinutes, limitMs) {
  const span = windowSpanMinutes(session);
  if (!span || startMinutes == null || !limitMs) {
    return { windowStartMinutes: null, limitMs: limitMs || null };
  }
  let dur = Math.max(1, Math.round(limitMs / 60000));
  if (dur > span) dur = span;
  let offset = offsetInSession(session, startMinutes);
  if (offset + dur > span) offset = Math.max(0, span - dur);
  if (offset < 0) offset = 0;
  return {
    windowStartMinutes: clockFromOffset(session, offset),
    limitMs: dur * 60000,
  };
}

function applyFreeDayEstimate(task, limitMs, chain) {
  const timeline = chain?.timeline || { start: 0, span: 24 * 60, hasWindow: false };
  const tasks = chain?.tasks || [task];
  const minutes = Math.max(1, Math.round(limitMs / 60000));
  const start = timelineOffset(timeline, task.windowStartMinutes);
  if (start == null || start >= timeline.span) {
    task.limitMs = Math.min(minutes, timeline.span) * 60000;
    return;
  }
  const next = tasks
    .filter((item) => item !== task && taskOffsetOnTimeline(item, timeline) != null)
    .map((item) => timelineOffset(timeline, item.windowStartMinutes))
    .filter((offset) => offset > start)
    .sort((a, b) => a - b)[0];
  const roomEnd = next == null ? timeline.span : next;
  const room = Math.max(1, roomEnd - start);
  task.limitMs = Math.min(minutes, room) * 60000;
}

function applyTaskEstimate(task, limitMs, session) {
  const chain = chainForTask(task);
  if (!limitMs) {
    task.limitMs = null;
    clearTaskSchedule(task);
    return;
  }
  const placed = task.windowStartMinutes != null && task.limitMs > 0;
  if (!placed) {
    task.limitMs = limitMs;
    clearTaskSchedule(task);
    task.limitMs = limitMs;
    return;
  }
  if (isGanttWeekView()) {
    task.limitMs = limitMs;
    return;
  }
  applyFreeDayEstimate(task, limitMs, chain || { timeline: getPlacementTimeline(session), tasks: [task] });
}

function sessionForTaskPlacement(listId, task) {
  if (listId === 'session') return getSessionWithWindow(task?.sourceSessionId);
  if (isPlannedList(listId)) return getPlannedSession(getPlannedSessionIdFromListId(listId));
  return null;
}

function clampTasksToSessionWindow(session) {
  if (!session) return;
  const planned = getPlannedSession(session.id)?.tasks || [];
  const queued = state.sessionTasks.filter((task) => task.sourceSessionId === session.id);
  const openQueued = queued.filter((task) => !task.freeTime);
  if (session.windowStartMinutes == null || session.windowEndMinutes == null || session.windowStartMinutes === session.windowEndMinutes) {
    return;
  }
  const timeline = getPlacementTimeline(session);
  const groups = new Map();
  [...planned, ...openQueued].forEach((task) => {
    if (!taskIsScheduled(task)) return;
    const date = isDateKey(task.scheduledDate) ? task.scheduledDate : todayDateKey();
    if (!groups.has(date)) groups.set(date, []);
    groups.get(date).push(task);
  });
  groups.forEach((tasks) => resolveFreeDayPlacements(tasks, timeline));
}

function msUntilScheduledEnd(task, now = Date.now()) {
  if (task?.windowStartMinutes == null || !(task.limitMs > 0)) return null;
  if (isDateKey(task.scheduledDate) && task.scheduledDate !== todayDateKey(new Date(now))) return null;
  const dayMs = 24 * 60 * 60 * 1000;
  const date = new Date(now);
  const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const nowMs = now - midnight;
  const start = task.windowStartMinutes * 60 * 1000;
  const end = start + task.limitMs;
  if (end <= dayMs) {
    if (nowMs >= end) return 0;
    return end - nowMs;
  }
  const morningEnd = end - dayMs;
  if (nowMs >= start) return end - nowMs;
  if (nowMs < morningEnd) return morningEnd - nowMs;
  const sinceEnd = nowMs - morningEnd;
  const untilStart = start - nowMs;
  if (sinceEnd <= untilStart) return 0;
  return end - nowMs;
}

function taskWindowContainsNow(task, now = Date.now()) {
  if (task?.windowStartMinutes == null || !(task.limitMs > 0)) return false;
  if (isDateKey(task.scheduledDate) && task.scheduledDate !== todayDateKey(new Date(now))) return false;
  const dayMs = 24 * 60 * 60 * 1000;
  const date = new Date(now);
  const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const nowMs = now - midnight;
  const start = task.windowStartMinutes * 60 * 1000;
  const end = start + task.limitMs;
  if (end <= dayMs) return nowMs >= start && nowMs < end;
  const morningEnd = end - dayMs;
  return nowMs >= start || nowMs < morningEnd;
}

function taskWindowLabel(task, session) {
  if (task?.windowStartMinutes == null || !(task.limitMs > 0)) return '';
  const timeline = getPlacementTimeline(session);
  const dur = Math.max(1, Math.round(task.limitMs / 60000));
  const offset = timelineOffset(timeline, task.windowStartMinutes);
  if (offset == null) return '';
  const end = timelineClock(timeline, offset + dur);
  return `${formatClockMinutes(task.windowStartMinutes)}–${formatClockMinutes(end)}`;
}

function normalizeWindowMinutes(value) {
  if (value == null || value === '') return null;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 1439) return null;
  return parsed;
}

function normalizeSessionWindow(session) {
  const start = normalizeWindowMinutes(session?.windowStartMinutes);
  const end = normalizeWindowMinutes(session?.windowEndMinutes);
  if (start == null || end == null || start === end) {
    return { windowStartMinutes: null, windowEndMinutes: null };
  }
  return { windowStartMinutes: start, windowEndMinutes: end };
}

function getSessionWindowDurationMs(session) {
  const start = session?.windowStartMinutes;
  const end = session?.windowEndMinutes;
  if (start == null || end == null || start === end) return null;
  let minutes = end - start;
  if (minutes < 0) minutes += 24 * 60;
  return minutes * 60000;
}

function parseWindowField(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) return { empty: true, minutes: null };
  const clock = parseClockTime(trimmed);
  if (!clock) return { empty: false, minutes: null };
  return { empty: false, minutes: clock.hour * 60 + clock.minute };
}

function normalizePlannedSession(session) {
  const id = session.id || BRAINDUMP_SESSION_ID;
  const windowMinutes = normalizeSessionWindow(session);
  return {
    id,
    name: id === CALENDAR_SESSION_ID ? CALENDAR_SESSION_NAME : (session.name || 'Session'),
    tasks: (session.tasks || []).map(normalizeBraindumpTask),
    hourlyRateEnabled: !!session.hourlyRateEnabled,
    hourlyRate: parseHourlyRate(session.hourlyRate),
    billableRoundMinutes: normalizeBillableRoundMinutes(session.billableRoundMinutes),
    billableRoundScope: normalizeBillableRoundScope(session.billableRoundScope),
    windowStartMinutes: windowMinutes.windowStartMinutes,
    windowEndMinutes: windowMinutes.windowEndMinutes,
    pinned: !!session.pinned && !isReservedPlannedSession(id),
    savedForLater: !!session.savedForLater && !isReservedPlannedSession(id),
  };
}

function normalizeArchivedPlannedSession(session) {
  const normalized = normalizePlannedSession(session);
  return {
    ...normalized,
    archivedAt: session.archivedAt || Date.now(),
  };
}

function normalizeQuickStartRateSettings(settings) {
  const source = settings && typeof settings === 'object' ? settings : {};
  return {
    hourlyRateEnabled: !!source.hourlyRateEnabled,
    hourlyRate: parseHourlyRate(source.hourlyRate),
    billableRoundMinutes: normalizeBillableRoundMinutes(source.billableRoundMinutes),
    billableRoundScope: normalizeBillableRoundScope(source.billableRoundScope),
  };
}

function createQuickStartBillableDraft() {
  const settings = normalizeQuickStartRateSettings(state.quickStartRateSettings);
  applyProfileBillableDefaults(settings);
  return {
    id: QUICK_START_SESSION_ID,
    name: QUICK_START_DEFAULT_NAME,
    hourlyRateEnabled: settings.hourlyRateEnabled,
    hourlyRate: settings.hourlyRate,
    billableRoundMinutes: settings.billableRoundMinutes,
    billableRoundScope: settings.billableRoundScope,
  };
}

function getBillableModalTarget() {
  if (pendingBillableSessionId === QUICK_START_SESSION_ID && quickStartBillableDraft) {
    return quickStartBillableDraft;
  }
  return getPlannedSession(pendingBillableSessionId);
}

function normalizeSessionListFilter(value) {
  if (isBuiltInSessionListFilter(value)) return value;
  if (getCustomSessionFilter(value)) return value;
  return 'all';
}

function isBuiltInSessionListFilter(value) {
  return SESSION_LIST_FILTERS.includes(value);
}

function getCustomSessionFilter(id) {
  return state.sessionListFilters.find((filter) => filter.id === id) || null;
}

function normalizeCustomSessionFilterType(value) {
  if (CUSTOM_SESSION_FILTER_TYPES.includes(value)) return value;
  return 'include';
}

function isMembershipSessionFilterType(type) {
  return CUSTOM_SESSION_FILTER_MEMBERSHIP_TYPES.has(type);
}

function normalizeCustomSessionFilterPhrase(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeCustomSessionFilter(filter) {
  const now = Date.now();
  const type = normalizeCustomSessionFilterType(filter?.type);
  const rawIds = Array.isArray(filter?.sessionIds) ? filter.sessionIds : [];
  const sessionIds = isMembershipSessionFilterType(type)
    ? [...new Set(rawIds.filter((id) => typeof id === 'string' && getPlannedSession(id)))]
    : [];
  const phrase = isMembershipSessionFilterType(type)
    ? ''
    : normalizeCustomSessionFilterPhrase(filter?.phrase);
  return {
    id: filter?.id || crypto.randomUUID(),
    name: normalizeTemplateName(filter?.name) || 'Custom filter',
    type,
    sessionIds,
    phrase,
    createdAt: filter?.createdAt || now,
    updatedAt: filter?.updatedAt || filter?.createdAt || now,
  };
}

function sessionNameMatchesFilterPhrase(sessionName, phrase, type) {
  const name = (sessionName || '').trim().toLowerCase();
  const needle = (phrase || '').trim().toLowerCase();
  if (!needle) return false;
  if (type === 'exact') return name === needle;
  if (type === 'contains') return name.includes(needle);
  if (type === 'notContains') return !name.includes(needle);
  return false;
}

function isReservedPlannedSession(sessionId) {
  return sessionId === BRAINDUMP_SESSION_ID || sessionId === CALENDAR_SESSION_ID;
}

function isSessionSavedForLater(session) {
  return !!session?.savedForLater && !isReservedPlannedSession(session.id);
}

function withoutSavedForLater(sessions) {
  return sessions.filter((session) => session && !isSessionSavedForLater(session));
}

function getSavedForLaterSessions() {
  return state.plannedSessions.filter((session) => isSessionSavedForLater(session));
}

function getSessionsForCustomFilter(filter) {
  if (!filter) return [];

  if (isMembershipSessionFilterType(filter.type)) {
    const selected = new Set(filter.sessionIds);
    if (filter.type === 'include') {
      return withoutSavedForLater(filter.sessionIds.map((id) => getPlannedSession(id)).filter(Boolean));
    }
    return withoutSavedForLater(state.plannedSessions.filter((session) => !selected.has(session.id)));
  }

  return withoutSavedForLater(state.plannedSessions.filter((session) => (
    sessionNameMatchesFilterPhrase(session.name, filter.phrase, filter.type)
  )));
}

function normalizePinnedSessionListFilters(saved) {
  if (!Array.isArray(saved)) return [];
  const validIds = new Set(state.sessionListFilters.map((filter) => filter.id));
  const seen = new Set();
  return saved.filter((id) => {
    if (typeof id !== 'string' || !validIds.has(id) || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

function getPinnedSessionListFilters() {
  return state.pinnedSessionListFilters
    .map((id) => getCustomSessionFilter(id))
    .filter(Boolean);
}

function shouldShowPinnedSessionListFiltersSection() {
  return isLabsFeatureEnabled('pinnedFilters')
    && !isSessionFocusActive()
    && isBuiltInSessionListFilter(state.sessionListFilter)
    && getPinnedSessionListFilters().length > 0;
}

function isSessionListFilterPinned(filterId) {
  return state.pinnedSessionListFilters.includes(filterId);
}

function togglePinnedSessionListFilter(filterId) {
  if (!getCustomSessionFilter(filterId)) return;

  const index = state.pinnedSessionListFilters.indexOf(filterId);
  if (index >= 0) {
    state.pinnedSessionListFilters.splice(index, 1);
  } else {
    state.pinnedSessionListFilters.push(filterId);
  }

  persist();
  renderEditView();
  if (plannedSessionsFilterMenuOpen) {
    renderPlannedSessionsFilterMenuOptions();
  }
}

function removePinnedSessionListFilter(filterId) {
  const index = state.pinnedSessionListFilters.indexOf(filterId);
  if (index >= 0) {
    state.pinnedSessionListFilters.splice(index, 1);
  }
}

function applySessionListFilter(filterValue) {
  savedForLaterView = false;
  state.sessionListFilter = normalizeSessionListFilter(filterValue);
  closePlannedSessionsFilterMenu();
  updatePlannedSessionsFilterButtonState();
  persist();
  renderEditView();
}

function isBuiltInSessionFilterLabel(name) {
  const normalized = normalizeTemplateName(name).toLowerCase();
  if (!normalized) return false;
  return SESSION_LIST_FILTERS.some(
    (id) => SESSION_LIST_FILTER_LABELS[id].toLowerCase() === normalized,
  );
}

function isCustomSessionFilterNameTaken(name, excludeId = null) {
  const normalized = normalizeTemplateName(name);
  if (!normalized) return false;
  if (isBuiltInSessionFilterLabel(normalized)) return true;
  return state.sessionListFilters.some(
    (filter) => filter.id !== excludeId && templateNamesMatch(filter.name, normalized),
  );
}

function getPlannedSession(sessionId) {
  return state.plannedSessions.find((session) => session.id === sessionId) || null;
}

function getArchivedPlannedSession(sessionId) {
  return state.archivedPlannedSessions.find((session) => session.id === sessionId) || null;
}

function getPinnedPlannedSessions() {
  return state.plannedSessions.filter(
    (session) => !isReservedPlannedSession(session.id) && session.pinned && !isSessionSavedForLater(session),
  );
}

function getUnpinnedPlannedSessions() {
  return state.plannedSessions.filter(
    (session) => session.id === BRAINDUMP_SESSION_ID || !session.pinned,
  );
}

function getRecentPlannedSessionIds(limit = RECENT_SESSIONS_LIMIT) {
  const ids = [];
  const seen = new Set();
  state.sessionHistory.forEach((entry) => {
    const id = getHistoryEntrySourceSessionId(entry);
    if (seen.has(id)) return;
    const session = getPlannedSession(id);
    if (!session || isSessionSavedForLater(session)) return;
    seen.add(id);
    ids.push(id);
  });
  return ids.slice(0, limit);
}

function getRecentPlannedSessions() {
  return withoutSavedForLater(
    getRecentPlannedSessionIds()
      .map((id) => getPlannedSession(id))
      .filter(Boolean),
  );
}

function getFirstUnpinnedIndex() {
  for (let i = 0; i < state.plannedSessions.length; i += 1) {
    const session = state.plannedSessions[i];
    if (isReservedPlannedSession(session.id)) continue;
    if (!session.pinned) return i;
  }
  return state.plannedSessions.length;
}

function getFirstNonReservedPlannedIndex() {
  const index = state.plannedSessions.findIndex((session) => !isReservedPlannedSession(session.id));
  return index === -1 ? state.plannedSessions.length : index;
}

function normalizePlannedSessionOrder() {
  ensureBraindumpSession();
  absorbCalendarSessionIntoBraindump();
  const braindump = state.plannedSessions.find((session) => session.id === BRAINDUMP_SESSION_ID);
  const pinned = state.plannedSessions.filter(
    (session) => !isReservedPlannedSession(session.id) && session.pinned,
  );
  const unpinned = state.plannedSessions.filter(
    (session) => !isReservedPlannedSession(session.id) && !session.pinned,
  );
  state.plannedSessions = [
    ...(braindump ? [braindump] : []),
    ...pinned,
    ...unpinned,
  ];
}

function getActiveSessionListFilterHeading() {
  const filter = state.sessionListFilter;
  if (filter === 'all') return null;
  if (isBuiltInSessionListFilter(filter)) return SESSION_LIST_FILTER_LABELS[filter];
  return getCustomSessionFilter(filter)?.name || null;
}

function appendPlannedSessionsFilterHeading(container) {
  if (isSessionFocusActive()) return;

  const heading = getActiveSessionListFilterHeading();
  if (!heading) return;

  const label = document.createElement('div');
  label.className = 'planned-sessions-group-label';
  label.textContent = heading;
  container.appendChild(label);
}

function isSessionFocusActive() {
  return !!sessionFocusId;
}

function enterSessionFocus(sessionId) {
  if (!getPlannedSession(sessionId)) return;
  sessionFocusId = sessionId;
  state.expandedSessionIds.add(sessionId);
  renderEditView();
}

function exitSessionFocus() {
  if (!sessionFocusId) return;
  sessionFocusId = null;
  renderEditView();
}

function clearSessionFocusIfRemoved(sessionId) {
  if (sessionFocusId === sessionId) sessionFocusId = null;
}

function appendPlannedSessionsFocusBar(container) {
  if (!sessionFocusId) return;
  if (!getPlannedSession(sessionFocusId)) return;

  const bar = document.createElement('div');
  bar.className = 'planned-sessions-focus-bar';

  const exitBtn = document.createElement('button');
  exitBtn.type = 'button';
  exitBtn.className = 'planned-sessions-focus-exit-btn';
  exitBtn.textContent = 'Exit Session Focus';
  exitBtn.addEventListener('click', () => {
    exitSessionFocus();
  });

  bar.appendChild(exitBtn);
  container.appendChild(bar);
}

function renderPinnedSessionListFilterRow(filter) {
  const isActive = state.sessionListFilter === filter.id;
  const row = document.createElement('button');
  row.type = 'button';
  row.className = `pinned-session-filter${isActive ? ' pinned-session-filter--active' : ''}`;
  row.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  row.innerHTML = `
    <span class="pinned-session-filter-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
      </svg>
    </span>
    <span class="planned-session-name">${escapeHtml(filter.name)}</span>
  `;
  row.addEventListener('click', () => {
    applySessionListFilter(filter.id);
  });
  return row;
}

function appendPinnedSessionListFiltersSection(container, hasContentBelow) {
  if (!shouldShowPinnedSessionListFiltersSection()) return false;

  const filters = getPinnedSessionListFilters();
  if (filters.length === 0) return false;

  filters.forEach((filter) => {
    container.appendChild(renderPinnedSessionListFilterRow(filter));
  });

  if (hasContentBelow) {
    const divider = document.createElement('div');
    divider.className = 'planned-sessions-group-divider';
    divider.setAttribute('aria-hidden', 'true');
    container.appendChild(divider);
  }

  return true;
}

function getPlannedSessionsRenderPlan() {
  if (savedForLaterView && !sessionFocusId) {
    const saved = getSavedForLaterSessions();
    return {
      emptyMessage: saved.length === 0 ? 'No sessions saved for later.' : null,
      sections: saved.length > 0 ? [{
        label: null,
        sessions: saved,
        showDividerBefore: false,
        showDividerAfter: false,
      }] : [],
    };
  }

  if (sessionFocusId) {
    const session = getPlannedSession(sessionFocusId);
    if (!session) {
      sessionFocusId = null;
    } else {
      return {
        emptyMessage: null,
        sections: [{
          label: null,
          sessions: [session],
          showDividerBefore: false,
          showDividerAfter: false,
        }],
      };
    }
  }

  const filter = state.sessionListFilter;

  if (filter === 'pinned') {
    const pinned = getPinnedPlannedSessions();
    return {
      emptyMessage: pinned.length === 0 ? 'No pinned sessions.' : null,
      sections: pinned.length > 0 ? [{
        label: null,
        sessions: pinned,
        showDividerBefore: false,
        showDividerAfter: false,
      }] : [],
    };
  }

  if (filter === 'recent') {
    const recent = getRecentPlannedSessions();
    return {
      emptyMessage: recent.length === 0 ? 'No recent sessions.' : null,
      sections: recent.length > 0 ? [{ label: null, sessions: recent, showDividerAfter: false }] : [],
    };
  }

  if (!isBuiltInSessionListFilter(filter)) {
    const custom = getCustomSessionFilter(filter);
    if (custom) {
      const sessions = getSessionsForCustomFilter(custom);
      return {
        emptyMessage: sessions.length === 0 ? 'No sessions in this filter.' : null,
        sections: sessions.length > 0
          ? [{ label: null, sessions, showDividerAfter: false }]
          : [],
      };
    }
  }

  return { emptyMessage: null, sections: getDefaultPlannedSessionSections() };
}

function getDefaultPlannedSessionSections() {
  const pinned = getPinnedPlannedSessions();
  const braindump = state.plannedSessions.find((session) => session.id === BRAINDUMP_SESSION_ID);
  const unpinnedRest = state.plannedSessions.filter(
    (session) => !isReservedPlannedSession(session.id) && !session.pinned && !isSessionSavedForLater(session),
  );
  const sections = [];
  const hasBelowPinned = !!(braindump || unpinnedRest.length > 0);

  if (pinned.length > 0) {
    sections.push({
      label: 'Pinned',
      sessions: pinned,
      showDividerBefore: !shouldShowPinnedSessionListFiltersSection(),
      showDividerAfter: hasBelowPinned,
    });
  }
  if (braindump) {
    sections.push({ label: null, sessions: [braindump], showDividerAfter: false });
  }
  if (unpinnedRest.length > 0) {
    sections.push({ label: null, sessions: unpinnedRest, showDividerAfter: false });
  }

  return sections;
}

function syncSavedForLaterChrome() {
  const headings = [
    plannedSessionsHeading,
    ganttUnscheduled?.querySelector('.gantt-week-rail-heading'),
  ].filter(Boolean);
  headings.forEach((heading) => {
    heading.textContent = savedForLaterView ? 'Saved for Later' : 'Sessions:';
    heading.classList.toggle('section-label--saved-for-later', savedForLaterView);
  });
  const buttons = [
    plannedSessionsSavedBtn,
    ganttUnscheduled?.querySelector('.gantt-week-rail-saved-btn'),
  ].filter(Boolean);
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', savedForLaterView ? 'true' : 'false');
    button.classList.toggle('planned-sessions-saved-btn--active', savedForLaterView);
  });
}

let appToastTimer = null;

function showAppToast(message) {
  if (!appToast) return;
  if (appToastTimer) clearTimeout(appToastTimer);
  appToast.textContent = message;
  appToast.style.setProperty('--saved-for-later-toast-ms', `${SAVED_FOR_LATER_TOAST_MS}ms`);
  appToast.classList.remove('is-shown');
  appToast.setAttribute('aria-hidden', 'true');
  void appToast.offsetWidth;
  appToast.classList.add('is-shown');
  appToast.setAttribute('aria-hidden', 'false');
  appToastTimer = setTimeout(() => {
    appToastTimer = null;
    appToast.classList.remove('is-shown');
    appToast.setAttribute('aria-hidden', 'true');
  }, SAVED_FOR_LATER_TOAST_MS);
}

function showSavedForLaterToast() {
  if (!savedForLaterToast) return;
  if (savedForLaterToastTimer) clearTimeout(savedForLaterToastTimer);
  savedForLaterToast.style.setProperty('--saved-for-later-toast-ms', `${SAVED_FOR_LATER_TOAST_MS}ms`);
  savedForLaterToast.classList.remove('is-shown');
  savedForLaterToast.setAttribute('aria-hidden', 'true');
  void savedForLaterToast.offsetWidth;
  savedForLaterToast.classList.add('is-shown');
  savedForLaterToast.setAttribute('aria-hidden', 'false');
  savedForLaterToastTimer = setTimeout(() => {
    savedForLaterToastTimer = null;
    savedForLaterToast.classList.remove('is-shown');
    savedForLaterToast.setAttribute('aria-hidden', 'true');
  }, SAVED_FOR_LATER_TOAST_MS);
}

function setSavedForLaterView(open) {
  savedForLaterView = !!open;
  if (savedForLaterView) sessionFocusId = null;
  renderEditView();
}

function setSessionSavedForLater(sessionId, saved) {
  if (isReservedPlannedSession(sessionId)) return;
  const session = getPlannedSession(sessionId);
  if (!session) return;
  session.savedForLater = !!saved;
  if (session.savedForLater && sessionFocusId === sessionId) sessionFocusId = null;
  persist();
  renderEditView();
  if (session.savedForLater) showSavedForLaterToast();
}

function toggleSessionPin(sessionId) {
  if (isReservedPlannedSession(sessionId)) return;
  const fromIndex = getPlannedSessionIndex(sessionId);
  if (fromIndex < 0) return;

  const [session] = state.plannedSessions.splice(fromIndex, 1);
  session.pinned = !session.pinned;

  if (session.pinned) {
    const insertAt = getFirstUnpinnedIndex();
    state.plannedSessions.splice(insertAt, 0, session);
  } else {
    const insertAt = getFirstUnpinnedIndex();
    state.plannedSessions.splice(insertAt, 0, session);
  }

  persist();
  renderEditView();
}

function canReorderPlannedSessions() {
  if (savedForLaterView || isSessionFocusActive()) return false;
  if (!isBuiltInSessionListFilter(state.sessionListFilter)) return false;
  return state.sessionListFilter === 'all' || state.sessionListFilter === 'pinned';
}

function normalizeListTemplate(template) {
  const now = Date.now();
  return {
    id: template.id || crypto.randomUUID(),
    name: template.name || 'List template',
    tasks: (template.tasks || []).map((task) => {
      const normalized = normalizeBraindumpTask(task);
      delete normalized.scheduledDate;
      if (normalized.subtasks) {
        normalized.subtasks = normalized.subtasks.map((item) => ({ ...item, done: false }));
      }
      return normalized;
    }),
    createdAt: template.createdAt || now,
    updatedAt: template.updatedAt || template.createdAt || now,
  };
}

function normalizeTemplateName(name) {
  return (name || '').trim();
}

function templateNamesMatch(a, b) {
  return normalizeTemplateName(a).toLowerCase() === normalizeTemplateName(b).toLowerCase();
}

function isListTemplateNameTaken(name, excludeId = null) {
  const normalized = normalizeTemplateName(name);
  if (!normalized) return false;
  return state.listTemplates.some(
    (template) => template.id !== excludeId && templateNamesMatch(template.name, normalized),
  );
}

const SHORTCUTS_STORAGE_KEY = 'supaslash.keyboardShortcuts';

const SHORTCUT_CATALOG = [
  { id: 'newSession', label: 'Create new session', context: 'editGlobal', binding: { key: 'n', command: true } },
  { id: 'quickStart', label: 'Quick Start session (Labs)', context: 'editGlobal', binding: { key: 'q' } },
  { id: 'quickStartAddTask', label: 'Add next task in Quick Start modal', context: 'quickStart', binding: { key: 'Enter' } },
  { id: 'quickStartStart', label: 'Start session from Quick Start modal', context: 'quickStart', binding: { key: 'Enter', shift: true } },
  { id: 'templateTrigger', label: 'Insert task or list template (from New Task input)', context: 'templateChar', character: true, suffix: 'then pick', binding: { key: '/' } },
  { id: 'templateNav', label: 'Navigate template suggestions', readOnly: true, keys: ['↑', '↓', 'Enter'] },
  { id: 'addTask', label: 'Add task to session (from New Task input)', context: 'newTask', binding: { key: 'Enter' } },
  { id: 'addToQueue', label: 'Add task to Queue (from New Task input)', context: 'newTask', binding: { key: 'Enter', command: true } },
  { id: 'sendAllToQueue', label: 'Send all tasks from focused session to Queue', context: 'editGlobal', binding: { key: 'Enter', command: true, shift: true } },
  { id: 'startSession', label: 'Start Session', context: 'editGlobal', binding: { key: 'Enter', shift: true } },
  { id: 'toggleSelection', label: 'Toggle task selection', readOnly: true, keys: ['⌘ Click'] },
  { id: 'selectRange', label: 'Select task range', readOnly: true, keys: ['⇧ Click'] },
  { id: 'deleteSelected', label: 'Delete selected tasks', context: 'editGlobal', binding: { key: 'Delete' } },
  { id: 'undo', label: 'Undo last action', context: 'editGlobal', binding: { key: 'z', command: true } },
  { id: 'redo', label: 'Redo last action', context: 'editGlobal', binding: { key: 'z', command: true, shift: true } },
  { id: 'renameTask', label: 'Rename task', readOnly: true, keys: ['Double-click'] },
  { id: 'closeDialogs', label: 'Close menus and dialogs', readOnly: true, keys: ['Escape'] },
  { id: 'reorderTasks', label: 'Reorder tasks', readOnly: true, keys: ['Drag'] },
  { id: 'sprintMenu', label: 'Open or close the timer menu', context: 'sprintGlobal', global: true, acceleratorId: 'menu', binding: { key: 'm', ctrl: true, alt: true } },
  { id: 'sprintScheduler', label: 'Open or close the scheduler', context: 'sprintGlobal', global: true, acceleratorId: 'scheduler', binding: { key: 's', ctrl: true, alt: true } },
  { id: 'schedulerZoomIn', label: 'Zoom in on the scheduler', readOnly: true, keys: ['⌘ +'] },
  { id: 'schedulerZoomOut', label: 'Zoom out on the scheduler', readOnly: true, keys: ['⌘ −'] },
  { id: 'schedulerZoomReset', label: 'Reset scheduler zoom', readOnly: true, keys: ['⌘ 0'] },
  { id: 'sprintFullscreen', label: 'Toggle fullscreen', context: 'sprintGlobal', global: true, acceleratorId: 'fullscreen', binding: { key: 'f', ctrl: true, alt: true } },
  { id: 'sprintPause', label: 'Pause and play', context: 'sprintGlobal', global: true, acceleratorId: 'pause', binding: { key: 'p', ctrl: true, alt: true } },
  { id: 'sprintPrevTask', label: 'Previous unfinished task', context: 'sprintGlobal', global: true, acceleratorId: 'taskPrev', binding: { key: 'ArrowLeft', ctrl: true, alt: true } },
  { id: 'sprintNextTask', label: 'Next unfinished task', context: 'sprintGlobal', global: true, acceleratorId: 'taskNext', binding: { key: 'ArrowRight', ctrl: true, alt: true } },
  { id: 'sprintDashboard', label: 'Go to dashboard', context: 'sprintGlobal', global: true, acceleratorId: 'dashboard', binding: { key: 'd', ctrl: true, alt: true } },
  { id: 'sprintComplete', label: 'Complete current task', context: 'sprintGlobal', global: true, acceleratorId: 'complete', binding: { key: 'c', ctrl: true, alt: true } },
];

const ACCELERATOR_KEY_NAMES = {
  ArrowLeft: 'Left',
  ArrowRight: 'Right',
  ArrowUp: 'Up',
  ArrowDown: 'Down',
  ' ': 'Space',
  Escape: 'Escape',
  Enter: 'Enter',
  Backspace: 'Backspace',
  Delete: 'Delete',
  Tab: 'Tab',
};

let shortcutOverrides = loadShortcutOverrides();
let shortcutRecordingId = null;
let shortcutRecordingBusy = false;

function loadShortcutOverrides() {
  try {
    const raw = JSON.parse(localStorage.getItem(SHORTCUTS_STORAGE_KEY) || '{}');
    if (!raw || typeof raw !== 'object') return {};
    const next = {};
    SHORTCUT_CATALOG.forEach((def) => {
      if (def.readOnly || !raw[def.id]) return;
      const binding = normalizeShortcutBinding(raw[def.id]);
      if (binding) next[def.id] = binding;
    });
    return next;
  } catch {
    return {};
  }
}

function normalizeShortcutBinding(raw) {
  if (!raw || typeof raw.key !== 'string' || !raw.key) return null;
  const key = raw.key.length === 1 ? raw.key.toLowerCase() : raw.key;
  return {
    key,
    command: !!raw.command,
    meta: !!raw.meta,
    ctrl: !!raw.ctrl,
    shift: !!raw.shift,
    alt: !!raw.alt,
  };
}

function getShortcutDef(id) {
  return SHORTCUT_CATALOG.find((def) => def.id === id) || null;
}

function bindingsEqual(a, b) {
  if (!a || !b) return false;
  return a.key === b.key
    && !!a.command === !!b.command
    && !!a.meta === !!b.meta
    && !!a.ctrl === !!b.ctrl
    && !!a.shift === !!b.shift
    && !!a.alt === !!b.alt;
}

function getShortcutBinding(id) {
  if (shortcutOverrides[id]) return shortcutOverrides[id];
  const def = getShortcutDef(id);
  return def ? normalizeShortcutBinding(def.binding) : null;
}

function saveShortcutOverrides() {
  localStorage.setItem(SHORTCUTS_STORAGE_KEY, JSON.stringify(shortcutOverrides));
}

function setShortcutOverride(id, binding) {
  const def = getShortcutDef(id);
  if (!def) return;
  if (bindingsEqual(binding, normalizeShortcutBinding(def.binding))) delete shortcutOverrides[id];
  else shortcutOverrides[id] = binding;
  saveShortcutOverrides();
}

function isModifierKey(key) {
  return key === 'Meta' || key === 'Control' || key === 'Alt' || key === 'Shift';
}

function shortcutEventKey(event) {
  if (!event || typeof event.key !== 'string') return '';
  if (event.code === 'ArrowLeft' || event.code === 'ArrowRight' || event.code === 'ArrowUp' || event.code === 'ArrowDown') {
    return event.code;
  }
  if (event.code === 'NumpadEnter' || event.key === 'Enter') return 'Enter';
  if (event.key === ' ') return ' ';
  if (event.key.length === 1) return event.key.toLowerCase();
  return event.key;
}

function acceleratorKeyName(key) {
  if (ACCELERATOR_KEY_NAMES[key]) return ACCELERATOR_KEY_NAMES[key];
  if (/^f\d{1,2}$/i.test(key)) return key.toUpperCase();
  if (key.length === 1 && /[a-z0-9]/i.test(key)) return key.toUpperCase();
  return null;
}

function bindingToAccelerator(binding) {
  if (!binding) return '';
  const keyName = acceleratorKeyName(binding.key);
  if (!keyName) return '';
  const parts = [];
  if (binding.ctrl) parts.push('Control');
  if (binding.alt) parts.push('Alt');
  if (binding.shift) parts.push('Shift');
  if (binding.meta || binding.command) parts.push('Command');
  if (parts.length === 0) return '';
  parts.push(keyName);
  return parts.join('+');
}

function isUsableShortcutKey(key, { global = false, character = false } = {}) {
  if (!key || isModifierKey(key) || key === 'Escape') return false;
  if (character) return key.length === 1 && key !== ' ';
  if (global) return !!acceleratorKeyName(key);
  return key.length === 1
    || ['Enter', 'Delete', 'Backspace', 'Tab', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)
    || /^F\d{1,2}$/i.test(key);
}

function formatKeyLabel(key, { global = false } = {}) {
  if (global && key === 'ArrowLeft') return 'Left Arrow';
  if (global && key === 'ArrowRight') return 'Right Arrow';
  if (global && key === 'ArrowUp') return 'Up Arrow';
  if (global && key === 'ArrowDown') return 'Down Arrow';
  if (key === 'ArrowLeft') return '←';
  if (key === 'ArrowRight') return '→';
  if (key === 'ArrowUp') return '↑';
  if (key === 'ArrowDown') return '↓';
  if (key === ' ') return 'Space';
  if (key.length === 1) return key.toUpperCase();
  return key;
}

function formatShortcutLabel(binding, { global = false } = {}) {
  if (!binding) return '';
  if (global) {
    const parts = [];
    if (binding.ctrl) parts.push('Control');
    if (binding.alt) parts.push('Option');
    if (binding.shift) parts.push('Shift');
    if (binding.meta) parts.push('⌘');
    parts.push(formatKeyLabel(binding.key, { global: true }));
    return parts.join('–');
  }
  const parts = [];
  if (binding.command || binding.meta || binding.ctrl) parts.push('⌘');
  if (binding.alt) parts.push('⌥');
  if (binding.shift) parts.push('⇧');
  parts.push(formatKeyLabel(binding.key));
  return parts.join(' ');
}

function shortcutLabel(id) {
  const def = getShortcutDef(id);
  return formatShortcutLabel(getShortcutBinding(id), { global: !!def?.global });
}

function shortcutConflictKey(def, binding) {
  if (def.global) return `sprint:${bindingToAccelerator(binding)}`;
  if (def.character) return `char:${binding.key}`;
  const command = !!(binding.command || binding.meta || binding.ctrl);
  return `${def.context}|${command}|${!!binding.shift}|${!!binding.alt}|${binding.key}`;
}

function findShortcutConflict(id, binding) {
  const def = getShortcutDef(id);
  if (!def) return null;
  const key = shortcutConflictKey(def, binding);
  return SHORTCUT_CATALOG.find((other) => {
    if (other.id === id || other.readOnly) return false;
    if (other.context !== def.context) return false;
    return shortcutConflictKey(other, getShortcutBinding(other.id)) === key;
  }) || null;
}

function matchesShortcut(event, id) {
  const def = getShortcutDef(id);
  if (!def || def.readOnly) return false;
  const binding = getShortcutBinding(id);
  if (!binding) return false;
  const key = shortcutEventKey(event);
  const defaultBinding = normalizeShortcutBinding(def.binding);
  const allowBackspace = id === 'deleteSelected'
    && bindingsEqual(binding, defaultBinding)
    && key === 'Backspace';
  if (key !== binding.key && !allowBackspace) return false;
  const meta = !!(event.metaKey || event.getModifierState?.('Meta'));
  const ctrl = !!(event.ctrlKey || event.getModifierState?.('Control'));
  const shift = !!(event.shiftKey || event.getModifierState?.('Shift'));
  const alt = !!(event.altKey || event.getModifierState?.('Alt'));
  if (def.global) {
    return !!binding.meta === meta
      && !!binding.ctrl === ctrl
      && !!binding.shift === shift
      && !!binding.alt === alt;
  }
  if (binding.command) {
    if (!(meta || ctrl)) return false;
  } else if (meta || ctrl) {
    return false;
  }
  return !!binding.shift === shift && !!binding.alt === alt;
}

function isShortcutRecording() {
  return !!shortcutRecordingId;
}

function templateTriggerChar() {
  const key = getShortcutBinding('templateTrigger')?.key;
  return key && key.length === 1 ? key : '/';
}

function currentSprintAccelerators() {
  const map = {};
  SHORTCUT_CATALOG.forEach((def) => {
    if (!def.acceleratorId) return;
    map[def.acceleratorId] = bindingToAccelerator(getShortcutBinding(def.id));
  });
  return map;
}

function pushSprintShortcutConfig({ suspended }) {
  if (!window.slashIt?.setSprintShortcutConfig) return Promise.resolve(true);
  return window.slashIt.setSprintShortcutConfig({
    accelerators: currentSprintAccelerators(),
    suspended: !!suspended,
  }).catch((err) => {
    console.error('Failed to update sprint shortcuts:', err);
    return false;
  });
}

function bindingFromShortcutEvent(event, def) {
  const key = shortcutEventKey(event);
  if (!isUsableShortcutKey(key, { global: !!def.global, character: !!def.character })) return null;
  if (def.character) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return null;
    return normalizeShortcutBinding({ key });
  }
  if (def.global) {
    const binding = normalizeShortcutBinding({
      key,
      meta: event.metaKey,
      ctrl: event.ctrlKey,
      shift: event.shiftKey,
      alt: event.altKey,
    });
    if (!bindingToAccelerator(binding)) return null;
    return binding;
  }
  return normalizeShortcutBinding({
    key,
    command: !!(event.metaKey || event.ctrlKey),
    shift: event.shiftKey,
    alt: event.altKey,
  });
}

function renderShortcutsList() {
  if (!shortcutsList) return;
  shortcutsList.innerHTML = SHORTCUT_CATALOG.map((def) => {
    const label = `<dt>${escapeHtml(def.label)}</dt>`;
    if (def.readOnly) {
      const keys = def.keys.map((key) => `<kbd class="shortcut-key">${escapeHtml(key)}</kbd>`).join(' ');
      return `<div class="shortcuts-row">${label}<dd>${keys}</dd></div>`;
    }
    const recording = shortcutRecordingId === def.id;
    const chip = recording
      ? 'Press keys…'
      : formatShortcutLabel(getShortcutBinding(def.id), { global: !!def.global });
    const suffix = def.suffix ? `<span class="shortcuts-suffix">${escapeHtml(def.suffix)}</span>` : '';
    return `<div class="shortcuts-row">${label}<dd><button type="button" class="shortcut-key shortcut-key-btn${recording ? ' is-recording' : ''}" data-shortcut-id="${def.id}" aria-pressed="${recording ? 'true' : 'false'}">${escapeHtml(chip)}</button>${suffix}</dd></div>`;
  }).join('');
  if (shortcutRecordingId) {
    shortcutsList.querySelector(`[data-shortcut-id="${shortcutRecordingId}"]`)?.scrollIntoView({ block: 'nearest' });
  }
}

function updateShortcutSurfaces() {
  const tooltip = document.getElementById('quick-start-shortcut-hint');
  if (tooltip) {
    tooltip.innerHTML = `Press <kbd class="shortcut-key">${escapeHtml(shortcutLabel('quickStartAddTask'))}</kbd> to add the next task. Press <kbd class="shortcut-key">${escapeHtml(shortcutLabel('quickStartStart'))}</kbd> to start your session.`;
  }
  const welcome = document.getElementById('design-sprint-shortcut-message');
  if (welcome) {
    welcome.textContent = `Your race against time rests at the bottom of your screen. ${shortcutLabel('sprintMenu')} opens the menu. ${shortcutLabel('sprintScheduler')} opens the scheduler. ${shortcutLabel('sprintPause')} pauses.`;
  }
  const toast = document.getElementById('timer-hide-toast-message');
  if (toast) {
    toast.textContent = `Timebar hidden for 5m. Press ${shortcutLabel('sprintScheduler')} to show again.`;
  }
  const pauseAccelerator = bindingToAccelerator(getShortcutBinding('sprintPause'));
  const fullscreenAccelerator = bindingToAccelerator(getShortcutBinding('sprintFullscreen'));
  const schedulerAccelerator = bindingToAccelerator(getShortcutBinding('sprintScheduler'));
  if (designSprintPauseBtn) {
    const pauseName = designSprintPauseBtn.getAttribute('aria-label') || 'Pause';
    designSprintPauseBtn.title = `${pauseName} (${shortcutLabel('sprintPause')})`;
    designSprintPauseBtn.setAttribute('aria-keyshortcuts', pauseAccelerator);
  }
  if (designSprintFullscreenBtn) {
    const fullscreenName = designSprintFullscreenBtn.getAttribute('aria-label') || 'Fullscreen';
    designSprintFullscreenBtn.title = `${fullscreenName} (${shortcutLabel('sprintFullscreen')})`;
    designSprintFullscreenBtn.setAttribute('aria-keyshortcuts', fullscreenAccelerator);
  }
  if (designSprintSchedulerBtn) {
    designSprintSchedulerBtn.title = `Scheduler (${shortcutLabel('sprintScheduler')})`;
    designSprintSchedulerBtn.setAttribute('aria-keyshortcuts', schedulerAccelerator);
  }
  if (designSprintDashboardBtn) {
    const dashboardAccelerator = bindingToAccelerator(getShortcutBinding('sprintDashboard'));
    designSprintDashboardBtn.title = `Dashboard (${shortcutLabel('sprintDashboard')})`;
    designSprintDashboardBtn.setAttribute('aria-keyshortcuts', dashboardAccelerator);
  }
  if (designSprintCompleteBtn) {
    const completeAccelerator = bindingToAccelerator(getShortcutBinding('sprintComplete'));
    designSprintCompleteBtn.title = `Complete (${shortcutLabel('sprintComplete')})`;
    designSprintCompleteBtn.setAttribute('aria-keyshortcuts', completeAccelerator);
  }
  renderShortcutsList();
  if (typeof updateTimerBarControlLabels === 'function') updateTimerBarControlLabels();
  if (typeof syncDesignSprintTaskMenuContent === 'function') syncDesignSprintTaskMenuContent();
}

function beginShortcutRecording(id) {
  const def = getShortcutDef(id);
  if (!def || def.readOnly) return;
  shortcutRecordingId = id;
  renderShortcutsList();
  void pushSprintShortcutConfig({ suspended: true });
}

function cancelShortcutRecording() {
  if (!shortcutRecordingId) return;
  shortcutRecordingId = null;
  renderShortcutsList();
  void pushSprintShortcutConfig({ suspended: false });
}

async function commitRecordedShortcut(binding) {
  const id = shortcutRecordingId;
  const def = getShortcutDef(id);
  if (!id || !def || shortcutRecordingBusy) return;
  const conflict = findShortcutConflict(id, binding);
  if (conflict) {
    showAppAlert(`That shortcut is already used for ${conflict.label}.`, { title: 'Shortcut' });
    return;
  }
  const previous = shortcutOverrides[id] ? { ...shortcutOverrides[id] } : null;
  shortcutRecordingBusy = true;
  setShortcutOverride(id, binding);
  try {
    const registered = await pushSprintShortcutConfig({ suspended: false });
    if (!registered) {
      if (def.global) {
        if (previous) shortcutOverrides[id] = previous;
        else delete shortcutOverrides[id];
        saveShortcutOverrides();
      }
      await pushSprintShortcutConfig({ suspended: false });
      if (def.global) {
        showAppAlert('That shortcut is already in use.', { title: 'Shortcut' });
        renderShortcutsList();
        return;
      }
    }
    shortcutRecordingId = null;
    updateShortcutSurfaces();
  } finally {
    shortcutRecordingBusy = false;
  }
}

function resetShortcutsToDefaults() {
  shortcutRecordingId = null;
  shortcutOverrides = {};
  localStorage.removeItem(SHORTCUTS_STORAGE_KEY);
  updateShortcutSurfaces();
  void pushSprintShortcutConfig({ suspended: false }).then((registered) => {
    if (!registered) {
      showAppAlert('The default shortcuts could not all be registered.', { title: 'Shortcut' });
    }
  });
}

function handleShortcutRecording(event) {
  if (!shortcutRecordingId) return;
  if (!shortcutsModal || shortcutsModal.classList.contains('hidden')) {
    cancelShortcutRecording();
    return;
  }
  if (appAlertModal && !appAlertModal.classList.contains('hidden')) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (event.repeat || isModifierKey(event.key)) return;
  if (event.key === 'Escape') {
    cancelShortcutRecording();
    return;
  }
  const def = getShortcutDef(shortcutRecordingId);
  const binding = bindingFromShortcutEvent(event, def);
  if (!binding) {
    if (def.character) {
      showAppAlert('Use a single character with no modifier keys.', { title: 'Shortcut' });
    } else if (def.global) {
      showAppAlert('Use at least one modifier key, such as Control or Option.', { title: 'Shortcut' });
    } else {
      showAppAlert('That key cannot be used as a shortcut.', { title: 'Shortcut' });
    }
    return;
  }
  void commitRecordedShortcut(binding);
}

shortcutsList?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-shortcut-id]');
  if (!button) return;
  const id = button.getAttribute('data-shortcut-id');
  if (shortcutRecordingId === id) {
    cancelShortcutRecording();
    return;
  }
  beginShortcutRecording(id);
});

document.addEventListener('keydown', handleShortcutRecording, true);
renderShortcutsList();

function getSlashQuery(value) {
  const trigger = templateTriggerChar();
  const trimmed = value.trimStart();
  if (!trimmed.startsWith(trigger)) return null;
  return trimmed.slice(trigger.length);
}

function isSlashInput(value) {
  const trigger = templateTriggerChar();
  return value.trimStart().startsWith(trigger);
}

function findTemplatesMatchingQuery(query) {
  const normalized = (query || '').trim().toLowerCase();
  const matches = [];

  state.listTemplates.forEach((template) => {
    if (!normalized || template.name.toLowerCase().includes(normalized)) {
      matches.push({
        id: template.id,
        name: template.name,
        preview: templateTaskCountLabel(template),
        template,
      });
    }
  });

  matches.sort((a, b) => a.name.localeCompare(b.name));
  return matches;
}

function findExactTemplateMatches(query) {
  const normalized = normalizeTemplateName(query);
  if (!normalized) return [];
  return findTemplatesMatchingQuery(normalized).filter(
    (match) => templateNamesMatch(match.name, normalized),
  );
}

function hideTemplateAutocomplete() {
  if (!templateAutocomplete) return;
  templateAutocomplete.classList.add('hidden');
  templateAutocomplete.innerHTML = '';
  templateAutocompleteState = null;
}

function renderTemplateAutocomplete() {
  if (!templateAutocomplete || !templateAutocompleteState) return;

  const { matches, highlightIndex } = templateAutocompleteState;
  if (matches.length === 0) {
    templateAutocomplete.innerHTML = '<div class="templates-empty">No matching templates</div>';
    templateAutocomplete.classList.remove('hidden');
    return;
  }

  templateAutocomplete.innerHTML = matches.map((match, index) => `
    <button
      type="button"
      class="template-autocomplete-item${index === highlightIndex ? ' template-autocomplete-item--highlight' : ''}"
      data-match-index="${index}"
      role="option"
      aria-selected="${index === highlightIndex}"
    >
      <span class="template-autocomplete-name">${escapeHtml(match.name)}</span>
      <span class="template-autocomplete-preview">${escapeHtml(match.preview)}</span>
    </button>
  `).join('');
  templateAutocomplete.classList.remove('hidden');
}

function positionTemplateAutocomplete(inputEl) {
  if (!templateAutocomplete || !inputEl) return;
  const rect = inputEl.getBoundingClientRect();
  const padding = 8;
  templateAutocomplete.style.left = `${Math.max(padding, rect.left)}px`;
  templateAutocomplete.style.top = `${rect.bottom + 4}px`;
  const menuRect = templateAutocomplete.getBoundingClientRect();
  if (rect.left + menuRect.width > window.innerWidth - padding) {
    templateAutocomplete.style.left = `${window.innerWidth - menuRect.width - padding}px`;
  }
}

function updateTemplateAutocomplete(inputEl, sessionId) {
  const query = getSlashQuery(inputEl.value);
  if (query === null) {
    hideTemplateAutocomplete();
    return;
  }

  const matches = findTemplatesMatchingQuery(query);
  templateAutocompleteState = {
    sessionId,
    inputEl,
    highlightIndex: matches.length > 0 ? 0 : -1,
    matches,
  };
  renderTemplateAutocomplete();
  positionTemplateAutocomplete(inputEl);
}

function moveTemplateAutocompleteHighlight(delta) {
  if (!templateAutocompleteState || templateAutocompleteState.matches.length === 0) return;
  const count = templateAutocompleteState.matches.length;
  let next = templateAutocompleteState.highlightIndex + delta;
  if (next < 0) next = count - 1;
  if (next >= count) next = 0;
  templateAutocompleteState.highlightIndex = next;
  renderTemplateAutocomplete();
}

function insertTaskIntoSession(sessionId, task) {
  const session = getPlannedSession(sessionId);
  if (!session) return;
  session.tasks.push(normalizeBraindumpTask({
    text: task.text,
    limitMs: task.limitMs ?? null,
    createdAt: Date.now(),
  }));
  state.addFocusSessionId = sessionId;
  state.lastAddSessionId = sessionId;
  state.activeAddSessionIds.add(sessionId);
  persist();
  renderEditView();
}

function insertTasksIntoSession(sessionId, tasks) {
  const session = getPlannedSession(sessionId);
  if (!session || tasks.length === 0) return;
  const now = Date.now();
  session.tasks.push(...tasks.map((task, index) => normalizeBraindumpTask({
    ...task,
    createdAt: typeof task?.createdAt === 'number' ? task.createdAt : now + index,
  })));
  state.addFocusSessionId = sessionId;
  state.lastAddSessionId = sessionId;
  state.activeAddSessionIds.add(sessionId);
  persist();
  renderEditView();
}

function insertTaskIntoQueue(sessionId, task) {
  const session = getPlannedSession(sessionId);
  if (!session) return;
  const sourceMeta = getSourceMetaFromSession(session);
  const insertAt = getSessionActiveInsertIndex();
  state.sessionTasks.splice(
    insertAt,
    0,
    toSessionTaskFromBraindump({
      text: task.text,
      limitMs: task.limitMs ?? null,
      windowStartMinutes: task.windowStartMinutes ?? null,
      scheduledDate: task.scheduledDate ?? null,
      createdAt: Date.now(),
    }, sourceMeta),
  );
  state.lastAddSessionId = sessionId;
  persist();
  renderEditView();
}

function insertTasksIntoQueue(sessionId, tasks) {
  const session = getPlannedSession(sessionId);
  if (!session || tasks.length === 0) return;
  const sourceMeta = getSourceMetaFromSession(session);
  const insertAt = getSessionActiveInsertIndex();
  const now = Date.now();
  state.sessionTasks.splice(
    insertAt,
    0,
    ...tasks.map((task, index) => toSessionTaskFromBraindump({
      ...task,
      createdAt: typeof task?.createdAt === 'number' ? task.createdAt : now + index,
    }, sourceMeta)),
  );
  state.lastAddSessionId = sessionId;
  persist();
  renderEditView();
}

function applyTemplateMatch(match, sessionId, { toQueue = false } = {}) {
  if (!match) return;
  applyListTemplate(match.template, sessionId, { toQueue });
}

function applyTemplateFromInput(inputEl, sessionId, { toQueue = false, match = null } = {}) {
  let selected = match;
  if (!selected && templateAutocompleteState?.inputEl === inputEl) {
    const { highlightIndex, matches } = templateAutocompleteState;
    if (highlightIndex >= 0 && matches[highlightIndex]) {
      selected = matches[highlightIndex];
    }
  }
  if (!selected) {
    const query = getSlashQuery(inputEl.value);
    const exactMatches = findExactTemplateMatches(query || '');
    if (exactMatches.length === 1) selected = exactMatches[0];
  }
  if (!selected) return false;

  applyTemplateMatch(selected, sessionId, { toQueue });
  inputEl.value = '';
  hideTemplateAutocomplete();
  requestAnimationFrame(() => inputEl.focus());
  return true;
}

function templateRailGroups() {
  return (state.listTemplates || []).map((template) => ({
    id: template.id,
    name: template.name || 'Template',
    tasks: (template.tasks || [])
      .map((task, index) => ({ task, index }))
      .filter(({ task }) => (task?.text || '').trim()),
  })).filter((group) => group.tasks.length);
}

async function cloneTemplateTask(templateId, taskIndex) {
  const template = state.listTemplates.find((item) => item.id === templateId);
  const source = template?.tasks?.[taskIndex];
  if (!(source?.text || '').trim()) return null;
  const normalized = withoutCompletionFields(normalizeBraindumpTask(source));
  delete normalized.scheduledDate;
  delete normalized.windowStartMinutes;
  const subtasks = copyTemplateSubtasks(normalized.subtasks);
  if (subtasks.length) normalized.subtasks = subtasks;
  else delete normalized.subtasks;
  if (normalized.attachments?.length) {
    try {
      const result = await window.slashIt.cloneTemplateAttachments(normalized.attachments);
      if (result?.attachments?.length) normalized.attachments = result.attachments;
      else delete normalized.attachments;
    } catch (err) {
      console.error('Template attachment clone failed:', err);
      delete normalized.attachments;
    }
  }
  const task = toSessionTaskFromBraindump(normalized, {
    sourceSessionName: template.name || 'Template',
  });
  task.scheduledDate = null;
  task.windowStartMinutes = null;
  state.sessionTasks.push(task);
  noteSchedulerCreate(task);
  return task;
}

async function placeTemplateTaskAtNow(templateId, taskIndex) {
  const task = await cloneTemplateTask(templateId, taskIndex);
  if (!task) return;
  const index = state.sessionTasks.indexOf(task);
  if (index < 0) return;
  scheduleTasksAtNow([{ list: 'session', index }]);
}

function applyListTemplate(template, sessionId, { toQueue = false } = {}) {
  void (async () => {
    const tasks = await Promise.all(template.tasks.map(async (task) => {
      const normalized = withoutCompletionFields(normalizeBraindumpTask(task));
      const subtasks = copyTemplateSubtasks(normalized.subtasks);
      if (subtasks.length) normalized.subtasks = subtasks;
      else delete normalized.subtasks;
      if (normalized.attachments?.length) {
        const result = await window.slashIt.cloneTemplateAttachments(normalized.attachments);
        if (result.attachments?.length) normalized.attachments = result.attachments;
        else delete normalized.attachments;
      }
      return normalized;
    }));
    if (toQueue) insertTasksIntoQueue(sessionId, tasks);
    else insertTasksIntoSession(sessionId, tasks);
  })();
}

function createListTemplate(name, tasks) {
  const now = Date.now();
  const template = normalizeListTemplate({
    id: crypto.randomUUID(),
    name: normalizeTemplateName(name),
    tasks: tasks.map((task) => withoutCompletionFields(normalizeBraindumpTask(task))),
    createdAt: now,
    updatedAt: now,
  });
  state.listTemplates.unshift(template);
  persist();
  refreshGanttChartIfIdle();
  return template;
}

function updateListTemplate(id, name, tasks) {
  const template = state.listTemplates.find((item) => item.id === id);
  if (!template) return false;
  template.name = normalizeTemplateName(name);
  template.tasks = tasks.map((task) => withoutCompletionFields(normalizeBraindumpTask(task)));
  template.updatedAt = Date.now();
  persist();
  refreshGanttChartIfIdle();
  return true;
}

function deleteListTemplate(id) {
  state.listTemplates = state.listTemplates.filter((item) => item.id !== id);
  persist();
  refreshGanttChartIfIdle();
}

function duplicateTask(listId, taskIndex) {
  void duplicateTaskWithAttachments(listId, taskIndex);
}

function openSaveTemplateModal(pending) {
  pendingSaveTemplate = pending;
  saveTemplateMessage.textContent = 'Save this session as a reusable list template.';
  saveTemplateNameInput.value = pending.defaultName || '';
  saveTemplateError.classList.add('hidden');
  saveTemplateError.textContent = '';
  saveTemplateModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    saveTemplateNameInput.focus();
    saveTemplateNameInput.select();
  });
}

function closeSaveTemplateModal() {
  saveTemplateModal.classList.add('hidden');
  pendingSaveTemplate = null;
  saveTemplateNameInput.value = '';
  saveTemplateError.classList.add('hidden');
}

function confirmSaveTemplateModal() {
  if (!pendingSaveTemplate) return;
  const name = normalizeTemplateName(saveTemplateNameInput.value);
  if (!name) {
    saveTemplateError.textContent = 'Enter a template name.';
    saveTemplateError.classList.remove('hidden');
    return;
  }

  if (isListTemplateNameTaken(name)) {
    saveTemplateError.textContent = 'A list template with that name already exists.';
    saveTemplateError.classList.remove('hidden');
    return;
  }
  if (!pendingSaveTemplate.tasks || pendingSaveTemplate.tasks.length === 0) {
    saveTemplateError.textContent = 'Add at least one task before saving a list template.';
    saveTemplateError.classList.remove('hidden');
    return;
  }

  void (async () => {
    const tasks = await buildTemplateTasksFromPending(pendingSaveTemplate.tasks);
    createListTemplate(name, tasks);
    closeSaveTemplateModal();
    if (!templatesModal.classList.contains('hidden')) renderTemplatesModal();
  })();
}

function saveSessionAsTemplateFromContext(sessionId) {
  const session = getPlannedSession(sessionId);
  if (!session) return;
  openSaveTemplateModal({
    defaultName: session.name,
    tasks: session.tasks.map(normalizeBraindumpTask),
  });
}

function isPlannedList(listId) {
  return typeof listId === 'string' && listId.startsWith('planned:');
}

function isValidListId(listId) {
  return listId === 'session' || isPlannedList(listId);
}

function listIdForSession(sessionId) {
  return `planned:${sessionId}`;
}

function getPlannedSessionIdFromListId(listId) {
  return listId.slice('planned:'.length);
}

function getPlannedSessionRateSettings(sessionId) {
  if (sessionId === QUICK_START_SESSION_ID) {
    const settings = state.quickStartRateSettings || {};
    return {
      enabled: !!settings.hourlyRateEnabled,
      rate: settings.hourlyRate,
      roundMinutes: settings.billableRoundMinutes,
      roundScope: normalizeBillableRoundScope(settings.billableRoundScope),
    };
  }
  const session = getPlannedSession(sessionId || BRAINDUMP_SESSION_ID);
  if (!session) return { enabled: false, rate: null, roundMinutes: null, roundScope: 'session' };
  return {
    enabled: !!session.hourlyRateEnabled,
    rate: session.hourlyRate,
    roundMinutes: session.billableRoundMinutes,
    roundScope: normalizeBillableRoundScope(session.billableRoundScope),
  };
}

function getTaskEarningsMs(task, isCurrentTask) {
  if (task.completed) return task.durationMs || 0;
  if (isCurrentTask) return state.elapsedMs;
  if (!task.completed && task.elapsedMs > 0) return task.elapsedMs;
  return 0;
}

function getTaskOwningSessionId(task, sessionId) {
  if (sessionId) return sessionId;
  if (task?.sourceSessionId) return task.sourceSessionId;
  return BRAINDUMP_SESSION_ID;
}

function sessionBillableIsActive(sessionId) {
  return !!getPlannedSessionRateSettings(sessionId).enabled;
}

function getTaskRateSettings(task, sessionId) {
  const sid = getTaskOwningSessionId(task, sessionId);
  const sessionSettings = getPlannedSessionRateSettings(sid);
  if (sessionSettings.enabled) {
    return { ...sessionSettings, billedThrough: 'session' };
  }
  if (task?.hourlyRateEnabled) {
    return {
      enabled: true,
      rate: parseHourlyRate(task.hourlyRate),
      roundMinutes: normalizeBillableRoundMinutes(task.billableRoundMinutes),
      roundScope: normalizeBillableRoundScope(task.billableRoundScope),
      billedThrough: 'task',
    };
  }
  return {
    enabled: false,
    rate: null,
    roundMinutes: null,
    roundScope: 'session',
    billedThrough: null,
  };
}

function taskBillableIconIsActive(task, sessionId) {
  if (sessionBillableIsActive(getTaskOwningSessionId(task, sessionId))) return true;
  return !!task?.hourlyRateEnabled;
}

function getTaskEarnings(task, isCurrentTask) {
  const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(task);
  if (!enabled || !rate) return 0;
  const ms = getTaskEarningsMs(task, isCurrentTask);
  if (!ms || ms <= 0) return 0;

  if (roundScope === 'task') {
    const billableMs = getTaskBillableDurationMs(task, ms, roundMinutes, roundScope);
    return calculateBillableEarningsFromMs(billableMs, rate);
  }

  return calculateBillableEarnings(ms, rate, roundMinutes);
}

function getPlannedSessionQueueEarnings(sessionId) {
  return state.sessionTasks.reduce((sum, task, index) => {
    const taskSessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
    if (taskSessionId !== sessionId) return sum;
    const isCurrentTask = state.mode === 'focus' && index === state.focusTaskIndex;
    return sum + getTaskEarnings(task, isCurrentTask);
  }, 0);
}

function hasPlannedSessionQueueTasks(sessionId) {
  return state.sessionTasks.some(
    (task) => (task.sourceSessionId || BRAINDUMP_SESSION_ID) === sessionId,
  );
}

function scheduleTaskHiddenFromList(task) {
  if (!task?.completed) return false;
  if (!isDateKey(task.scheduledDate)) return false;
  return task.scheduledDate < todayDateKey();
}

function scheduleTaskOverdue(task) {
  if (!task || task.completed) return false;
  if (!isDateKey(task.scheduledDate)) return false;
  return task.scheduledDate < todayDateKey();
}

function sessionTasksForQueue(session) {
  if (!session) return [];
  const schedulerOn = isLabsFeatureEnabled('scheduler');
  const queueable = (task) => {
    if (!task) return false;
    if (session.id === BRAINDUMP_SESSION_ID && scheduleTaskHiddenFromList(task)) return false;
    if (schedulerOn && taskScheduledForToday(task)) return false;
    return true;
  };
  return session.tasks.filter(queueable);
}

function getPlannedSessionEstimateTotalMs(sessionId) {
  const session = getPlannedSession(sessionId);
  if (!session) return 0;
  return session.tasks.reduce((sum, task) => {
    if (sessionId === BRAINDUMP_SESSION_ID && scheduleTaskHiddenFromList(task)) return sum;
    return sum + (task.limitMs || 0);
  }, 0);
}

function getQueueSessionEstimateTotalMs(sessionId) {
  if (!sessionId) return 0;
  return state.sessionTasks.reduce((sum, task) => {
    if (task.sourceSessionId !== sessionId) return sum;
    return sum + (task.limitMs || 0);
  }, 0);
}

function getSessionWithWindow(sessionId) {
  return getPlannedSession(sessionId) || getArchivedPlannedSession(sessionId);
}

function addGroupedBillableEarnings(groups) {
  let total = 0;
  groups.forEach((group) => {
    if (!group.rate) return;
    if (group.roundScope === 'task') {
      group.items.forEach(({ task, index }) => {
        total += getTaskEarnings(task, index === state.focusTaskIndex);
      });
      return;
    }
    let totalMs = 0;
    group.items.forEach(({ task, index }) => {
      const ms = getTaskEarningsMs(task, index === state.focusTaskIndex);
      if (ms > 0) totalMs += ms;
    });
    total += calculateBillableEarnings(totalMs, group.rate, group.roundMinutes);
  });
  return total;
}

function getSessionEarnings() {
  saveCurrentTaskProgress();

  const groups = new Map();
  state.sessionTasks.forEach((task, index) => {
    const settings = getTaskRateSettings(task);
    if (!settings.enabled || !settings.rate) return;
    const sessionId = getTaskOwningSessionId(task);
    const key = settings.billedThrough === 'session'
      ? `session:${sessionId}`
      : `task:${sessionId}:${settings.rate}:${settings.roundMinutes ?? ''}:${settings.roundScope}`;
    if (!groups.has(key)) {
      groups.set(key, {
        rate: settings.rate,
        roundMinutes: settings.roundMinutes,
        roundScope: settings.roundScope,
        items: [],
      });
    }
    groups.get(key).items.push({ task, index });
  });

  return addGroupedBillableEarnings(groups);
}

function getRawTaskEarnings(task, isCurrentTask) {
  const { enabled, rate } = getTaskRateSettings(task);
  if (!enabled || !rate) return 0;
  const ms = getTaskEarningsMs(task, isCurrentTask);
  if (!ms || ms <= 0) return 0;
  return (ms / 3600000) * rate;
}

function getSessionEarningsLive() {
  saveCurrentTaskProgress();
  const currentIndex = state.focusTaskIndex;
  return state.sessionTasks.reduce(
    (sum, task, index) => sum + getRawTaskEarnings(task, index === currentIndex),
    0,
  );
}

function getQueueRoundingDisplaySettings() {
  const currentTask = getCurrentTask();
  if (currentTask) {
    const settings = getTaskRateSettings(currentTask);
    if (settings.enabled && settings.rate && settings.roundMinutes) {
      return settings;
    }
    if (state.mode === 'focus') {
      return null;
    }
  }

  for (const task of state.sessionTasks) {
    const settings = getTaskRateSettings(task);
    if (settings.enabled && settings.rate && settings.roundMinutes) {
      return settings;
    }
  }

  return null;
}

function getCurrentTaskRoundMinutes() {
  return getQueueRoundingDisplaySettings()?.roundMinutes ?? null;
}

function getCurrentTaskRoundScope() {
  return getQueueRoundingDisplaySettings()?.roundScope ?? 'session';
}

function shouldShowEarningsRoundingDisplay() {
  if (!canShowEarningsView()) return false;
  return !!getQueueRoundingDisplaySettings();
}

function formatBillableRoundLabel(roundMinutes) {
  return `${roundMinutes}M`;
}

function formatEarningsSplitDisplay(live, billed) {
  return `${formatCurrency(live)} / ${formatCurrency(billed)}`;
}

function renderEarningsSplitDisplay(live, billed) {
  timerDisplay.innerHTML = `
    <span class="timer-earnings-live">${escapeHtml(formatCurrency(live))}</span><span class="timer-earnings-sep"> / </span><span class="timer-earnings-billed-val">${escapeHtml(formatCurrency(billed))}</span>
  `;
}

function syncEarningsSplitBarWidth(displayText) {
  if (displayText === lastEarningsSplitDisplayText) return;
  lastEarningsSplitDisplayText = displayText;
  invalidateFocusBarWidthCache();
  scheduleFocusDimensionsUpdate();
}

function isTaskBillable(task) {
  if (!task) return false;
  const { enabled, rate } = getTaskRateSettings(task);
  return !!(enabled && rate > 0);
}

function isCurrentTaskBillable() {
  return isTaskBillable(getCurrentTask());
}

function isAppLicensed() {
  return !!licenseState.isLicensed;
}

function getAppLicenseLockMessage() {
  if (licenseState.status === 'expired') {
    return 'Your trial has expired. Activate a license or purchase SupaSlash to keep using the app.';
  }
  if (licenseState.error) return licenseState.error;
  return 'Start your free trial or activate SupaSlash to use the app.';
}

function applyLicenseStatus(status = {}) {
  const wasLicensed = licenseState.isLicensed;
  licenseState.isLicensed = !!status.isLicensed;
  licenseState.status = status.status || (licenseState.isLicensed ? 'active' : 'unlicensed');
  licenseState.expiresAt = status.expiresAt || null;
  licenseState.customerEmail = status.customerEmail || '';
  licenseState.productName = status.productName || '';
  licenseState.offlineGrace = !!status.offlineGrace;
  licenseState.error = status.error || null;
  licenseState.lastValidatedAt = status.lastValidatedAt || null;
  licenseState.checkoutConfigured = !!status.checkoutConfigured;
  updateAppLicenseLock();
  if (!isInitializing && wasLicensed !== licenseState.isLicensed) {
    if (state.mode === 'edit') renderEditView();
    else if (state.mode === 'focus') renderFocusView();
    if (licenseState.isLicensed) maybeOpenFirstRunOnboarding();
  }
}

async function refreshLicenseStatus() {
  try {
    const status = await window.slashIt.license.getStatus();
    applyLicenseStatus(status);
    return status;
  } catch (err) {
    applyLicenseStatus({ isLicensed: false, status: 'unlicensed', error: err.message });
    return licenseState;
  }
}

function formatLicenseExpiry(expiresAt) {
  if (!expiresAt) return '';
  const parsed = Date.parse(expiresAt);
  if (!Number.isFinite(parsed)) return '';
  return new Date(parsed).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getLicenseStatusText() {
  if (licenseState.isLicensed) {
    if (licenseState.offlineGrace) return 'Active (offline grace)';
    return 'Active';
  }
  if (licenseState.status === 'expired') return 'Trial expired';
  if (licenseState.error) return 'Activation required';
  return 'Activation required';
}

function updateLicenseModalUI(introMessage = '') {
  if (!licenseModalStatus) return;

  licenseModalStatus.textContent = introMessage || getLicenseStatusText();
  licenseModalStatus.classList.toggle('license-modal-status--licensed', licenseState.isLicensed);
  licenseModalStatus.classList.toggle('license-modal-status--locked', !licenseState.isLicensed);

  const detailParts = [];
  if (licenseState.productName) detailParts.push(licenseState.productName);
  if (licenseState.customerEmail) detailParts.push(licenseState.customerEmail);
  const expiryText = formatLicenseExpiry(licenseState.expiresAt);
  if (expiryText) detailParts.push(`Expires ${expiryText}`);
  if (licenseState.offlineGrace) detailParts.push('Offline grace active');
  if (!licenseState.isLicensed && licenseState.error) detailParts.push(licenseState.error);

  if (licenseModalDetail) {
    licenseModalDetail.textContent = detailParts.join(' · ');
    licenseModalDetail.classList.toggle('hidden', !detailParts.length);
  }

  if (licenseModalForm) {
    licenseModalForm.classList.toggle('hidden', licenseState.isLicensed);
  }
  if (licenseActivateBtn) {
    licenseActivateBtn.classList.toggle('hidden', licenseState.isLicensed);
  }
  if (licenseDeactivateBtn) {
    licenseDeactivateBtn.classList.toggle('hidden', !licenseState.isLicensed);
  }
  if (licenseModalError) {
    licenseModalError.classList.add('hidden');
    licenseModalError.textContent = '';
  }
  if (licenseBuyBtn) {
    licenseBuyBtn.disabled = !licenseState.checkoutConfigured;
    licenseBuyBtn.title = licenseState.checkoutConfigured
      ? 'Open SupaSlash checkout in your browser'
      : 'Checkout link is not configured yet';
  }
}

function updateAppLicenseLock() {
  if (!licenseModal) return;

  document.body.classList.toggle('app-license-locked', !isAppLicensed());

  if (!isAppLicensed()) {
    updateLicenseModalUI(getAppLicenseLockMessage());
    licenseModal.classList.remove('hidden');
    requestAnimationFrame(() => licenseKeyInput?.focus());
    return;
  }

  if (licenseModal.classList.contains('hidden')) return;
  updateLicenseModalUI();
}

function openLicenseModal(introMessage = '') {
  hideSettingsMenu();
  updateLicenseModalUI(introMessage);
  licenseModal?.classList.remove('hidden');
  if (!licenseState.isLicensed) {
    requestAnimationFrame(() => licenseKeyInput?.focus());
  }
}

function closeLicenseModal() {
  if (!isAppLicensed()) return;
  licenseModal?.classList.add('hidden');
}

async function handleLicenseActivate() {
  if (!licenseKeyInput || !licenseEmailInput || !licenseActivateBtn) return;

  licenseActivateBtn.disabled = true;
  if (licenseModalError) {
    licenseModalError.classList.add('hidden');
    licenseModalError.textContent = '';
  }

  try {
    const result = await window.slashIt.license.activate({
      licenseKey: licenseKeyInput.value,
      email: licenseEmailInput.value,
    });
    applyLicenseStatus(result.status || {});
    if (!result.ok) {
      if (licenseModalError) {
        licenseModalError.textContent = result.status?.error || 'Could not activate this license.';
        licenseModalError.classList.remove('hidden');
      }
      updateLicenseModalUI();
      return;
    }

    licenseKeyInput.value = '';
    if (licenseEmailInput.value.trim()) {
      // Keep the verified email visible after activation.
    } else if (licenseState.customerEmail) {
      licenseEmailInput.value = licenseState.customerEmail;
    }
    updateLicenseModalUI('SupaSlash is now active on this Mac.');
    closeLicenseModal();
    renderEditView();
    if (historyModal && !historyModal.classList.contains('hidden')) {
      refreshHistoryModalPanels();
    }
  } finally {
    licenseActivateBtn.disabled = false;
  }
}

async function handleLicenseDeactivate() {
  if (!licenseDeactivateBtn) return;
  const confirmed = window.confirm('Deactivate SupaSlash on this Mac? You can activate again later if you have activations available.');
  if (!confirmed) return;

  licenseDeactivateBtn.disabled = true;
  try {
    const result = await window.slashIt.license.deactivate();
    applyLicenseStatus(result.status || {});
    if (!result.ok && licenseModalError) {
      licenseModalError.textContent = result.status?.error || 'Could not deactivate this device.';
      licenseModalError.classList.remove('hidden');
    }
    updateLicenseModalUI('License deactivated on this Mac.');
    renderEditView();
    if (historyModal && !historyModal.classList.contains('hidden')) {
      refreshHistoryModalPanels();
    }
  } finally {
    licenseDeactivateBtn.disabled = false;
  }
}

async function handleLicenseBuy() {
  const result = await window.slashIt.license.openCheckout();
  if (!result?.ok) {
    showAppAlert(result?.error || 'Checkout link is not configured yet.', { title: 'Purchase' });
  }
}

function canShowEarningsView() {
  return isCurrentTaskBillable();
}

function getBraindumpSession() {
  return getPlannedSession(BRAINDUMP_SESSION_ID);
}

function isSessionExpanded(sessionId) {
  return state.expandedSessionIds.has(sessionId);
}

function expandSession(sessionId) {
  if (!getPlannedSession(sessionId)) return;
  state.expandedSessionIds.add(sessionId);
  persist();
  renderEditView();
}

function collapseSession(sessionId) {
  if (!getPlannedSession(sessionId)) return;
  state.expandedSessionIds.delete(sessionId);
  persist();
  renderEditView();
}

function toggleSession(sessionId) {
  if (!getPlannedSession(sessionId)) return;
  if (state.expandedSessionIds.has(sessionId)) {
    state.expandedSessionIds.delete(sessionId);
  } else {
    state.expandedSessionIds.add(sessionId);
  }
  persist();
  renderEditView();
}

function getSourceListIdForTask(task) {
  const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
  return listIdForSession(sessionId);
}

function openSessionAddForm(sessionId) {
  state.activeAddSessionIds.add(sessionId);
  state.lastAddSessionId = sessionId;
}

function closeSessionAddForm(sessionId) {
  state.activeAddSessionIds.delete(sessionId);
}

function getFocusedAddSessionId() {
  const active = document.activeElement;
  const form = active?.closest('.session-add-task-form');
  if (form?.dataset.sessionId) return form.dataset.sessionId;
  return state.lastAddSessionId;
}

function getAllPlannedListIds() {
  return state.plannedSessions.map((session) => listIdForSession(session.id));
}

function ensureBraindumpSession() {
  if (!getBraindumpSession()) {
    state.plannedSessions.unshift({
      id: BRAINDUMP_SESSION_ID,
      name: 'Braindump',
      tasks: [],
    });
  }
}

function compareCalendarTasks(a, b) {
  const dateA = isDateKey(a?.scheduledDate) ? a.scheduledDate : '9999-99-99';
  const dateB = isDateKey(b?.scheduledDate) ? b.scheduledDate : '9999-99-99';
  if (dateA !== dateB) return dateA < dateB ? -1 : 1;
  return (a?.windowStartMinutes ?? 1440) - (b?.windowStartMinutes ?? 1440);
}

function sortBraindumpSchedule(session = getBraindumpSession()) {
  if (!session) return;
  const scheduled = [];
  const rest = [];
  session.tasks.forEach((task) => {
    if (!task) return;
    if (isDateKey(task.scheduledDate)) scheduled.push(task);
    else rest.push(task);
  });
  scheduled.sort(compareCalendarTasks);
  session.tasks = [...scheduled, ...rest];
}

function absorbCalendarSessionIntoBraindump() {
  ensureBraindumpSession();
  const index = state.plannedSessions.findIndex((session) => session.id === CALENDAR_SESSION_ID);
  if (index < 0) return;
  const calendar = state.plannedSessions[index];
  const braindump = getBraindumpSession();
  const incoming = (calendar.tasks || []).filter(Boolean);
  if (incoming.length) {
    braindump.tasks.push(...incoming);
    sortBraindumpSchedule(braindump);
    state.expandedSessionIds.add(BRAINDUMP_SESSION_ID);
  }
  state.plannedSessions.splice(index, 1);
  state.expandedSessionIds.delete(CALENDAR_SESSION_ID);
  if (sessionFocusId === CALENDAR_SESSION_ID) sessionFocusId = null;
}

function formatCalendarDatePill(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return '';
  const weekdays = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
  return `${weekdays[date.getDay()]} ${date.getMonth() + 1}/${date.getDate()}`;
}

function createPlannedSession() {
  if (state.sessionListFilter !== 'all') {
    state.sessionListFilter = 'all';
    closePlannedSessionsFilterMenu();
    updatePlannedSessionsFilterButtonState();
  }

  const id = crypto.randomUUID();
  state.plannedSessions.push({
    id,
    name: getRandomFunSessionName(),
    tasks: [],
  });
  state.expandedSessionIds.add(id);
  state.renamingSessionId = id;
  state.pendingNewSessionId = id;
  renderEditView();
}

function plannedSessionsForSnapshot() {
  if (!state.pendingNewSessionId) return state.plannedSessions;
  return state.plannedSessions.filter((session) => session.id !== state.pendingNewSessionId);
}

function expandedSessionIdsForSnapshot() {
  const ids = [...state.expandedSessionIds];
  if (!state.pendingNewSessionId) return ids;
  return ids.filter((id) => id !== state.pendingNewSessionId);
}

function cancelNewPlannedSession(sessionId) {
  if (state.pendingNewSessionId !== sessionId) return;
  state.pendingNewSessionId = null;
  removePlannedSessionFromList(sessionId);
  renderEditView();
}

function taskHasDetailWorthKeeping(task) {
  if (taskHasNotes(task)) return true;
  if (normalizeTaskAttachments(task.attachments).length > 0) return true;
  return typeof task.limitMs === 'number' && task.limitMs > 0;
}

function convertTaskToSession(listId, taskIndex) {
  const tasks = getTasksForList(listId);
  const task = tasks[taskIndex];
  if (!task) return;

  const name = (task.text || '').trim() || 'Session';
  const carry = !(listId === 'session' && task.completed) && taskHasDetailWorthKeeping(task);
  const carriedTask = carry ? normalizeBraindumpTask(task) : null;
  if (!carry) deferAttachmentCleanup(task);

  tasks.splice(taskIndex, 1);
  state.selectedTasks.delete(task);

  if (listId === 'session' && state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }

  if (state.sessionListFilter !== 'all') {
    state.sessionListFilter = 'all';
    closePlannedSessionsFilterMenu();
    updatePlannedSessionsFilterButtonState();
  }
  sessionFocusId = null;

  const id = crypto.randomUUID();
  state.plannedSessions.push({
    id,
    name,
    tasks: carriedTask ? [carriedTask] : [],
  });
  state.expandedSessionIds.add(id);
  openSessionAddForm(id);
  state.addFocusSessionId = id;

  clearSelection();
  persist();
  renderEditView();
  requestAnimationFrame(() => {
    plannedSessionsList
      .querySelector(`.planned-session[data-session-id="${id}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  });
}

function updateQuickStartBillableButton() {
  if (!quickStartBillableBtn || !quickStartBillableDraft) return;
  const enabled = !!quickStartBillableDraft.hourlyRateEnabled;
  quickStartBillableBtn.classList.toggle('session-billable-btn--active', enabled);
}

function reindexQuickStartTaskRows() {
  if (!quickStartTaskList) return;
  quickStartTaskList.querySelectorAll('[data-task-row]').forEach((row, index) => {
    row.dataset.taskRow = String(index);
    const removeBtn = row.querySelector('[data-quick-start-remove-task]');
    if (removeBtn) removeBtn.dataset.quickStartRemoveTask = String(index);
  });
}

function quickStartTaskRowMarkup(index, task = {}) {
  const text = escapeHtml(task.text || '');
  const limit = task.limitMs > 0
    ? escapeHtml(formatLimitField(task.limitMs))
    : escapeHtml(task.limitValue || '');
  const windowStart = task.windowStartMinutes == null ? '' : String(task.windowStartMinutes);
  const scheduledDate = isDateKey(task.scheduledDate) ? task.scheduledDate : '';
  const color = normalizeGanttColor(task.ganttColor) || '';
  return `
    <div class="template-editor-row" data-task-row="${index}" data-window-start="${escapeHtml(windowStart)}" data-scheduled-date="${escapeHtml(scheduledDate)}" data-gantt-color="${escapeHtml(color)}">
      <input class="template-editor-input template-editor-task-text" type="text" value="${text}" placeholder="Task" autocomplete="off" />
      <input class="template-editor-input template-editor-limit template-editor-task-limit" type="text" value="${limit}" placeholder="20m" autocomplete="off" />
      <button type="button" class="template-row-btn template-row-btn--danger" data-quick-start-remove-task="${index}" aria-label="Remove task">×</button>
    </div>
  `;
}

function appendQuickStartTaskRow({ focus = true } = {}) {
  if (!quickStartTaskList) return null;
  const index = quickStartTaskList.querySelectorAll('[data-task-row]').length;
  const holder = document.createElement('div');
  holder.innerHTML = quickStartTaskRowMarkup(index);
  const row = holder.firstElementChild;
  quickStartTaskList.appendChild(row);
  const textInput = row.querySelector('.template-editor-task-text');
  if (focus && textInput) textInput.focus();
  updateQuickStartConfirmEnabled();
  return row;
}

function resetQuickStartTaskList() {
  if (!quickStartTaskList) return;
  quickStartTaskList.innerHTML = quickStartTaskRowMarkup(0);
}

function readQuickStartTaskRow(row) {
  const text = row.querySelector('.template-editor-task-text')?.value || '';
  const limitValue = row.querySelector('.template-editor-task-limit')?.value || '';
  const parsed = parseTaskInput(text, limitValue);
  const windowRaw = row.dataset.windowStart;
  const windowStartMinutes = windowRaw === undefined || windowRaw === '' ? null : Number(windowRaw);
  const scheduledDate = isDateKey(row.dataset.scheduledDate) ? row.dataset.scheduledDate : null;
  return {
    text: parsed.text,
    limitMs: parsed.limitMs,
    windowStartMinutes: parsed.limitMs > 0 && Number.isFinite(windowStartMinutes) ? windowStartMinutes : null,
    scheduledDate: parsed.limitMs > 0 && Number.isFinite(windowStartMinutes) ? scheduledDate : null,
    ganttColor: normalizeGanttColor(row.dataset.ganttColor),
  };
}

function collectQuickStartTasks() {
  if (!quickStartTaskList) return [];
  return [...quickStartTaskList.querySelectorAll('[data-task-row]')]
    .map(readQuickStartTaskRow)
    .filter((task) => task.text);
}

function updateQuickStartConfirmEnabled() {
  if (!quickStartConfirmBtn) return;
  quickStartConfirmBtn.disabled = collectQuickStartTasks().length === 0;
}

function updateQuickStartSchedulerButton() {
  const enabled = isLabsFeatureEnabled('scheduler');
  quickStartSchedulerBtn?.classList.toggle('hidden', !enabled);
  if (quickStartSchedulerBtn) quickStartSchedulerBtn.hidden = !enabled;
}

function applyQuickStartTasksFromScheduler() {
  const session = quickStartSchedulerDraft;
  if (!session || !quickStartTaskList) return;
  const timeline = getPlacementTimeline(session);
  const tasks = session.tasks.filter((task) => (task.text || '').trim() && !task.freeTime);
  const placed = [];
  const loose = [];
  tasks.forEach((task) => {
    const offset = taskOffsetOnTimeline(task, timeline);
    if (offset == null) loose.push(task);
    else placed.push({ task, offset });
  });
  placed.sort((a, b) => a.offset - b.offset);
  const ordered = [...placed.map((item) => item.task), ...loose];
  if (!ordered.length) resetQuickStartTaskList();
  else quickStartTaskList.innerHTML = ordered.map((task, index) => quickStartTaskRowMarkup(index, task)).join('');
  updateQuickStartConfirmEnabled();
}

function openQuickStartScheduler() {
  if (!isLabsFeatureEnabled('quickStart') || !isLabsFeatureEnabled('scheduler')) return;
  const previous = quickStartSchedulerDraft;
  const name = (quickStartSessionNameInput?.value || '').trim() || QUICK_START_DEFAULT_NAME;
  quickStartSchedulerDraft = {
    id: QUICK_START_SESSION_ID,
    name,
    tasks: collectQuickStartTasks().map((task) => normalizeBraindumpTask(task)),
    windowStartMinutes: previous?.windowStartMinutes ?? null,
    windowEndMinutes: previous?.windowEndMinutes ?? null,
  };
  openGanttChart('quickStart', QUICK_START_SESSION_ID);
}

function openQuickStartModal() {
  if (!isLabsFeatureEnabled('quickStart')) return;
  quickStartBillableDraft = createQuickStartBillableDraft();
  if (quickStartSessionNameInput) quickStartSessionNameInput.value = '';
  resetQuickStartTaskList();
  quickStartSchedulerDraft = null;
  quickStartDesignSprint = false;
  updateQuickStartDesignSprintUi();
  updateQuickStartBillableButton();
  updateQuickStartSchedulerButton();
  updateQuickStartConfirmEnabled();
  quickStartModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    quickStartTaskList?.querySelector('.template-editor-task-text')?.focus();
  });
}

let newSessionMenuAnchor = null;

function hideNewSessionMenu() {
  newSessionMenu?.classList.add('hidden');
  newSessionMenuAnchor?.setAttribute('aria-expanded', 'false');
  newSessionMenuAnchor = null;
}

function showNewSessionMenu(anchor) {
  if (!newSessionMenu || !anchor) return;
  hideNewSessionMenu();
  newSessionMenuAnchor = anchor;
  anchor.setAttribute('aria-haspopup', 'menu');
  anchor.setAttribute('aria-expanded', 'true');
  newSessionMenu.classList.remove('hidden');
  const rect = anchor.getBoundingClientRect();
  const menuWidth = newSessionMenu.offsetWidth;
  let left = rect.left;
  if (left + menuWidth > window.innerWidth - 8) {
    left = Math.max(8, rect.right - menuWidth);
  }
  newSessionMenu.style.left = `${left}px`;
  newSessionMenu.style.top = `${rect.bottom + 6}px`;
}

function handleNewSessionButtonClick(event) {
  event.stopPropagation();
  const button = event.currentTarget;
  if (!isLabsFeatureEnabled('quickStart')) {
    hideNewSessionMenu();
    createPlannedSession();
    return;
  }
  if (newSessionMenuAnchor === button && newSessionMenu && !newSessionMenu.classList.contains('hidden')) {
    hideNewSessionMenu();
    return;
  }
  showNewSessionMenu(button);
}

function updateQuickStartButtonVisibility() {
  const enabled = isLabsFeatureEnabled('quickStart');
  document.querySelectorAll('.plan-session-btn--icon').forEach((button) => {
    button.setAttribute('aria-haspopup', enabled ? 'menu' : 'false');
    if (!enabled) button.setAttribute('aria-expanded', 'false');
  });
  if (!enabled) {
    hideNewSessionMenu();
    if (quickStartModal && !quickStartModal.classList.contains('hidden')) closeQuickStartModal();
  }
}

function updateQuickStartDesignSprintUi() {
  const visible = isLabsFeatureEnabled('designSprints');
  if (!visible) quickStartDesignSprint = false;
  if (quickStartDesignSprintRow) {
    quickStartDesignSprintRow.classList.toggle('hidden', !visible);
    quickStartDesignSprintRow.hidden = !visible;
  }
  if (!quickStartDesignSprintBtn) return;
  const on = visible && quickStartDesignSprint;
  quickStartDesignSprintBtn.classList.toggle('design-sprint-toggle-btn--on', on);
  quickStartDesignSprintBtn.setAttribute('aria-checked', on ? 'true' : 'false');
  quickStartDesignSprintBtn.title = on ? 'Sprint on' : 'Sprint off';
}

function toggleQuickStartDesignSprint() {
  if (!isLabsFeatureEnabled('designSprints')) return;
  quickStartDesignSprint = !quickStartDesignSprint;
  updateQuickStartDesignSprintUi();
}

function updateDesignSprintToggleVisibility() {
  if (!designSprintToggleBtn) return;
  const visible = isLabsFeatureEnabled('designSprints');
  designSprintToggleBtn.classList.toggle('hidden', !visible);
  designSprintToggleBtn.hidden = !visible;
  designSprintToggleBtn.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function updateDesignSprintToggleUi() {
  if (!designSprintToggleBtn) return;
  const on = !!state.designSprintEnabled && isLabsFeatureEnabled('designSprints');
  designSprintToggleBtn.classList.toggle('design-sprint-toggle-btn--on', on);
  designSprintToggleBtn.setAttribute('aria-checked', on ? 'true' : 'false');
  designSprintToggleBtn.title = on ? 'Sprint mode on' : 'Sprint mode off';
}

function toggleDesignSprintEnabled() {
  if (!isLabsFeatureEnabled('designSprints')) return;
  state.designSprintEnabled = !state.designSprintEnabled;
  updateDesignSprintToggleUi();
  if (!isInitializing) persist();
}

function resolveDesignSprintModeForSessionStart() {
  if (!isLabsFeatureEnabled('designSprints') || !state.designSprintEnabled) {
    return false;
  }
  return getIncompleteTasksMissingLimits().length === 0;
}

function closeQuickStartModal() {
  if (ganttTarget?.kind === 'quickStart' && ganttModal && !ganttModal.classList.contains('hidden')) {
    closeGanttChart();
  }
  if (!billableModal.classList.contains('hidden') && pendingBillableSessionId === QUICK_START_SESSION_ID) {
    closeBillableModal(true);
  }
  quickStartModal.classList.add('hidden');
  quickStartBillableDraft = null;
  quickStartSchedulerDraft = null;
}

function handleQuickStartTaskListKeydown(e) {
  const start = matchesShortcut(e, 'quickStartStart');
  const add = matchesShortcut(e, 'quickStartAddTask');
  if (!start && !add) return;

  const target = e.target;
  if (!target.matches('.template-editor-task-text, .template-editor-task-limit')) return;

  const row = target.closest('[data-task-row]');
  if (!row) return;

  const text = row.querySelector('.template-editor-task-text')?.value?.trim();
  if (!text) return;

  e.preventDefault();
  e.stopPropagation();

  if (start) {
    if (!quickStartConfirmBtn?.disabled) startQuickStartSession();
    return;
  }

  appendQuickStartTaskRow({ focus: true });
}

function handleQuickStartSessionNameKeydown(e) {
  const start = matchesShortcut(e, 'quickStartStart');
  const add = matchesShortcut(e, 'quickStartAddTask');
  if (!start && !add) return;

  e.preventDefault();
  e.stopPropagation();

  if (start) {
    if (!quickStartConfirmBtn?.disabled) startQuickStartSession();
    return;
  }

  quickStartTaskList?.querySelector('.template-editor-task-text')?.focus();
}

function handleQuickStartModalClick(e) {
  const removeBtn = e.target.closest('[data-quick-start-remove-task]');
  if (removeBtn) {
    const row = removeBtn.closest('[data-task-row]');
    if (!row || !quickStartTaskList) return;
    const rows = quickStartTaskList.querySelectorAll('[data-task-row]');
    if (rows.length <= 1) {
      row.querySelector('.template-editor-task-text').value = '';
      row.querySelector('.template-editor-task-limit').value = '';
      updateQuickStartConfirmEnabled();
      row.querySelector('.template-editor-task-text')?.focus();
      return;
    }
    row.remove();
    reindexQuickStartTaskRows();
    updateQuickStartConfirmEnabled();
    return;
  }

  if (e.target.closest('#quick-start-add-task-btn')) {
    appendQuickStartTaskRow({ focus: true });
  }
}

function startQuickStartSession() {
  if (!isLabsFeatureEnabled('quickStart')) return;
  const tasks = collectQuickStartTasks();
  if (tasks.length === 0) return;

  const name = (quickStartSessionNameInput?.value || '').trim() || QUICK_START_DEFAULT_NAME;
  const draft = quickStartBillableDraft || createQuickStartBillableDraft();
  const rateSettings = normalizeQuickStartRateSettings(draft);
  const asDesignSprint = isLabsFeatureEnabled('designSprints') && quickStartDesignSprint;

  if (asDesignSprint) {
    const missing = tasks.filter((task) => !task.limitMs || task.limitMs <= 0);
    if (missing.length > 0) {
      const taskList = missing.map((task) => `• ${task.text}`).join('\n');
      showAppAlert(`Add a time limit to every task before starting a Sprint.\n\n${taskList}`, {
        title: 'Sprint',
      });
      return;
    }
  }

  if (rateSettings.hourlyRateEnabled && !(rateSettings.hourlyRate > 0)) {
    showAppAlert('Enter an hourly rate to track billable time.', { title: 'Hourly rate required' });
    openBillableModal(QUICK_START_SESSION_ID);
    return;
  }

  if (hasArchivableProgress()) {
    archiveCurrentSession('abandoned');
  }

  retainCompletedSchedule(state.sessionTasks.filter((task) => task.completed), true);
  parkIncompleteQueueTasks();

  state.quickStartRateSettings = rateSettings;
  state.designSprintMode = asDesignSprint;
  const startedAt = Date.now();
  state.sessionTasks = tasks.map((task, index) => toSessionTaskFromBraindump({
    ...task,
    createdAt: startedAt + index,
  }, {
    sourceSessionId: QUICK_START_SESSION_ID,
    sourceSessionName: name,
  }));
  state.currentIndex = 0;
  resetSessionProgressState();
  clearSelection();
  closeQuickStartModal();
  persist();
  beginFreshSession();
  if (state.designSprintMode) {
    requestAnimationFrame(() => {
      syncDesignSprintAfterLayout();
      openDesignSprintShortcutModal();
    });
  }
}

function updateSourceSessionNameForSession(sessionId, name) {
  state.plannedSessions.forEach((session) => {
    session.tasks.forEach((task) => {
      if (task.sourceSessionId === sessionId) task.sourceSessionName = name;
    });
  });
  state.sessionTasks.forEach((task) => {
    if (task.sourceSessionId === sessionId) task.sourceSessionName = name;
  });
  state.sessionHistory.forEach((entry) => {
    if (getHistoryEntrySourceSessionId(entry) !== sessionId) return;
    entry.name = name;
    entry.tasks.forEach((task) => {
      if (task.sourceSessionId === sessionId) task.sourceSessionName = name;
    });
  });
  if (isSessionInProgress() && state.sessionTasks.some((task) => task.sourceSessionId === sessionId)) {
    state.activeSessionName = name;
  }
}

function savePlannedSessionName(sessionId, name) {
  const session = getPlannedSession(sessionId);
  if (!session || isReservedPlannedSession(sessionId)) return;
  const trimmed = name.trim();
  if (!trimmed) return;
  if (state.pendingNewSessionId === sessionId) state.pendingNewSessionId = null;
  session.name = trimmed;
  updateSourceSessionNameForSession(sessionId, trimmed);
  state.renamingSessionId = null;
  persist();
  renderEditView();
  if (!historyModal.classList.contains('hidden')) {
    refreshHistoryModalPanels();
  }
}

function removePlannedSessionFromList(sessionId) {
  if (isReservedPlannedSession(sessionId)) return null;

  const sessionIndex = state.plannedSessions.findIndex((session) => session.id === sessionId);
  if (sessionIndex === -1) return null;

  const session = state.plannedSessions[sessionIndex];
  session.tasks.forEach((task) => state.selectedTasks.delete(task));

  state.plannedSessions.splice(sessionIndex, 1);

  state.expandedSessionIds.delete(sessionId);
  state.activeAddSessionIds.delete(sessionId);
  if (state.lastAddSessionId === sessionId) {
    state.lastAddSessionId = null;
  }
  if (state.renamingSessionId === sessionId) {
    state.renamingSessionId = null;
  }
  if (state.pendingNewSessionId === sessionId) {
    state.pendingNewSessionId = null;
  }

  return session;
}

function archivePlannedSession(sessionId) {
  const session = removePlannedSessionFromList(sessionId);
  if (!session) return;

  clearSessionFocusIfRemoved(sessionId);

  state.archivedPlannedSessions.unshift(normalizeArchivedPlannedSession({
    ...session,
    archivedAt: Date.now(),
  }));

  persist();
  renderEditView();
  closeArchiveSessionModal();
  if (!historyModal.classList.contains('hidden')) {
    refreshHistoryModalPanels();
  }
}

function openArchiveSessionModal(sessionId) {
  if (isReservedPlannedSession(sessionId)) return;

  const session = getPlannedSession(sessionId);
  if (!session) return;

  pendingArchiveSessionId = sessionId;
  const taskCount = session.tasks.length;
  const taskLabel = taskCount === 1 ? 'task' : 'tasks';

  archiveSessionMessage.textContent = taskCount === 0
    ? `Archive ${session.name}? You can restore it from Session History.`
    : `Archive ${session.name} and its ${taskCount} ${taskLabel}? You can restore it from Session History.`;

  archiveSessionModal.classList.remove('hidden');
}

function closeArchiveSessionModal() {
  pendingArchiveSessionId = null;
  archiveSessionModal.classList.add('hidden');
  if (!deleteSessionForeverModal.classList.contains('hidden')) {
    closeDeleteSessionForeverModal();
  }
}

function deletePlannedSessionForever(sessionId) {
  if (!removePlannedSessionFromList(sessionId)) return;

  clearSessionFocusIfRemoved(sessionId);

  persist();
  renderEditView();
  closeArchiveSessionModal();
  closeDeleteSessionForeverModal();
  if (!historyModal.classList.contains('hidden')) {
    refreshHistoryModalPanels();
  }
}

function deleteArchivedPlannedSessionForever(sessionId) {
  const archiveIndex = state.archivedPlannedSessions.findIndex((session) => session.id === sessionId);
  if (archiveIndex === -1) return;

  state.archivedPlannedSessions.splice(archiveIndex, 1);
  expandedArchivedSessionIds.delete(sessionId);

  persist();
  closeDeleteSessionForeverModal();
  refreshHistoryModalPanels();
}

function openDeleteSessionForeverModal(sessionId, source) {
  let session = null;
  let message = '';

  if (source === 'planned') {
    session = getPlannedSession(sessionId);
    if (!session) return;
    const taskCount = session.tasks.length;
    const taskLabel = taskCount === 1 ? 'task' : 'tasks';
    message = taskCount === 0
      ? `Delete ${session.name} forever? You can undo this with ${shortcutLabel('undo')}.`
      : `Delete ${session.name} and its ${taskCount} ${taskLabel} forever? You can undo this with ${shortcutLabel('undo')}.`;
  } else {
    session = getArchivedPlannedSession(sessionId);
    if (!session) return;
    const taskCount = session.tasks.length;
    const taskLabel = taskCount === 1 ? 'task' : 'tasks';
    message = taskCount === 0
      ? `Delete ${session.name} forever? You can undo this with ${shortcutLabel('undo')}.`
      : `Delete ${session.name} and its ${taskCount} ${taskLabel} forever? You can undo this with ${shortcutLabel('undo')}.`;
  }

  pendingDeleteForeverSessionId = sessionId;
  pendingDeleteForeverSource = source;
  deleteSessionForeverMessage.textContent = message;
  deleteSessionForeverModal.classList.remove('hidden');
}

function closeDeleteSessionForeverModal() {
  pendingDeleteForeverSessionId = null;
  pendingDeleteForeverSource = null;
  deleteSessionForeverModal.classList.add('hidden');
}

function confirmDeleteSessionForever() {
  if (!pendingDeleteForeverSessionId || !pendingDeleteForeverSource) return;

  if (pendingDeleteForeverSource === 'planned') {
    deletePlannedSessionForever(pendingDeleteForeverSessionId);
  } else {
    deleteArchivedPlannedSessionForever(pendingDeleteForeverSessionId);
  }
}

function openDeletePlannedSessionForeverFromArchiveModal() {
  if (!pendingArchiveSessionId) return;
  openDeleteSessionForeverModal(pendingArchiveSessionId, 'planned');
}

function restoreArchivedPlannedSession(sessionId) {
  const archiveIndex = state.archivedPlannedSessions.findIndex((session) => session.id === sessionId);
  if (archiveIndex === -1) return;

  if (getPlannedSession(sessionId)) {
    showAppAlert('A session with this name already exists in your list.', { title: 'Cannot restore' });
    return;
  }

  const archived = state.archivedPlannedSessions.splice(archiveIndex, 1)[0];
  const { archivedAt: _archivedAt, ...sessionData } = archived;
  state.plannedSessions.push(normalizePlannedSession(sessionData));
  normalizePlannedSessionOrder();
  state.expandedSessionIds.add(sessionId);
  expandedArchivedSessionIds.delete(sessionId);

  persist();
  if (state.mode === 'edit') renderEditView();
  refreshHistoryModalPanels();
}

function updateBillableModalUI(session) {
  const enabled = !!session.hourlyRateEnabled;
  billableToggleBtn.setAttribute('aria-checked', enabled ? 'true' : 'false');
  billableToggleStatus.textContent = enabled ? 'On' : 'Off';
  billableToggleStatus.classList.toggle('billable-toggle-status--on', enabled);
  billableRateRow.classList.toggle('hidden', !enabled);
  billableRoundRow.classList.toggle('hidden', !enabled);

  const roundMinutes = session.billableRoundMinutes;
  const showRoundScope = enabled && roundMinutes != null;
  billableRoundScopeRow.classList.toggle('hidden', !showRoundScope);
  billableRateInput.value = formatHourlyRateField(session.hourlyRate);

  billableRoundOptions.querySelectorAll('.billable-round-option').forEach((btn) => {
    const value = btn.dataset.roundMinutes;
    const isSelected = value === ''
      ? roundMinutes == null
      : Number(value) === roundMinutes;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-option--selected', isSelected);
  });

  const roundScope = normalizeBillableRoundScope(session.billableRoundScope);
  billableRoundScopeOptions.querySelectorAll('.billable-round-scope-option').forEach((btn) => {
    const isSelected = btn.dataset.roundScope === roundScope;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-scope-option--selected', isSelected);
  });
}

function commitBillableRateFromInput() {
  const session = getBillableModalTarget();
  if (!session || !billableRateInput) return;
  session.hourlyRate = parseHourlyRate(billableRateInput.value);
}

function openBillableModal(sessionId) {
  const session = sessionId === QUICK_START_SESSION_ID && quickStartBillableDraft
    ? quickStartBillableDraft
    : getPlannedSession(sessionId);
  if (!session) return;

  pendingBillableSessionId = sessionId;
  billableSnapshot = {
    hourlyRateEnabled: session.hourlyRateEnabled,
    hourlyRate: session.hourlyRate,
    billableRoundMinutes: session.billableRoundMinutes,
    billableRoundScope: session.billableRoundScope,
  };
  if (session.hourlyRateEnabled) applyProfileBillableDefaults(session);

  const displayName = sessionId === QUICK_START_SESSION_ID
    ? (quickStartSessionNameInput?.value?.trim() || QUICK_START_DEFAULT_NAME)
    : session.name;
  billableModalTitle.textContent = `Billable · ${displayName}`;
  billableModal.classList.toggle(
    'clear-session-modal--stacked',
    sessionId === QUICK_START_SESSION_ID && !quickStartModal.classList.contains('hidden'),
  );
  updateBillableModalUI(session);
  billableModal.classList.remove('hidden');

  if (session.hourlyRateEnabled) {
    requestAnimationFrame(() => {
      billableRateInput.focus();
      billableRateInput.select();
    });
  }
}

function closeBillableModal(revert = false) {
  if (revert && pendingBillableSessionId && billableSnapshot) {
    const session = getBillableModalTarget();
    if (session) {
      session.hourlyRateEnabled = billableSnapshot.hourlyRateEnabled;
      session.hourlyRate = billableSnapshot.hourlyRate;
      session.billableRoundMinutes = billableSnapshot.billableRoundMinutes;
      session.billableRoundScope = billableSnapshot.billableRoundScope;
    }
  }

  const wasQuickStart = pendingBillableSessionId === QUICK_START_SESSION_ID;
  pendingBillableSessionId = null;
  billableSnapshot = null;
  billableModal.classList.add('hidden');
  billableModal.classList.remove('clear-session-modal--stacked');
  if (wasQuickStart) {
    updateQuickStartBillableButton();
  } else {
    renderEditView();
  }

  if (state.mode === 'focus') {
    if (state.timerView === 'earnings' && !canShowEarningsView()) {
      state.timerView = 'session';
    }
    updateTimerDisplay();
  }
}

function saveBillableModal() {
  const session = getBillableModalTarget();
  if (!session) {
    closeBillableModal(false);
    return;
  }

  commitBillableRateFromInput();
  if (session.hourlyRateEnabled && !(session.hourlyRate > 0)) {
    showAppAlert('Enter an hourly rate to track billable time.', { title: 'Hourly rate required' });
    requestAnimationFrame(() => {
      billableRateInput.focus();
      billableRateInput.select();
    });
    return;
  }

  if (pendingBillableSessionId === QUICK_START_SESSION_ID) {
    state.quickStartRateSettings = normalizeQuickStartRateSettings(session);
  } else {
    persist();
  }
  closeBillableModal(false);
}

function setBillableRoundMinutes(roundMinutes) {
  const session = getBillableModalTarget();
  if (!session) return;
  commitBillableRateFromInput();
  session.billableRoundMinutes = normalizeBillableRoundMinutes(roundMinutes);
  updateBillableModalUI(session);
}

function setBillableRoundScope(roundScope) {
  const session = getBillableModalTarget();
  if (!session) return;
  commitBillableRateFromInput();
  session.billableRoundScope = normalizeBillableRoundScope(roundScope);
  updateBillableModalUI(session);
}

function readSessionWindowDraft() {
  return {
    start: parseWindowField(sessionWindowStartInput.value),
    end: parseWindowField(sessionWindowEndInput.value),
  };
}

function updateSessionWindowFit() {
  const session = getPlannedSession(pendingSessionWindowId);
  const totalMs = session ? getPlannedSessionEstimateTotalMs(session.id) : 0;
  const { start, end } = readSessionWindowDraft();
  const windowMs = start.minutes != null && end.minutes != null && start.minutes !== end.minutes
    ? getSessionWindowDurationMs({
      windowStartMinutes: start.minutes,
      windowEndMinutes: end.minutes,
    })
    : null;
  const text = sessionWindowFitText(totalMs, windowMs);
  sessionWindowFit.textContent = text;
  sessionWindowFit.classList.toggle('hidden', !text);
  sessionWindowFit.classList.toggle('session-window-fit--over', !!(text && totalMs > windowMs));
}

function openSessionWindowModal(sessionId) {
  const session = getPlannedSession(sessionId);
  if (!session) return;

  pendingSessionWindowId = sessionId;
  sessionWindowModalTitle.textContent = `Time · ${session.name}`;
  sessionWindowStartInput.value = formatClockMinutes(session.windowStartMinutes);
  sessionWindowEndInput.value = formatClockMinutes(session.windowEndMinutes);
  updateSessionWindowFit();
  sessionWindowModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    sessionWindowStartInput.focus();
    sessionWindowStartInput.select();
  });
}

function closeSessionWindowModal() {
  pendingSessionWindowId = null;
  sessionWindowModal.classList.add('hidden');
  renderEditView();
}

function applySessionWindow(startMinutes, endMinutes) {
  const session = getPlannedSession(pendingSessionWindowId);
  if (!session) {
    closeSessionWindowModal();
    return;
  }
  session.windowStartMinutes = startMinutes;
  session.windowEndMinutes = endMinutes;
  clampTasksToSessionWindow(session);
  persist();
  closeSessionWindowModal();
}

function saveSessionWindowModal() {
  const session = getPlannedSession(pendingSessionWindowId);
  if (!session) {
    closeSessionWindowModal();
    return;
  }

  const { start, end } = readSessionWindowDraft();
  if (start.empty && end.empty) {
    applySessionWindow(null, null);
    return;
  }
  if (start.empty || end.empty) {
    showAppAlert('Enter both a start and an end time.', { title: 'Session time' });
    return;
  }
  if (start.minutes == null || end.minutes == null) {
    showAppAlert('Use a time like 10:00 AM.', { title: 'Session time' });
    return;
  }
  if (start.minutes === end.minutes) {
    showAppAlert('End time needs to be different from the start time.', { title: 'Session time' });
    return;
  }

  applySessionWindow(start.minutes, end.minutes);
}

function clearSessionWindowModal() {
  const session = getPlannedSession(pendingSessionWindowId);
  if (!session) {
    closeSessionWindowModal();
    return;
  }
  applySessionWindow(null, null);
}

function getPlacementTimeline(session) {
  if (
    session
    && session.windowStartMinutes != null
    && session.windowEndMinutes != null
    && session.windowStartMinutes !== session.windowEndMinutes
  ) {
    const span = windowSpanMinutes(session);
    if (span > 0) {
      return {
        start: session.windowStartMinutes,
        span,
        hasWindow: true,
        label: `${formatClockMinutes(session.windowStartMinutes)}–${formatClockMinutes(session.windowEndMinutes)}`,
      };
    }
  }
  return { start: 0, span: 24 * 60, hasWindow: false, label: 'Full day' };
}

function timelineClock(timeline, offsetMinutes) {
  return (timeline.start + Math.round(offsetMinutes) + 1440 * 8) % 1440;
}

function timelineOffset(timeline, clockMinutes) {
  if (!timeline || clockMinutes == null) return null;
  return (clockMinutes - timeline.start + 1440) % 1440;
}

function ganttSnapSize(span) {
  return span >= GANTT_SNAP_MINUTES ? GANTT_SNAP_MINUTES : 1;
}

function ganttMinDuration(span, count) {
  const room = Math.max(1, Math.floor(span / Math.max(count, 1)));
  return Math.min(ganttSnapSize(span), room);
}

function ganttPairFloor(minDur, pair) {
  if (pair >= minDur * 2) return minDur;
  return 1;
}

function fitDurationsToSpan(durs, span) {
  if (!durs.length || span <= 0) return [];
  const count = durs.length;
  const minDur = ganttMinDuration(span, count);
  const next = durs.map((dur) => Math.max(1, Math.round(dur)));
  const sum = next.reduce((total, dur) => total + dur, 0);
  if (sum <= span) return next;
  if (minDur * count >= span) {
    const each = Math.floor(span / count);
    const even = next.map(() => each);
    let remainder = span - each * count;
    for (let i = 0; i < even.length && remainder > 0; i += 1) {
      even[i] += 1;
      remainder -= 1;
    }
    return even;
  }
  const scale = span / sum;
  const scaled = next.map((dur) => Math.max(minDur, Math.floor(dur * scale)));
  let spare = span - scaled.reduce((total, dur) => total + dur, 0);
  for (let i = 0; i < scaled.length && spare > 0; i += 1) {
    scaled[i] += 1;
    spare -= 1;
  }
  let extra = scaled.reduce((total, dur) => total + dur, 0) - span;
  for (let i = scaled.length - 1; i >= 0 && extra > 0; i -= 1) {
    const give = Math.min(extra, Math.max(0, scaled[i] - minDur));
    scaled[i] -= give;
    extra -= give;
  }
  return scaled;
}

function packTaskChain(tasks, timeline, { onlyPlaced = false } = {}) {
  if (!timeline || !tasks) return false;
  const timed = tasks.filter((task) => {
    if (!(task.limitMs > 0)) return false;
    if (onlyPlaced && task.windowStartMinutes == null) return false;
    return true;
  });
  const durs = fitDurationsToSpan(
    timed.map((task) => Math.max(1, Math.round(task.limitMs / 60000))),
    timeline.span,
  );
  const timedSet = new Set(timed);
  let offset = 0;
  let changed = false;
  timed.forEach((task, index) => {
    const limitMs = durs[index] * 60000;
    const start = timelineClock(timeline, offset);
    if (task.limitMs !== limitMs || task.windowStartMinutes !== start) {
      task.limitMs = limitMs;
      task.windowStartMinutes = start;
      changed = true;
    }
    offset += durs[index];
  });
  tasks.forEach((task) => {
    if (timedSet.has(task)) return;
    if (onlyPlaced && task.limitMs > 0) return;
    if (task.windowStartMinutes != null) {
      clearTaskSchedule(task);
      changed = true;
    }
  });
  return changed;
}

function tasksOnScheduleDay(tasks, task) {
  if (!task?.scheduledDate) return tasks;
  return tasks.filter((item) => !item.scheduledDate || item.scheduledDate === task.scheduledDate);
}

function chainForTask(task) {
  if (!task) return null;
  const planned = state.plannedSessions.find((session) => session.tasks.includes(task));
  if (planned) {
    return {
      tasks: tasksOnScheduleDay(planned.tasks, task),
      timeline: getPlacementTimeline(planned),
      session: planned,
    };
  }
  if (!state.sessionTasks.includes(task)) return null;
  const session = getSessionWithWindow(task.sourceSessionId);
  const tasks = state.sessionTasks.filter(
    (item) => item.sourceSessionId === task.sourceSessionId && !item.freeTime,
  );
  return { tasks: tasksOnScheduleDay(tasks, task), timeline: getPlacementTimeline(session), session };
}

function getGanttSession() {
  if (!ganttTarget) return null;
  if (ganttTarget.kind === 'quickStart') return quickStartSchedulerDraft;
  return getSessionWithWindow(ganttTarget.sessionId);
}

function weekSchedulerAvailable() {
  return isLabsFeatureEnabled('scheduler') && ganttTarget?.kind !== 'quickStart';
}

function isGanttWeekView() {
  return ganttView === 'week' && weekSchedulerAvailable() && !sprintSchedulerOpen;
}

function ganttEntryOnDay(task) {
  if (task?.freeTime) return false;
  if (!taskIsScheduled(task)) return true;
  return !isDateKey(task.scheduledDate) || task.scheduledDate === todayDateKey();
}

function getDayGanttEntries() {
  if (!ganttTarget) return [];
  if (ganttTarget.kind === 'planned' || ganttTarget.kind === 'quickStart') {
    const session = ganttTarget.kind === 'quickStart'
      ? quickStartSchedulerDraft
      : getPlannedSession(ganttTarget.sessionId);
    if (!session) return [];
    return session.tasks
      .map((task, index) => ({
        task,
        index,
        store: ganttTarget.kind === 'quickStart' ? 'quickStart' : 'planned',
        sessionId: session.id,
        sessionName: session.name || 'Session',
      }))
      .filter(({ task }) => ganttEntryOnDay(task));
  }
  return state.sessionTasks
    .map((task, index) => ({
      task,
      index,
      store: 'queue',
      sessionId: task.sourceSessionId || '',
      sessionName: task.sourceSessionName || 'Queue',
    }))
    .filter(({ task }) => task.sourceSessionId === ganttTarget.sessionId && ganttEntryOnDay(task));
}

function getWeekGanttEntries() {
  const entries = [];
  state.plannedSessions.forEach((session) => {
    (session.tasks || []).forEach((task) => {
      if (task.freeTime) return;
      entries.push({
        task,
        index: entries.length,
        store: 'planned',
        sessionId: session.id,
        sessionName: session.name || 'Session',
      });
    });
  });
  state.sessionTasks.forEach((task) => {
    if (task.freeTime) return;
    entries.push({
      task,
      index: entries.length,
      store: 'queue',
      sessionId: task.sourceSessionId || '',
      sessionName: task.sourceSessionName || 'Queue',
    });
  });
  return entries;
}

function getGanttEntries() {
  if (!ganttTarget) return [];
  if (isGanttWeekView()) return getWeekGanttEntries();
  return getDayGanttEntries();
}

function fullDayTimeline() {
  return { start: 0, span: 24 * 60, hasWindow: false, label: 'Full day' };
}

function getWeekWindowTimeline() {
  return getPlacementTimeline({
    windowStartMinutes: state.weekWindowStartMinutes,
    windowEndMinutes: state.weekWindowEndMinutes,
  });
}

function weekEntriesOnDate(date) {
  return getWeekGanttEntries().filter((entry) => (
    taskIsScheduled(entry.task) && entry.task.scheduledDate === date
  ));
}

function ganttWeekDayTimeline() {
  return { start: 0, span: 24 * 60, hasWindow: false, label: 'Full day' };
}

function timelineForDate() {
  return ganttWeekDayTimeline();
}

function weekDates() {
  const start = currentScheduleWindowStartKey();
  return Array.from({ length: scheduleDayCount() }, (_, index) => addDateKeys(start, index));
}

function dateIsShownOnSchedule(date) {
  const parsed = parseDateKey(date);
  if (!parsed) return false;
  return !normalizeHiddenWeekdays(state.hiddenWeekdays).includes(parsed.getDay());
}

function visibleDatesBetween(start, end) {
  if (!isDateKey(start) || !isDateKey(end) || start > end) return [];
  const dates = [];
  for (let cursor = start; cursor <= end; cursor = addDateKeys(cursor, 1)) {
    if (dateIsShownOnSchedule(cursor)) dates.push(cursor);
  }
  return dates;
}

function visibleWeekDates() {
  if (ganttFocusToday) return [todayDateKey()];
  const dates = weekDates().filter((date) => dateIsShownOnSchedule(date));
  return dates.length ? dates : weekDates();
}

function scheduleWindowBufferDays() {
  return scheduleDayCount() * 2;
}

function resetGanttWeekLoadedRange() {
  ganttWeekLoadedStart = null;
  ganttWeekLoadedEnd = null;
}

function ensureGanttWeekLoadedRange(options = {}) {
  const start = currentScheduleWindowStartKey();
  const windowEnd = addDateKeys(start, scheduleDayCount() - 1);
  const buffer = scheduleWindowBufferDays();
  const neededStart = addDateKeys(start, -buffer);
  const neededEnd = addDateKeys(windowEnd, buffer);
  if (options.reset || !isDateKey(ganttWeekLoadedStart) || !isDateKey(ganttWeekLoadedEnd)) {
    ganttWeekLoadedStart = neededStart;
    ganttWeekLoadedEnd = neededEnd;
    return;
  }
  if (neededStart < ganttWeekLoadedStart) ganttWeekLoadedStart = neededStart;
  if (neededEnd > ganttWeekLoadedEnd) ganttWeekLoadedEnd = neededEnd;
}

function loadedWeekDates() {
  if (ganttFocusToday) return [todayDateKey()];
  ensureGanttWeekLoadedRange();
  const dates = visibleDatesBetween(ganttWeekLoadedStart, ganttWeekLoadedEnd);
  return dates.length ? dates : visibleWeekDates();
}

function firstVisibleScheduleDate(fromKey) {
  let cursor = isDateKey(fromKey) ? fromKey : todayDateKey();
  for (let index = 0; index < 7; index += 1) {
    if (dateIsShownOnSchedule(cursor)) return cursor;
    cursor = addDateKeys(cursor, 1);
  }
  return fromKey;
}

function ganttWeekHeadOffset() {
  return ganttChart?.querySelector('.gantt-week-head')?.offsetHeight || 0;
}

function ganttWeekRowScrollTop(date) {
  const scroller = ganttWeekScroller();
  const row = ganttChart?.querySelector(`.gantt-week-row[data-date="${date}"]`);
  if (!scroller || !row) return 0;
  const scrollerTop = scroller.getBoundingClientRect().top;
  const rowTop = row.getBoundingClientRect().top;
  return Math.max(0, scroller.scrollTop + (rowTop - scrollerTop) - ganttWeekHeadOffset());
}

function scrollGanttWeekToDate(date) {
  const scroller = ganttWeekScroller();
  if (!scroller || ganttFocusToday) return;
  const top = ganttWeekRowScrollTop(firstVisibleScheduleDate(date));
  ganttWeekLayoutLock = true;
  scroller.scrollTop = top;
  ganttWeekLastScrollTop = scroller.scrollTop;
  requestAnimationFrame(() => {
    ganttWeekLayoutLock = false;
  });
}

function captureGanttWeekScrollAnchor() {
  const scroller = ganttWeekScroller();
  if (!scroller || ganttFocusToday || !isGanttWeekView()) return null;
  const snapLine = scroller.getBoundingClientRect().top + ganttWeekHeadOffset();
  const rows = [...ganttChart.querySelectorAll('.gantt-week-row')];
  if (!rows.length) return { left: scroller.scrollLeft };
  let best = rows[0];
  let bestDist = Infinity;
  rows.forEach((row) => {
    const dist = Math.abs(row.getBoundingClientRect().top - snapLine);
    if (dist < bestDist) {
      best = row;
      bestDist = dist;
    }
  });
  return {
    date: best.dataset.date,
    delta: snapLine - best.getBoundingClientRect().top,
    left: scroller.scrollLeft,
  };
}

function restoreGanttWeekScrollAnchor(anchor) {
  const scroller = ganttWeekScroller();
  if (!scroller || !anchor) return;
  ganttWeekLayoutLock = true;
  if (anchor.date) {
    const row = ganttChart.querySelector(`.gantt-week-row[data-date="${anchor.date}"]`);
    if (row) {
      const target = ganttWeekRowScrollTop(anchor.date) + (anchor.delta || 0);
      scroller.scrollTop = Math.max(0, target);
    }
  }
  if (anchor.left != null) scroller.scrollLeft = anchor.left;
  ganttWeekLastScrollTop = scroller.scrollTop;
  requestAnimationFrame(() => {
    ganttWeekLayoutLock = false;
  });
}

function layoutGanttWeekDayRows() {
  if (!isGanttWeekView()) return;
  const scroller = ganttWeekScroller();
  const rows = [...(ganttChart?.querySelectorAll('.gantt-week-row') || [])];
  if (!scroller || !rows.length) return;
  if (ganttFocusToday) {
    rows.forEach((row) => {
      row.style.flex = '';
      row.style.height = '';
      row.style.minHeight = '';
    });
    return;
  }
  const minHeight = 64 * schedulerEditScale();
  const available = Math.max(minHeight, scroller.clientHeight - ganttWeekHeadOffset());
  const count = Math.max(1, visibleWeekDates().length);
  const height = Math.max(minHeight, available / count);
  rows.forEach((row) => {
    row.style.flex = '0 0 auto';
    row.style.height = `${height}px`;
    row.style.minHeight = `${height}px`;
  });
}

function ganttWeekTopDate() {
  const scroller = ganttWeekScroller();
  const rows = [...(ganttChart?.querySelectorAll('.gantt-week-row') || [])];
  if (!scroller || !rows.length) return currentScheduleWindowStartKey();
  const snapLine = scroller.getBoundingClientRect().top + ganttWeekHeadOffset();
  let chosen = rows[0];
  rows.forEach((row) => {
    if (row.getBoundingClientRect().top <= snapLine + 2) chosen = row;
  });
  return chosen?.dataset.date || currentScheduleWindowStartKey();
}

function syncGanttWeekRangeFromScroll() {
  if (!ganttWeekRange || ganttFocusToday) return;
  ganttWeekRange.textContent = formatWeekRangeLabel(ganttWeekTopDate());
}

function maybeExtendGanttWeekBuffer() {
  if (!isGanttWeekView() || ganttFocusToday || ganttWeekLayoutLock) return false;
  const scroller = ganttWeekScroller();
  if (!scroller) return false;
  ensureGanttWeekLoadedRange();
  const edge = Math.max(96, scroller.clientHeight * 0.65);
  const nearTop = scroller.scrollTop < edge;
  const nearBottom = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop < edge;
  if (!nearTop && !nearBottom) return false;
  const step = scheduleDayCount();
  if (nearTop) ganttWeekLoadedStart = addDateKeys(ganttWeekLoadedStart, -step);
  if (nearBottom) ganttWeekLoadedEnd = addDateKeys(ganttWeekLoadedEnd, step);
  ganttWeekScrollAnchor = captureGanttWeekScrollAnchor();
  ganttWeekJumpToWindow = false;
  renderWeekGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
  return true;
}

function commitGanttWeekScrollWindow() {
  ganttWeekDaySnapTimer = 0;
  if (!isGanttWeekView() || ganttFocusToday || ganttWeekLayoutLock) return;
  const date = ganttWeekTopDate();
  if (!date || currentScheduleWindowStartKey() === date) return;
  ganttWeekStartKey = date;
  syncGanttWindowControls();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function scheduleGanttWeekScrollCommit() {
  if (ganttWeekDaySnapTimer) clearTimeout(ganttWeekDaySnapTimer);
  ganttWeekDaySnapTimer = setTimeout(commitGanttWeekScrollWindow, 140);
}

function onGanttWeekScroll() {
  updateGanttWeekFades();
  if (!isGanttWeekView() || ganttFocusToday || ganttWeekLayoutLock) return;
  const scroller = ganttWeekScroller();
  if (!scroller) return;
  const top = scroller.scrollTop;
  if (Math.abs(top - ganttWeekLastScrollTop) < 0.5) return;
  ganttWeekLastScrollTop = top;
  ganttWeekScrollIntent = true;
  syncGanttWeekRangeFromScroll();
  maybeExtendGanttWeekBuffer();
  scheduleGanttWeekScrollCommit();
}

function jumpGanttWeekWindow() {
  ganttWeekJumpToWindow = true;
  resetGanttWeekLoadedRange();
}

function getGanttTimeline() {
  if (weekSchedulerAvailable()) return getWeekWindowTimeline();
  return getPlacementTimeline(getGanttSession());
}

function syncGanttTitle() {
  if (!ganttModalTitle) return;
  const week = isGanttWeekView();
  ganttModalTitle.textContent = week ? '' : `Scheduler · ${ganttHeadingName()}`;
  if (week) ganttModalTitle.setAttribute('aria-hidden', 'true');
  else ganttModalTitle.removeAttribute('aria-hidden');
  ganttModal?.setAttribute('aria-labelledby', week ? 'gantt-week-range' : 'gantt-modal-title');
}

function ganttHeadingName() {
  const session = getGanttSession();
  if (session?.name) return session.name;
  const named = getGanttEntries().find((entry) => entry.task.sourceSessionName);
  return named?.task.sourceSessionName || 'Session';
}

function ganttEntryByIndex(index) {
  return getGanttEntries().find((entry) => entry.index === index) || null;
}

function ganttTickStep(span) {
  const raw = span / 7;
  const steps = [15, 30, 60, 120, 180, 240, 360, 480, 720];
  for (const step of steps) {
    if (step >= raw) return step;
  }
  return steps[steps.length - 1];
}

function ganttTickMinutes(span) {
  const step = ganttTickStep(span);
  const ticks = [];
  for (let minute = 0; minute <= span; minute += step) ticks.push(minute);
  if (ticks[ticks.length - 1] !== span) ticks.push(span);
  if (ticks.length >= 3 && span - ticks[ticks.length - 2] < step * 0.6) {
    ticks.splice(ticks.length - 2, 1);
  }
  return ticks;
}

function formatGanttTick(minutes) {
  return formatClockMinutes(minutes).replace(':00', '');
}

function ganttTimeMarks(timeline) {
  const span = timeline?.span || 1;
  const start = timeline?.start || 0;
  const marks = [];
  const first = Math.ceil(start / 30) * 30;
  const end = start + span;
  for (let clock = first; clock <= end; clock += 30) {
    const offset = clock - start;
    if (offset < 0 || offset > span) continue;
    const minute = ((clock % 1440) + 1440) % 60;
    marks.push({
      offset,
      hour: minute === 0,
      edge: offset === 0 || offset === span,
    });
  }
  return marks;
}

function getGanttLayout() {
  return getFreeDayLayout(getGanttTimeline());
}

function taskDurationMinutes(task) {
  return Math.max(1, Math.round((task?.limitMs || 0) / 60000));
}

function taskOffsetOnTimeline(task, timeline) {
  if (!timeline || task?.windowStartMinutes == null || !(task.limitMs > 0)) return null;
  const offset = timelineOffset(timeline, task.windowStartMinutes);
  if (offset == null || offset >= timeline.span) return null;
  return offset;
}

function layoutForEntries(entries, timeline) {
  const span = timeline?.span || 24 * 60;
  return (entries || [])
    .filter(({ task }) => taskOffsetOnTimeline(task, timeline) != null)
    .map((entry) => {
      const offset = taskOffsetOnTimeline(entry.task, timeline);
      const dur = Math.max(1, Math.min(taskDurationMinutes(entry.task), span - offset));
      return { ...entry, offset, dur };
    })
    .sort((a, b) => a.offset - b.offset || a.index - b.index);
}

function getFreeDayLayout(timeline) {
  return layoutForEntries(isGanttWeekView() ? [] : getGanttEntries(), timeline);
}

function resolveFreeDayPlacements(tasks, timeline) {
  const span = timeline?.span || 24 * 60;
  const placed = tasks
    .filter((task) => taskOffsetOnTimeline(task, timeline) != null)
    .sort((a, b) => taskOffsetOnTimeline(a, timeline) - taskOffsetOnTimeline(b, timeline) || tasks.indexOf(a) - tasks.indexOf(b));
  let cursor = 0;
  let changed = false;
  placed.forEach((task) => {
    if (task.completed) {
      const start = taskOffsetOnTimeline(task, timeline);
      if (start != null) cursor = Math.max(cursor, start + taskDurationMinutes(task));
      return;
    }
    if (cursor >= span) {
      clearTaskSchedule(task);
      changed = true;
      return;
    }
    let dur = taskDurationMinutes(task);
    let start = taskOffsetOnTimeline(task, timeline);
    if (start == null) return;
    if (start < cursor) start = cursor;
    if (start + dur > span) dur = Math.max(1, span - start);
    const limitMs = dur * 60000;
    const clock = timelineClock(timeline, start);
    if (task.limitMs !== limitMs || task.windowStartMinutes !== clock) {
      task.limitMs = limitMs;
      task.windowStartMinutes = clock;
      changed = true;
    }
    cursor = start + dur;
  });
  return changed;
}

function freeDayIntervals(layout, skipIndex) {
  return layout
    .filter((item) => item.index !== skipIndex)
    .map((item) => [item.offset, item.offset + item.dur])
    .sort((a, b) => a[0] - b[0]);
}

function freeDayGaps(intervals, span) {
  const gaps = [];
  let cursor = 0;
  intervals.forEach(([start, end]) => {
    const at = Math.max(start, cursor);
    if (at > cursor) gaps.push([cursor, at]);
    cursor = Math.max(cursor, end);
  });
  if (cursor < span) gaps.push([cursor, span]);
  return gaps;
}

function placeFreeDayStart(desiredStart, dur, intervals, span) {
  const snap = ganttSnapSize(span);
  const gaps = freeDayGaps(intervals, span).filter(([start, end]) => end - start >= dur);
  if (!gaps.length) return null;
  let desired = Math.round(desiredStart / snap) * snap;
  desired = Math.max(0, Math.min(desired, Math.max(0, span - dur)));
  const containing = gaps.find(([start, end]) => desired >= start && desired + dur <= end);
  if (containing) return desired;
  let best = null;
  let bestDist = Infinity;
  gaps.forEach(([start, end]) => {
    const raw = Math.max(start, Math.min(desired, end - dur));
    const snapped = Math.round(raw / snap) * snap;
    const clamped = Math.max(start, Math.min(snapped, end - dur));
    const dist = Math.abs(clamped - desired);
    if (dist < bestDist) {
      bestDist = dist;
      best = clamped;
    }
  });
  return best;
}

function freeDayRoom(start, dur, intervals, span, edge) {
  const minDur = Math.min(GANTT_SNAP_MINUTES, Math.max(1, span));
  if (edge === 'end') {
    const obstacle = intervals
      .map(([otherStart]) => otherStart)
      .filter((otherStart) => otherStart > start)
      .sort((a, b) => a - b)[0];
    const roomEnd = obstacle == null ? span : obstacle;
    const room = Math.max(1, roomEnd - start);
    return { minDur: Math.min(minDur, room), maxDur: room };
  }
  const obstacle = intervals
    .map(([, otherEnd]) => otherEnd)
    .filter((otherEnd) => otherEnd <= start)
    .sort((a, b) => b - a)[0];
  const roomStart = obstacle == null ? 0 : obstacle;
  const end = start + dur;
  const room = Math.max(1, end - roomStart);
  return { minDur: Math.min(minDur, room), maxStart: end - Math.min(minDur, room), minStart: roomStart, end };
}

function ganttRangeLabel(timeline, offset, dur) {
  const start = timelineClock(timeline, offset);
  const end = timelineClock(timeline, offset + dur);
  return `${formatClockMinutes(start)}–${formatClockMinutes(end)}`;
}

const GANTT_LABEL_MAX_PX = 12;
const GANTT_LABEL_MIN_PX = 8;

function fitGanttSegmentLabel(segment) {
  if (segment?.closest('.gantt-chart--week')) return;
  const label = segment?.querySelector('.gantt-segment-label');
  if (!label || segment.clientWidth < 1) return;
  label.style.fontSize = `${GANTT_LABEL_MAX_PX}px`;
  let size = GANTT_LABEL_MAX_PX;
  while (size > GANTT_LABEL_MIN_PX && label.scrollWidth > label.clientWidth + 1) {
    size -= 1;
    label.style.fontSize = `${size}px`;
  }
}

function fitGanttSegmentLabels() {
  if (!ganttChart) return;
  ganttChart.querySelectorAll('.gantt-segment').forEach((segment) => {
    fitGanttSegmentLabel(segment);
  });
}

function ganttAxisMarkup(timeline) {
  const span = timeline.span || 1;
  return ganttTickMinutes(span).map((minute, index, ticks) => {
    const align = index === 0 ? ' gantt-tick--start' : (index === ticks.length - 1 ? ' gantt-tick--end' : '');
    const label = formatGanttTick(timelineClock(timeline, minute));
    return `<span class="gantt-tick${align}" style="left:${(minute / span) * 100}%">${escapeHtml(label)}</span>`;
  }).join('');
}

function ganttWeekTickStep(pxPerMinute) {
  if (pxPerMinute > 0 && 15 * pxPerMinute >= 56) return 15;
  if (pxPerMinute > 0 && 30 * pxPerMinute >= 56) return 30;
  return 60;
}

function ganttWeekTickMinutes(fullSpan, pxPerMinute) {
  const step = ganttWeekTickStep(pxPerMinute);
  const ticks = [];
  for (let clock = 0; clock <= fullSpan; clock += step) ticks.push(clock);
  if (ticks[ticks.length - 1] !== fullSpan) ticks.push(fullSpan);
  return ticks;
}

function ganttWeekAxisMarkup(fullTimeline, pxPerMinute) {
  const span = fullTimeline?.span || 1;
  const ticks = ganttWeekTickMinutes(span, pxPerMinute);
  return ticks.map((minute, index) => {
    const align = index === 0 ? ' gantt-tick--start' : (index === ticks.length - 1 ? ' gantt-tick--end' : '');
    const label = formatGanttTick(timelineClock(fullTimeline, minute));
    return `<span class="gantt-tick${align}" style="left:${(minute / span) * 100}%">${escapeHtml(label)}</span>`;
  }).join('');
}

function ganttWeekScroller() {
  return ganttChart?.querySelector('.gantt-week-scroll') || ganttChart;
}

function syncWeekLabelGrain() {
  const chart = ganttChart;
  const view = document.getElementById('edit-view');
  if (!chart || !view) return;
  const viewRect = view.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle(chart).getPropertyValue('--gantt-week-pad')) || 0;
  chart.querySelectorAll('.gantt-week-head-spacer, .gantt-week-label').forEach((node) => {
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--week-grain-x', `${-((rect.left - pad) - viewRect.left)}px`);
    node.style.setProperty('--week-grain-y', `${-(rect.top - viewRect.top)}px`);
  });
}

function stickWeekSegmentLabels() {
  const scroller = ganttWeekScroller();
  if (!isGanttWeekView() || !scroller) return;
  const scrollRect = scroller.getBoundingClientRect();
  const updates = [];
  ganttChart?.querySelectorAll('.gantt-week-row').forEach((row) => {
    const track = row.querySelector('.gantt-week-track');
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const labelRight = row.querySelector('.gantt-week-label')?.getBoundingClientRect().right ?? scrollRect.left;
    const gridLeft = Math.max(scrollRect.left, labelRight, trackRect.left);
    const collect = (bar, name) => {
      if (!name) return;
      const rect = bar.getBoundingClientRect();
      const stick = rect.left < gridLeft - 0.5 && rect.right > gridLeft + 8
        ? Math.round(gridLeft - rect.left)
        : 0;
      updates.push([name, stick]);
    };
    row.querySelectorAll('.gantt-segment').forEach((segment) => {
      collect(segment, segment.querySelector('.gantt-segment-label'));
    });
    row.querySelectorAll('.gantt-side-event').forEach((bar) => {
      collect(bar, bar.querySelector('.gantt-side-event-name'));
    });
  });
  updates.forEach(([name, stick]) => {
    const next = `${stick}px`;
    if (name.style.getPropertyValue('--gantt-label-stick') === next) return;
    name.style.setProperty('--gantt-label-stick', next);
  });
}

let ganttWeekFadeFrame = 0;

function updateGanttWeekFadesNow() {
  const scroller = ganttChart?.querySelector('.gantt-week-scroll');
  const right = ganttChart?.querySelector('.gantt-week-fade--right');
  syncWeekLabelGrain();
  stickWeekSegmentLabels();
  if (!scroller || !right) return;
  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  right.classList.toggle('is-visible', maxScroll - scroller.scrollLeft > 2);
}

function updateGanttWeekFades() {
  if (ganttWeekFadeFrame) return;
  ganttWeekFadeFrame = requestAnimationFrame(() => {
    ganttWeekFadeFrame = 0;
    updateGanttWeekFadesNow();
  });
}

function ganttWeekScrollTime() {
  const week = ganttChart?.querySelector('.gantt-week');
  const scroller = ganttWeekScroller();
  const track = parseFloat(week?.style.getPropertyValue('--gantt-week-track'));
  if (!scroller || !track) return null;
  return (scroller.scrollLeft / track) * (24 * 60);
}

function ganttSchedulerOpen() {
  return !!(ganttTarget && ganttModal && !ganttModal.classList.contains('hidden') && !ganttScreenClosing);
}

function clampGanttTimeZoom(zoom, min) {
  const floor = Number.isFinite(min) ? min : 1;
  if (!Number.isFinite(zoom)) return 1;
  return Math.min(GANTT_TIME_ZOOM_MAX, Math.max(floor, zoom));
}

function ganttWeekZoomMin(fullSpan, windowSpan) {
  return windowSpan / Math.max(1, fullSpan);
}

function ganttZoomTypingTarget(node) {
  const el = node || document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return !!el.isContentEditable;
}

function ganttZoomDialogFocused() {
  const active = document.activeElement;
  if (!active || active === document.body || active === document.documentElement) return false;
  const dialog = active.closest?.('[role="dialog"]');
  if (!dialog || dialog.classList.contains('hidden')) return false;
  return dialog.id !== 'gantt-modal';
}

function syncGanttWeekAxis(timeline, trackPx) {
  const axis = ganttChart?.querySelector('.gantt-week-head .gantt-axis');
  if (!axis || !timeline) return;
  const zoomed = Math.abs(ganttTimeZoom - 1) >= 0.001;
  const pxPerMinute = zoomed ? trackPx / Math.max(1, timeline.span || 1) : 0;
  const step = String(ganttWeekTickStep(pxPerMinute));
  if (axis.dataset.tickStep === step) return;
  axis.dataset.tickStep = step;
  axis.innerHTML = ganttWeekAxisMarkup(timeline, pxPerMinute);
}

function ganttDayScroller() {
  return ganttChart?.querySelector('.gantt-day-scroll') || null;
}

function ganttDayScrollRatio() {
  const scroller = ganttDayScroller();
  const track = scroller?.querySelector('.gantt-day-track');
  const width = track?.getBoundingClientRect().width || 0;
  if (!scroller || width < 1) return 0;
  return scroller.scrollLeft / width;
}

function layoutGanttDayViewport(options = {}) {
  if (ganttWeekLayoutLock || isGanttWeekView()) return false;
  const scroller = ganttDayScroller();
  const track = scroller?.querySelector('.gantt-day-track');
  if (!scroller || !track || scroller.clientWidth < 40) return false;
  const viewport = scroller.clientWidth;
  const zoom = clampGanttTimeZoom(ganttTimeZoom, 1);
  const atFit = Math.abs(zoom - 1) < 0.001;
  const width = atFit ? viewport : Math.max(viewport, Math.round(viewport * zoom));
  const wide = !atFit && width > viewport + 1;
  const rect = track.getBoundingClientRect();
  const currentWidth = Math.max(1, rect.width);
  let next = scroller.scrollLeft;
  if (options.anchorClientX != null) {
    const scrollerRect = scroller.getBoundingClientRect();
    const anchorX = Math.max(scrollerRect.left, Math.min(scrollerRect.right, options.anchorClientX));
    const ratio = Math.max(0, Math.min(1, (anchorX - rect.left) / currentWidth));
    next = ratio * width - (anchorX - scrollerRect.left);
  } else if (options.ratio != null) {
    next = options.ratio * width;
  }
  ganttWeekLayoutLock = true;
  track.style.width = wide ? `${width}px` : '';
  void track.offsetWidth;
  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  scroller.scrollLeft = Math.max(0, Math.min(maxScroll, next));
  ganttWeekLayoutLock = false;
  fitGanttSegmentLabels();
  return true;
}

function layoutGanttWeekViewport(options = {}) {
  if (ganttWeekLayoutLock || !isGanttWeekView()) return false;
  const chart = ganttChart;
  const week = chart?.querySelector('.gantt-week');
  const head = week?.querySelector('.gantt-week-head');
  const scroller = ganttWeekScroller();
  if (!chart || !week || !head || !scroller || scroller.clientWidth < 40) return false;
  const full = ganttWeekDayTimeline();
  const windowTimeline = getWeekWindowTimeline();
  const label = week.querySelector('.gantt-week-label') || week.querySelector('.gantt-week-head-spacer');
  const headStyle = getComputedStyle(head);
  const padLeft = parseFloat(headStyle.paddingLeft) || 0;
  const padRight = parseFloat(headStyle.paddingRight) || 0;
  const pad = padLeft + padRight;
  const gap = parseFloat(headStyle.columnGap) || 0;
  const labelWidth = label?.offsetWidth || 0;
  const viewport = Math.max(1, scroller.clientWidth - labelWidth - gap - pad);
  const windowSpan = windowTimeline.hasWindow ? windowTimeline.span : full.span;
  const fitScale = full.span / Math.max(1, windowSpan);
  const zoomMin = ganttWeekZoomMin(full.span, windowSpan);
  ganttTimeZoom = clampGanttTimeZoom(ganttTimeZoom, zoomMin);
  const atFit = Math.abs(ganttTimeZoom - 1) < 0.001;
  const fitTrack = Math.max(viewport, Math.round(viewport * fitScale));
  let track = fitTrack;
  let wide = fitScale > 1.01;
  if (!atFit) {
    const minTrack = viewport;
    const maxTrack = Math.max(minTrack, Math.round(fitTrack * GANTT_TIME_ZOOM_MAX));
    track = Math.round(Math.min(maxTrack, Math.max(minTrack, fitTrack * ganttTimeZoom)));
    wide = track > viewport + 1;
  }
  const currentTrack = parseFloat(week.style.getPropertyValue('--gantt-week-track')) || viewport;
  const visibleLeft = scroller.getBoundingClientRect().left + padLeft + labelWidth + gap;
  let next = scroller.scrollLeft;
  if (options.anchorClientX != null && currentTrack > 0) {
    const visibleRight = visibleLeft + viewport;
    const anchorX = Math.max(visibleLeft, Math.min(visibleRight, options.anchorClientX));
    const pxIntoTrack = scroller.scrollLeft + (anchorX - visibleLeft);
    const time = (pxIntoTrack / currentTrack) * full.span;
    next = (time / full.span) * track - (anchorX - visibleLeft);
  } else if (options.snap && windowTimeline.hasWindow) {
    next = (windowTimeline.start / full.span) * track;
  } else if (options.time != null) {
    next = (options.time / full.span) * track;
  }
  ganttWeekLayoutLock = true;
  if (!wide) {
    week.style.removeProperty('--gantt-week-track');
    week.style.width = '';
  } else {
    week.style.setProperty('--gantt-week-track', `${track}px`);
    week.style.width = `${Math.ceil(labelWidth + gap + pad + track)}px`;
  }
  void week.offsetWidth;
  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  scroller.scrollLeft = Math.max(0, Math.min(maxScroll, next));
  ganttWeekLayoutLock = false;
  syncGanttWeekAxis(full, wide ? track : viewport);
  layoutGanttWeekDayRows();
  if (!ganttFocusToday && !ganttWeekScrollIntent) scrollGanttWeekToDate(currentScheduleWindowStartKey());
  updateGanttWeekFades();
  if (options.snap && windowTimeline.hasWindow && wide && scroller.scrollLeft + 1 < next) return false;
  return true;
}

function ganttZoomAnchorX(clientX) {
  if (isGanttWeekView()) {
    const scroller = ganttWeekScroller();
    const week = ganttChart?.querySelector('.gantt-week');
    const head = week?.querySelector('.gantt-week-head');
    if (!scroller || !head) return clientX ?? null;
    const headStyle = getComputedStyle(head);
    const padLeft = parseFloat(headStyle.paddingLeft) || 0;
    const padRight = parseFloat(headStyle.paddingRight) || 0;
    const gap = parseFloat(headStyle.columnGap) || 0;
    const label = week.querySelector('.gantt-week-label') || week.querySelector('.gantt-week-head-spacer');
    const labelWidth = label?.offsetWidth || 0;
    const viewport = Math.max(1, scroller.clientWidth - labelWidth - gap - padLeft - padRight);
    const visibleLeft = scroller.getBoundingClientRect().left + padLeft + labelWidth + gap;
    if (clientX == null) return visibleLeft + viewport / 2;
    return clientX;
  }
  const scroller = ganttDayScroller();
  if (!scroller) return clientX ?? null;
  const rect = scroller.getBoundingClientRect();
  if (clientX == null) return rect.left + scroller.clientWidth / 2;
  return clientX;
}

function resetGanttTimeZoom() {
  ganttTimeZoom = 1;
  if (isGanttWeekView()) {
    ganttWeekScrollIntent = false;
    const windowKey = `${state.weekWindowStartMinutes ?? ''}:${state.weekWindowEndMinutes ?? ''}`;
    finishGanttWeekViewport({ snap: true, windowKey });
    return;
  }
  layoutGanttDayViewport({ ratio: 0 });
}

function applyGanttTimeZoom(nextZoom, anchorClientX) {
  if (!ganttSchedulerOpen() || ganttDrag) return;
  const min = isGanttWeekView()
    ? ganttWeekZoomMin(
      ganttWeekDayTimeline().span,
      (() => {
        const windowTimeline = getWeekWindowTimeline();
        return windowTimeline.hasWindow ? windowTimeline.span : ganttWeekDayTimeline().span;
      })(),
    )
    : 1;
  const zoom = clampGanttTimeZoom(nextZoom, min);
  if (Math.abs(zoom - ganttTimeZoom) < 0.0001) return;
  ganttTimeZoom = zoom;
  const anchor = ganttZoomAnchorX(anchorClientX);
  if (isGanttWeekView()) {
    ganttWeekScrollIntent = true;
    layoutGanttWeekViewport({ anchorClientX: anchor });
    return;
  }
  layoutGanttDayViewport({ anchorClientX: anchor });
}

function ganttZoomKeyAction(event) {
  if (event.altKey || !(event.metaKey || event.ctrlKey)) return null;
  if (event.key === '=' || event.key === '+' || event.code === 'NumpadAdd') return 'in';
  if (event.key === '-' || event.key === '_' || event.code === 'NumpadSubtract') return 'out';
  if (event.key === '0' || event.code === 'Numpad0') return 'reset';
  return null;
}

function onGanttZoomKeydown(event) {
  if (!ganttSchedulerOpen() || isShortcutRecording()) return;
  if (ganttZoomTypingTarget(event.target) || ganttZoomTypingTarget(document.activeElement)) return;
  if (ganttZoomDialogFocused()) return;
  const action = ganttZoomKeyAction(event);
  if (!action) return;
  if (action === 'reset' && event.repeat) return;
  event.preventDefault();
  event.stopPropagation();
  if (ganttDrag) return;
  if (action === 'reset') {
    resetGanttTimeZoom();
    return;
  }
  const factor = action === 'in' ? GANTT_TIME_ZOOM_STEP : (1 / GANTT_TIME_ZOOM_STEP);
  applyGanttTimeZoom(ganttTimeZoom * factor, null);
}

function onGanttZoomWheel(event) {
  if (!event.ctrlKey || !ganttSchedulerOpen()) return;
  if (!ganttModal?.contains(event.target)) return;
  event.preventDefault();
  event.stopPropagation();
  if (ganttDrag || !ganttChart?.contains(event.target)) return;
  const line = event.deltaMode === 1 ? 16 : 1;
  const delta = event.deltaY * line;
  if (!delta) return;
  applyGanttTimeZoom(ganttTimeZoom * Math.exp(-delta * 0.0025), event.clientX);
}

function bindGanttZoomInput() {
  if (document.documentElement.dataset.ganttZoomBound) return;
  document.documentElement.dataset.ganttZoomBound = '1';
  document.addEventListener('wheel', onGanttZoomWheel, { capture: true, passive: false });
  document.addEventListener('keydown', onGanttZoomKeydown, true);
}

function clearGanttWeekSnapTimers() {
  ganttWeekSnapTimers.forEach((id) => clearTimeout(id));
  ganttWeekSnapTimers = [];
}

function finishGanttWeekViewport(options = {}) {
  clearGanttWeekSnapTimers();
  const apply = () => {
    if (!isGanttWeekView()) return false;
    if (options.snap && ganttWeekScrollIntent) return true;
    const fitted = layoutGanttWeekViewport(options);
    if (fitted && options.snap) ganttWeekFittedKey = options.windowKey;
    return fitted;
  };
  apply();
  if (!options.snap) return;
  requestAnimationFrame(() => requestAnimationFrame(apply));
  ganttWeekSnapTimers.push(setTimeout(apply, 60), setTimeout(apply, 240));
}

function bindGanttWeekScrollIntent() {
  const scroller = ganttWeekScroller();
  if (!scroller || scroller.dataset.weekScrollBound) return;
  scroller.dataset.weekScrollBound = '1';
  scroller.addEventListener('scroll', onGanttWeekScroll, { passive: true });
  scroller.addEventListener('scrollend', () => {
    if (!ganttWeekLayoutLock) commitGanttWeekScrollWindow();
  });
  scroller.addEventListener('wheel', () => {
    ganttWeekScrollIntent = true;
  }, { passive: true });
  scroller.addEventListener('pointerdown', (event) => {
    if (event.target === scroller) ganttWeekScrollIntent = true;
  });
}

function ensureGanttWeekResizeObserver() {
  if (ganttWeekResizeObserver || !ganttChart || typeof ResizeObserver === 'undefined') return;
  ganttWeekResizeObserver = new ResizeObserver(() => {
    if (ganttWeekLayoutLock) return;
    if (!isGanttWeekView()) {
      layoutGanttDayViewport({ ratio: ganttDayScrollRatio() });
      return;
    }
    const windowKey = `${state.weekWindowStartMinutes ?? ''}:${state.weekWindowEndMinutes ?? ''}`;
    const snap = !ganttWeekScrollIntent || ganttWeekFittedKey !== windowKey;
    const fitted = layoutGanttWeekViewport({
      snap,
      time: snap ? null : ganttWeekScrollTime(),
    });
    layoutGanttWeekDayRows();
    scrollGanttWeekToDate(currentScheduleWindowStartKey());
    if (fitted && snap) ganttWeekFittedKey = windowKey;
  });
  ganttWeekResizeObserver.observe(ganttChart);
}

function ganttWeekGridMarkup(timeline) {
  const span = timeline?.span || 1;
  const start = timeline?.start || 0;
  const end = start + span;
  const marks = [];
  const first = Math.ceil(start / 15) * 15;
  for (let clock = first; clock <= end + 0.001; clock += 15) {
    const offset = clock - start;
    if (offset < -0.001 || offset > span + 0.001) continue;
    const minute = ((Math.round(clock) % 1440) + 1440) % 60;
    const kind = minute === 0 ? 'hour' : (minute === 30 ? 'half' : 'quarter');
    marks.push({ offset: Math.min(span, Math.max(0, offset)), kind });
  }
  if (!marks.length || marks[0].offset > 0.5) marks.unshift({ offset: 0, kind: 'hour' });
  if (span - marks[marks.length - 1].offset > 0.5) marks.push({ offset: span, kind: 'hour' });
  const lines = marks.map((mark) => {
    const align = mark.offset <= 0.5
      ? ' gantt-week-grid-line--start'
      : (span - mark.offset <= 0.5 ? ' gantt-week-grid-line--end' : '');
    return `<span class="gantt-week-grid-line gantt-week-grid-line--${mark.kind}${align}" style="left:${(mark.offset / span) * 100}%"></span>`;
  }).join('');
  return `<div class="gantt-week-grid" aria-hidden="true">${lines}</div>`;
}

function ganttLaneGuidesMarkup(timeline) {
  const span = timeline?.span || 1;
  const guides = ganttTimeMarks(timeline)
    .filter((mark) => !mark.edge)
    .map((mark) => {
      const kind = mark.hour ? ' gantt-lane-guide--hour' : '';
      return `<span class="gantt-lane-guide${kind}" style="left:${(mark.offset / span) * 100}%"></span>`;
    })
    .join('');
  return `<div class="gantt-lane-guides" aria-hidden="true">${guides}</div>`;
}

function ganttNowLinePlacement(timeline, now = new Date()) {
  if (!timeline || !(timeline.span > 0)) return null;
  const clock = minutesSinceMidnight(now.getTime());
  const offset = timelineOffset(timeline, clock);
  if (offset == null || offset > timeline.span) return null;
  return {
    ratio: offset / timeline.span,
  };
}

function ganttNowLineMarkup(timeline, now = new Date()) {
  const placement = ganttNowLinePlacement(timeline, now);
  if (!placement) return '';
  return `<div class="gantt-now-line" style="left:${placement.ratio * 100}%" aria-hidden="true"></div>`;
}

function ganttLaneNowLine(lane) {
  if (!lane) return null;
  return Array.from(lane.children).find((el) => el.classList.contains('gantt-now-line')) || null;
}

function ganttNowLineInteractionActive() {
  return !!(ganttDrag || ganttCreateDraft || ganttRenameTaskIndex != null || ganttSwapAnimating);
}

function paintGanttNowLine(lane, timeline, now = new Date()) {
  if (!lane) return;
  const placement = ganttNowLinePlacement(timeline, now);
  let line = ganttLaneNowLine(lane);
  const busy = ganttNowLineInteractionActive();
  if (!placement) {
    if (line && !busy) line.remove();
    return;
  }
  if (!line) {
    if (busy) return;
    line = document.createElement('div');
    line.className = 'gantt-now-line';
    line.setAttribute('aria-hidden', 'true');
    lane.appendChild(line);
  }
  line.style.left = `${placement.ratio * 100}%`;
}

function syncGanttNowLine(now = new Date()) {
  if (!ganttChart || !ganttTarget) return;
  if (isGanttWeekView()) {
    const today = todayDateKey(now);
    const timeline = timelineForDate(today);
    ganttChart.querySelectorAll('.gantt-week-row').forEach((row) => {
      const lane = row.querySelector('.gantt-lane');
      if (row.dataset.date === today) paintGanttNowLine(lane, timeline, now);
      else if (!ganttNowLineInteractionActive()) ganttLaneNowLine(lane)?.remove();
    });
    return;
  }
  paintGanttNowLine(ganttChart.querySelector('.gantt-lane'), getGanttTimeline(), now);
}

function clearGanttNowLineTimer() {
  if (ganttNowLineTimer == null) return;
  clearTimeout(ganttNowLineTimer);
  ganttNowLineTimer = null;
}

function msUntilNextClockMinute(now = new Date()) {
  const ms = ((60 - now.getSeconds()) * 1000) - now.getMilliseconds() + 30;
  return ms > 0 ? ms : 60000;
}

function ganttNowLineTimerShouldRun() {
  return !!(ganttTarget && ganttModal && !ganttModal.classList.contains('hidden') && !ganttScreenClosing);
}

function scheduleGanttNowLineTick() {
  clearGanttNowLineTimer();
  if (!ganttNowLineTimerShouldRun()) return;
  ganttNowLineTimer = setTimeout(() => {
    ganttNowLineTimer = null;
    if (!ganttNowLineTimerShouldRun()) return;
    syncGanttNowLine();
    scheduleGanttNowLineTick();
  }, msUntilNextClockMinute());
}

function ganttSegmentsMarkup(layout, timeline, showSession) {
  const span = timeline.span || 1;
  return layout.map((item, index) => {
    const name = item.task.text || 'Task';
    const range = ganttRangeLabel(timeline, item.offset, item.dur);
    const session = item.sessionName || item.task.sourceSessionName || '';
    const prev = layout[index - 1];
    const next = layout[index + 1];
    const capLeft = !prev || prev.offset + prev.dur < item.offset;
    const capRight = !next || item.offset + item.dur < next.offset;
    let caps = ' gantt-segment--free';
    if (capLeft) caps += ' gantt-segment--cap-left';
    if (capRight) caps += ' gantt-segment--cap-right';
    const naming = ganttRenameTaskIndex === item.index;
    const paint = ganttSegmentPaint(item.task);
    const done = item.task.completed ? 'Completed · ' : '';
    const title = showSession && session
      ? `${done}${name} · ${session} · ${range}. Right-click to complete, mark incomplete, change color, or delete.`
      : `${done}${name} · ${range}. Right-click to complete, mark incomplete, change color, or delete.`;
    return `
      <div
        class="gantt-segment${caps}${paint.className}${naming ? ' gantt-segment--naming' : ''}"
        data-index="${index}"
        data-task-index="${item.index}"
        style="left:${(item.offset / span) * 100}%;width:${(item.dur / span) * 100}%;${paint.style}"
        title="${escapeHtml(naming ? 'Task name' : title)}"
      >
        ${ganttSegmentNameHtml(item.task, item.index, item.sessionId)}
      </div>
    `;
  }).join('');
}

function ganttJointsMarkup(layout, timeline) {
  const span = timeline.span || 1;
  const jointsTouch = (left, right) => !!left && !!right && Math.abs((left.offset + left.dur) - right.offset) < 0.5;
  return layout.flatMap((item, index) => {
    const name = item.task.text || 'Task';
    const startTime = formatClockMinutes(timelineClock(timeline, item.offset));
    const endTime = formatClockMinutes(timelineClock(timeline, item.offset + item.dur));
    const color = taskScheduleColor(item.task);
    const pairedStart = jointsTouch(layout[index - 1], item);
    const pairedEnd = jointsTouch(item, layout[index + 1]);
    const jointButton = (kind, at, time, paired) => {
      const pairedClass = paired ? ` gantt-joint--paired gantt-joint--paired-${kind}` : '';
      const colorStyle = paired ? `--joint-color:${color};` : '';
      const action = kind === 'start' ? 'start' : 'end';
      return `
        <button
          type="button"
          class="gantt-joint${kind === 'end' ? ' gantt-joint--end' : ''}${pairedClass}"
          data-joint="${kind}"
          data-task-index="${item.index}"
          style="left:${(at / span) * 100}%;${colorStyle}"
          title="${escapeHtml(paired ? `${name} · ${time}` : time)}"
          aria-label="${escapeHtml(`Adjust the ${action} of ${name}`)}"
        >
          <span class="gantt-joint-time">${escapeHtml(time)}</span>
        </button>
      `;
    };
    return [
      jointButton('start', item.offset, startTime, pairedStart),
      jointButton('end', item.offset + item.dur, endTime, pairedEnd),
    ];
  }).join('');
}

function schedulerWeekRailOpen() {
  return !!(isGanttWeekView() && ganttModal && !ganttModal.classList.contains('hidden') && ganttUnscheduled);
}

function schedulerSessionsToggleEl() {
  return ganttStage?.querySelector('.gantt-week-rail-sessions-toggle')
    || ganttUnscheduled?.querySelector('.gantt-week-rail-sessions-toggle')
    || null;
}

function schedulerSessionsRailEl() {
  return ganttUnscheduled?.querySelector('.gantt-week-rail') || null;
}

function schedulerSessionsMotionReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function schedulerEditScale() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--edit-scale')) || 1;
}

function schedulerSessionsRailBoxWidth() {
  const scale = schedulerEditScale();
  const stageWidth = ganttStage?.clientWidth || 0;
  return Math.min(420 * scale, stageWidth * 0.46);
}

function schedulerSessionsContentWidth() {
  const scale = schedulerEditScale();
  return Math.max(0, schedulerSessionsRailBoxWidth() - (14 * scale) - 1);
}

function schedulerSessionsHomeLeft() {
  const scale = schedulerEditScale();
  const button = 32 * scale;
  const gap = 2 * scale;
  const actionsWidth = (button * 4) + (gap * 3);
  return Math.max(0, schedulerSessionsContentWidth() - actionsWidth);
}

function schedulerSessionsStagePoint(el) {
  const stageRect = ganttStage.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left - stageRect.left,
    top: rect.top - stageRect.top,
  };
}

function setSchedulerSessionsToggleState(button) {
  if (!button) return;
  const label = schedulerSessionsCollapsed ? 'Show sessions' : 'Hide sessions';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.setAttribute('aria-pressed', schedulerSessionsCollapsed ? 'true' : 'false');
}

function setSchedulerSessionsRailHidden(hidden) {
  const rail = schedulerSessionsRailEl();
  if (!rail) return;
  if (hidden) rail.setAttribute('aria-hidden', 'true');
  else rail.removeAttribute('aria-hidden');
}

function holdSchedulerSessionsSlot(held) {
  ganttUnscheduled?.querySelector('.gantt-week-rail-sessions-toggle-slot')
    ?.classList.toggle('is-held', held);
}

function lockSchedulerSessionsRailWidth() {
  const rail = schedulerSessionsRailEl();
  if (!rail) return;
  const measured = rail.getBoundingClientRect().width;
  const width = measured > 8 ? measured : schedulerSessionsContentWidth();
  rail.style.width = `${Math.round(width)}px`;
}

function dockSchedulerSessionsToggle(button) {
  const actions = ganttUnscheduled?.querySelector('.gantt-week-rail .section-header-actions');
  const collapseBtn = actions?.querySelector('.gantt-week-rail-collapse-btn');
  if (!button || !actions) return;
  button.style.transition = 'none';
  button.style.left = '';
  button.style.top = '';
  actions.insertBefore(button, collapseBtn || null);
  holdSchedulerSessionsSlot(false);
  const rail = schedulerSessionsRailEl();
  if (rail) rail.style.width = '';
  void button.offsetWidth;
  button.style.transition = '';
}

function parkSchedulerSessionsToggle(button, { animate = false, from = null } = {}) {
  if (!button || !ganttStage) return;
  holdSchedulerSessionsSlot(true);
  if (button.parentElement !== ganttStage) ganttStage.appendChild(button);
  const snap = !animate || !from || schedulerSessionsMotionReduced();
  if (snap) {
    button.style.transition = 'none';
    button.style.left = '0px';
    button.style.top = '0px';
    void button.offsetWidth;
    button.style.transition = '';
    return;
  }
  button.style.transition = 'none';
  button.style.left = `${from.left}px`;
  button.style.top = `${from.top}px`;
  void button.offsetWidth;
  button.style.transition = '';
  button.style.left = '0px';
  button.style.top = '0px';
}

function suppressSchedulerSessionsMotion(run) {
  if (!ganttStage) {
    run();
    return;
  }
  ganttStage.classList.add('gantt-sessions-no-motion');
  run();
  void ganttStage.offsetWidth;
  requestAnimationFrame(() => {
    ganttStage?.classList.remove('gantt-sessions-no-motion');
  });
}

function applySchedulerSessionsCollapsed({ animate = false } = {}) {
  if (!ganttStage) return;
  const week = isGanttWeekView() && ganttStage.classList.contains('gantt-stage--week');
  const button = schedulerSessionsToggleEl();
  setSchedulerSessionsToggleState(button);
  if (!week) {
    schedulerSessionsMotion += 1;
    ganttStage.classList.remove('gantt-sessions-collapsed');
    ganttStage.querySelector(':scope > .gantt-week-rail-sessions-toggle')?.remove();
    return;
  }

  const collapsed = schedulerSessionsCollapsed;
  if (!collapsed && button?.parentElement !== ganttStage && !ganttStage.classList.contains('gantt-sessions-collapsed')) {
    return;
  }

  const run = () => {
    schedulerSessionsMotion += 1;
    const motion = schedulerSessionsMotion;
    if (collapsed) {
      const from = animate && button && button.parentElement !== ganttStage
        ? schedulerSessionsStagePoint(button)
        : null;
      lockSchedulerSessionsRailWidth();
      ganttStage.classList.add('gantt-sessions-collapsed');
      if (button) parkSchedulerSessionsToggle(button, { animate, from });
      setSchedulerSessionsRailHidden(true);
      return;
    }

    const rail = schedulerSessionsRailEl();
    if (rail) rail.style.width = `${Math.round(schedulerSessionsContentWidth())}px`;
    setSchedulerSessionsRailHidden(false);
    ganttStage.classList.remove('gantt-sessions-collapsed');
    if (!button) return;
    if (button.parentElement === ganttStage && animate && !schedulerSessionsMotionReduced()) {
      button.style.left = `${schedulerSessionsHomeLeft()}px`;
      button.style.top = '0px';
      const unscheduled = ganttUnscheduled;
      const finish = (event) => {
        if (event && (event.target !== unscheduled || event.propertyName !== 'width')) return;
        unscheduled?.removeEventListener('transitionend', finish);
        if (motion !== schedulerSessionsMotion || schedulerSessionsCollapsed) return;
        dockSchedulerSessionsToggle(button);
      };
      unscheduled?.addEventListener('transitionend', finish);
      window.setTimeout(finish, 420);
      return;
    }
    dockSchedulerSessionsToggle(button);
  };

  if (animate && !schedulerSessionsMotionReduced()) {
    run();
    return;
  }
  suppressSchedulerSessionsMotion(run);
}

function toggleSchedulerSessionsCollapsed() {
  if (!isGanttWeekView()) return;
  const next = !schedulerSessionsCollapsed;
  if (next && plannedSessionsFilterAnchor?.classList?.contains('gantt-week-rail-filter-btn')) {
    closePlannedSessionsFilterMenu();
  }
  schedulerSessionsCollapsed = next;
  applySchedulerSessionsCollapsed({ animate: true });
}

function bindWeekRailControls() {
  const sessionsToggle = ganttUnscheduled?.querySelector('.gantt-week-rail-sessions-toggle');
  sessionsToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleSchedulerSessionsCollapsed();
  });
  const collapseBtn = ganttUnscheduled?.querySelector('.gantt-week-rail-collapse-btn');
  collapseBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleCollapseExpandAllSessions('rail');
  });
  const savedBtn = ganttUnscheduled?.querySelector('.gantt-week-rail-saved-btn');
  savedBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    setSavedForLaterView(!savedForLaterView);
  });
  const filterBtn = ganttUnscheduled?.querySelector('.gantt-week-rail-filter-btn');
  filterBtn?.addEventListener('click', handlePlannedSessionsFilterTriggerClick);
  const newSessionBtn = ganttUnscheduled?.querySelector('.gantt-week-rail-new-session');
  newSessionBtn?.addEventListener('click', handleNewSessionButtonClick);
  if (newSessionBtn) {
    const enabled = isLabsFeatureEnabled('quickStart');
    newSessionBtn.setAttribute('aria-haspopup', enabled ? 'menu' : 'false');
    newSessionBtn.setAttribute('aria-expanded', 'false');
  }
}

function renderWeekUnscheduled() {
  if (!ganttUnscheduled || !isGanttWeekView()) return;
  const menuOpenFromRail = plannedSessionsFilterMenuOpen
    && plannedSessionsFilterMenu?.parentElement === document.body;
  const scrollTop = ganttUnscheduled.querySelector('.gantt-week-rail-list')?.scrollTop || 0;
  ganttStage?.querySelector(':scope > .gantt-week-rail-sessions-toggle')?.remove();
  ganttUnscheduled.classList.remove('hidden');
  ganttUnscheduled.innerHTML = `
    <div class="gantt-week-rail">
      <div class="section-header">
        <div class="section-heading-lead">
          <h2 class="section-label section-label--bright gantt-week-rail-heading">Sessions:</h2>
          <button class="plan-session-btn plan-session-btn--header plan-session-btn--icon gantt-week-rail-new-session" type="button" aria-label="New session" title="New session">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
        <div class="section-header-actions">
          <button class="planned-sessions-collapse-all-btn gantt-week-rail-sessions-toggle" type="button" aria-pressed="false" aria-label="Hide sessions" title="Hide sessions">
            <svg class="gantt-week-rail-sessions-toggle-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2"/>
              <path d="M9 4v16"/>
            </svg>
          </button>
          <span class="gantt-week-rail-sessions-toggle-slot" aria-hidden="true"></span>
          <button class="planned-sessions-collapse-all-btn gantt-week-rail-collapse-btn" type="button" aria-label="Expand all sessions" title="Expand all sessions">
            <svg class="planned-sessions-collapse-all-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="7 13 12 18 17 13"/>
              <polyline points="7 6 12 11 17 6"/>
            </svg>
          </button>
          <button class="planned-sessions-saved-btn gantt-week-rail-saved-btn" type="button" aria-pressed="false" aria-label="Saved for later" title="Saved for later">
            <svg class="planned-sessions-saved-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <polyline points="12 7 12 12 15 14"/>
            </svg>
          </button>
          <div class="planned-sessions-filter-wrap">
            <button class="planned-sessions-filter-btn gantt-week-rail-filter-btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Filter sessions">
              <svg class="planned-sessions-filter-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div class="gantt-week-rail-list planned-sessions-list"></div>
    </div>
  `;
  const list = ganttUnscheduled.querySelector('.gantt-week-rail-list');
  if (list && fillPlannedSessionsList(list)) setupPlannedSessionsReorder(list);
  bindWeekRailControls();
  updatePlannedSessionsFilterButtonState();
  updateCollapseAllSessionsButton();
  syncSavedForLaterChrome();
  if (menuOpenFromRail) {
    const filterBtn = ganttUnscheduled.querySelector('.gantt-week-rail-filter-btn');
    if (filterBtn) {
      plannedSessionsFilterAnchor = filterBtn;
      filterBtn.setAttribute('aria-expanded', 'true');
      positionPlannedSessionsFilterMenu(filterBtn);
    }
  }
  if (list) list.scrollTop = scrollTop;
  applySchedulerSessionsCollapsed({ animate: false });
}

function normalizeSideEvent(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (!text || !isDateKey(raw.scheduledDate)) return null;
  const windowStartMinutes = normalizeWindowMinutes(raw.windowStartMinutes);
  const limitMs = Number(raw.limitMs);
  if (windowStartMinutes == null || !(limitMs > 0)) return null;
  const event = {
    id: typeof raw.id === 'string' && raw.id ? raw.id : crypto.randomUUID(),
    text,
    scheduledDate: raw.scheduledDate,
    windowStartMinutes,
    limitMs,
    lane: raw.lane === 'below' ? 'below' : 'above',
    ganttColor: normalizeGanttColor(raw.ganttColor) || 'gray',
  };
  const subscriptionId = typeof raw.subscriptionId === 'string' ? raw.subscriptionId.trim() : '';
  const externalId = typeof raw.externalId === 'string' ? raw.externalId.trim() : '';
  if (subscriptionId && externalId) {
    event.subscriptionId = subscriptionId;
    event.externalId = externalId;
    event.allDay = !!raw.allDay;
    event.lane = 'above';
    event.ganttColor = normalizeGanttColor(raw.ganttColor) || 'sky';
    if (raw.ganttColorCustom && normalizeGanttColor(raw.ganttColor)) event.ganttColorCustom = true;
  }
  return event;
}

function normalizeSideEvents(list) {
  const events = (Array.isArray(list) ? list : []).map(normalizeSideEvent).filter(Boolean);
  const preferred = new Map();
  events.forEach((event) => {
    const current = preferred.get(event.id);
    if (!current || (event.subscriptionId && !current.subscriptionId) || (event.allDay && !current.allDay)) {
      preferred.set(event.id, event);
    }
  });
  const seen = new Set();
  const unique = [];
  events.forEach((event) => {
    if (seen.has(event.id)) return;
    seen.add(event.id);
    unique.push(preferred.get(event.id));
  });
  return unique;
}

function sideEventById(id) {
  return (state.sideEvents || []).find((event) => event.id === id) || null;
}

function sideEventsForLane(date, lane) {
  return (state.sideEvents || []).filter((event) => (
    event.scheduledDate === date && event.lane === lane && !event.allDay
  ));
}

function allDayEventsForDate(date) {
  return (state.sideEvents || []).filter((event) => event.allDay && event.scheduledDate === date);
}

function sideEventPlacement(event, timeline) {
  const offset = taskOffsetOnTimeline(event, timeline);
  if (offset == null || !timeline) return null;
  const dur = Math.max(1, Math.min(taskDurationMinutes(event), timeline.span - offset));
  return { offset, dur };
}

function hideSideEventMenu() {
  sideEventMenuId = null;
  sideCreateContext = null;
  ganttSideMenu?.classList.add('hidden');
}

function positionGanttPopup(menu, x, y) {
  if (!menu) return;
  menu.classList.remove('hidden');
  menu.style.left = '0px';
  menu.style.top = '0px';
  const rect = menu.getBoundingClientRect();
  const left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
  const top = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function showSideCreateMenu(date, clientX, clientY, laneRect) {
  if (!ganttSideMenu || !isDateKey(date) || !laneRect) return;
  hideGanttColorMenu();
  const timeline = timelineForDate(date);
  const snap = ganttSnapSize(timeline.span);
  const raw = laneMinuteFromClientX(clientX, laneRect, timeline.span);
  let start = Math.round(raw / snap) * snap;
  const dur = 60;
  if (start + dur > timeline.span) start = Math.max(0, timeline.span - dur);
  start = Math.max(0, Math.min(start, timeline.span - snap));
  sideEventMenuId = null;
  sideCreateContext = { date, start, dur, timeline };
  ganttSideMenu.innerHTML = `
    <button type="button" class="gantt-color-menu-complete" data-side-add>Add Side Event</button>
    <button type="button" class="gantt-side-menu-help" data-side-help>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="16" x2="12" y2="12"/>
        <line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
      <span>What's a side event?</span>
    </button>
  `;
  positionGanttPopup(ganttSideMenu, clientX, clientY);
}

function showSideEventMenu(id, x, y) {
  const event = sideEventById(id);
  if (!event || !ganttSideMenu) return;
  hideGanttColorMenu();
  sideCreateContext = null;
  sideEventMenuId = id;
  if (event.subscriptionId) {
    const source = calendarSubscriptionById(event.subscriptionId);
    const name = source?.name || 'Calendar';
    const current = normalizeGanttColor(event.ganttColor) || 'sky';
    ganttSideMenu.innerHTML = `
      <p class="gantt-side-menu-source">${escapeHtml(name)}</p>
      ${ganttColorOptionsMarkup(current)}
    `;
    positionGanttPopup(ganttSideMenu, x, y);
    return;
  }
  const current = normalizeGanttColor(event.ganttColor) || 'gray';
  const moveLabel = event.lane === 'above' ? 'Move below tasks' : 'Move above tasks';
  ganttSideMenu.innerHTML = `
    ${ganttColorOptionsMarkup(current)}
    <div class="gantt-color-menu-actions">
      <button type="button" class="gantt-color-menu-return" data-side-move>${moveLabel}</button>
      <button type="button" class="gantt-color-menu-delete" data-side-delete>Delete</button>
    </div>
  `;
  positionGanttPopup(ganttSideMenu, x, y);
}

function openSideEventHelp() {
  hideSideEventMenu();
  sideEventHelpModal?.classList.remove('hidden');
}

function closeSideEventHelp() {
  sideEventHelpModal?.classList.add('hidden');
}

function beginSideEventDraft(context) {
  if (!context) return;
  ganttCreateDraft = null;
  ganttRenameTaskIndex = null;
  sideEventRenameId = null;
  sideEventDraft = {
    date: context.date,
    start: context.start,
    dur: context.dur,
    lane: context.lane === 'below' ? 'below' : 'above',
    timeline: context.timeline,
  };
  renderGanttChart();
}

function commitSideEventDraft(name) {
  const draft = sideEventDraft;
  const text = (name || '').trim();
  sideEventDraft = null;
  if (!draft || !text) {
    renderGanttChart();
    return;
  }
  const timeline = draft.timeline || timelineForDate(draft.date);
  state.sideEvents.push({
    id: crypto.randomUUID(),
    text,
    scheduledDate: draft.date,
    windowStartMinutes: timelineClock(timeline, draft.start),
    limitMs: draft.dur * 60000,
    lane: draft.lane === 'below' ? 'below' : 'above',
    ganttColor: 'gray',
  });
  finishGanttEdit(true);
}

function cancelSideEventDraft() {
  if (!sideEventDraft) return;
  sideEventDraft = null;
  renderGanttChart();
}

function beginSideEventRename(id) {
  const event = sideEventById(id);
  if (!event || event.subscriptionId) return;
  cancelGanttSegmentDetail();
  endGanttDrag();
  hideGanttColorMenu();
  hideSideEventMenu();
  sideEventDraft = null;
  sideEventRenameId = id;
  renderGanttChart();
}

function commitSideEventRename(name) {
  const id = sideEventRenameId;
  if (!id) return;
  sideEventRenameId = null;
  const event = sideEventById(id);
  const text = (name || '').trim();
  if (!event || !text || text === event.text) {
    renderGanttChart();
    return;
  }
  event.text = text;
  finishGanttEdit(true);
}

function cancelSideEventRename() {
  if (!sideEventRenameId) return;
  sideEventRenameId = null;
  renderGanttChart();
}

function setSideEventColor(colorId) {
  const event = sideEventById(sideEventMenuId);
  const color = normalizeGanttColor(colorId);
  const remembered = rememberRecentGanttColor(color);
  hideSideEventMenu();
  if (!event || !color) return;
  if (event.ganttColor === color && !remembered) return;
  event.ganttColor = color;
  if (event.subscriptionId) event.ganttColorCustom = true;
  finishGanttEdit(true);
}

function toggleSideEventLane() {
  const event = sideEventById(sideEventMenuId);
  hideSideEventMenu();
  if (!event) return;
  event.lane = event.lane === 'above' ? 'below' : 'above';
  finishGanttEdit(true);
}

function deleteSideEvent() {
  const event = sideEventById(sideEventMenuId);
  hideSideEventMenu();
  if (!event) return;
  const index = state.sideEvents.indexOf(event);
  if (index < 0) return;
  state.sideEvents.splice(index, 1);
  finishGanttEdit(true);
}

function onSideEventMenuClick(e) {
  if (e.target.closest('[data-side-add]')) {
    e.stopPropagation();
    const context = sideCreateContext;
    hideSideEventMenu();
    beginSideEventDraft(context);
    return;
  }
  if (e.target.closest('[data-side-help]')) {
    e.stopPropagation();
    openSideEventHelp();
    return;
  }
  if (e.target.closest('[data-side-move]')) {
    e.stopPropagation();
    toggleSideEventLane();
    return;
  }
  if (e.target.closest('[data-side-delete]')) {
    e.stopPropagation();
    deleteSideEvent();
    return;
  }
  if (e.target.closest('[data-gantt-color-add]')) {
    e.preventDefault();
    e.stopPropagation();
    openGanttCustomColorPicker('side');
    return;
  }
  const swatch = e.target.closest('[data-gantt-color]');
  if (!swatch) return;
  e.stopPropagation();
  setSideEventColor(swatch.dataset.ganttColor);
}

function sideEventDraftMarkup(draft, span) {
  if (!draft || !span) return '';
  const color = ganttColorValue('gray');
  return `
    <div class="gantt-side-event gantt-side-event--draft gantt-side-event--naming" style="left:${(draft.start / span) * 100}%;width:${(draft.dur / span) * 100}%;--side-fill:${color};">
      <input class="gantt-create-input gantt-side-input" type="text" maxlength="120" aria-label="Side event name" placeholder="Side event" />
    </div>
  `;
}

function sideEventJointsMarkup(event, placed, span, timeline) {
  const button = (kind, at) => {
    const time = formatClockMinutes(timelineClock(timeline, at));
    return `
      <button
        type="button"
        class="gantt-side-joint${kind === 'end' ? ' gantt-side-joint--end' : ''}"
        data-side-joint="${kind}"
        data-side-id="${escapeHtml(event.id)}"
        style="left:${(at / span) * 100}%"
        title="${escapeHtml(time)}"
        aria-label="${escapeHtml(`Adjust the ${kind} of ${event.text || 'side event'}, ${time}`)}"
      ><span class="gantt-joint-time">${escapeHtml(time)}</span></button>
    `;
  };
  return button('start', placed.offset) + button('end', placed.offset + placed.dur);
}

function allDayStripMarkup(date) {
  const events = allDayEventsForDate(date);
  if (!events.length) return '';
  const chips = events.map((event) => {
    const color = ganttColorValue(event.ganttColor || 'gray');
    const source = calendarSubscriptionById(event.subscriptionId)?.name || 'Calendar';
    return `
      <div
        class="gantt-all-day-event"
        data-side-id="${escapeHtml(event.id)}"
        style="--side-fill:${color};"
        title="${escapeHtml(`${event.text}. ${source}`)}"
      ><span class="gantt-side-event-name">${escapeHtml(event.text || 'Side event')}</span></div>
    `;
  }).join('');
  return `<div class="gantt-all-day">${chips}</div>`;
}

function sideLaneMarkup(date, lane, timeline) {
  const events = sideEventsForLane(date, lane);
  const draftHere = sideEventDraft && sideEventDraft.date === date && sideEventDraft.lane === lane;
  if (!events.length && !draftHere) return '';
  const span = timeline.span || 1;
  const bars = events.map((event) => {
    const placed = sideEventPlacement(event, timeline);
    if (!placed) return '';
    const naming = sideEventRenameId === event.id;
    const readonly = !!event.subscriptionId;
    const color = ganttColorValue(event.ganttColor || 'gray');
    const range = ganttRangeLabel(timeline, placed.offset, placed.dur);
    const source = readonly ? (calendarSubscriptionById(event.subscriptionId)?.name || 'Calendar') : '';
    const label = naming
      ? `<input class="gantt-create-input gantt-side-input" type="text" maxlength="120" aria-label="Side event name" value="${escapeHtml(event.text || '')}" />`
      : `<span class="gantt-side-event-name">${escapeHtml(event.text || 'Side event')}</span>`;
    const joints = naming || readonly ? '' : sideEventJointsMarkup(event, placed, span, timeline);
    const classes = [
      'gantt-side-event',
      naming ? 'gantt-side-event--naming' : '',
      readonly ? 'gantt-side-event--readonly' : '',
    ].filter(Boolean).join(' ');
    const title = naming
      ? 'Side event name'
      : readonly
        ? `${event.text} · ${range}. ${source}`
        : `${event.text} · ${range}. Right-click to recolor, move, or delete.`;
    return `
      <div class="gantt-side-item">
        <div
          class="${classes}"
          data-side-id="${escapeHtml(event.id)}"
          style="left:${(placed.offset / span) * 100}%;width:${(placed.dur / span) * 100}%;--side-fill:${color};"
          title="${escapeHtml(title)}"
        >${label}</div>
        ${joints}
      </div>
    `;
  }).join('');
  const draft = draftHere ? sideEventDraftMarkup(sideEventDraft, span) : '';
  return `<div class="gantt-side-lane" data-side-lane="${lane}">${bars}${draft}</div>`;
}

function bindSideEventInputs() {
  const draftInput = ganttChart?.querySelector('.gantt-side-event--draft .gantt-side-input');
  if (draftInput) {
    draftInput.addEventListener('keydown', (event) => {
      event.stopPropagation();
      if (event.key === 'Enter') {
        event.preventDefault();
        commitSideEventDraft(draftInput.value);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        cancelSideEventDraft();
      }
    });
    draftInput.addEventListener('blur', () => {
      if (!sideEventDraft) return;
      const text = draftInput.value.trim();
      if (!text) cancelSideEventDraft();
      else commitSideEventDraft(text);
    });
    draftInput.focus();
    return;
  }
  const renameInput = ganttChart?.querySelector('.gantt-side-event--naming .gantt-side-input');
  if (!renameInput) return;
  renameInput.addEventListener('keydown', (event) => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      commitSideEventRename(renameInput.value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelSideEventRename();
    }
  });
  renameInput.addEventListener('blur', () => {
    if (!sideEventRenameId) return;
    commitSideEventRename(renameInput.value);
  });
  renameInput.focus();
  renameInput.select();
}

function isSideEventDoubleClick(el) {
  const id = el?.dataset?.sideId;
  return !!id && id === sideEventClickId && Date.now() - sideEventClickAt < 400;
}

function paintSideEventDrag() {
  const drag = ganttDrag;
  if (!drag?.next || !drag.sideId) return;
  const el = ganttChart?.querySelector(`.gantt-side-event[data-side-id="${CSS.escape(drag.sideId)}"]`);
  if (!el) return;
  const span = drag.span || 1;
  el.style.left = `${(drag.next.start / span) * 100}%`;
  el.style.width = `${(drag.next.dur / span) * 100}%`;
  const joints = [...(el.parentElement?.querySelectorAll(`.gantt-side-joint[data-side-id="${CSS.escape(drag.sideId)}"]`) || [])];
  const timeline = drag.timeline || timelineForDate(drag.date || drag.originDate);
  joints.forEach((joint) => {
    const at = joint.dataset.sideJoint === 'end' ? drag.next.start + drag.next.dur : drag.next.start;
    const time = formatClockMinutes(timelineClock(timeline, at));
    joint.style.left = `${(at / span) * 100}%`;
    joint.title = time;
    joint.classList.add('gantt-side-joint--active');
    const label = joint.querySelector('.gantt-joint-time');
    if (label) label.textContent = time;
  });
  const targetDate = drag.date || drag.originDate;
  const stack = ganttChart?.querySelector(`.gantt-week-row[data-date="${targetDate}"] .gantt-week-stack`);
  const laneName = drag.lane === 'below' ? 'below' : (drag.lane === 'above' ? 'above' : (drag.sideEvent?.lane || 'above'));
  let lane = stack?.querySelector(`.gantt-side-lane[data-side-lane="${laneName}"]`);
  if (stack && !lane) {
    lane = document.createElement('div');
    lane.className = 'gantt-side-lane';
    lane.dataset.sideLane = laneName;
    if (laneName === 'above') stack.prepend(lane);
    else stack.append(lane);
  }
  if (lane && el.parentElement !== lane) {
    lane.appendChild(el);
    joints.forEach((joint) => lane.appendChild(joint));
  }
}

function hideSideEventHint() {
  document.getElementById('gantt-side-hint')?.classList.remove('is-visible');
  document.getElementById('gantt-task-hint')?.classList.remove('is-visible');
  document.getElementById('gantt-pointer-line')?.classList.remove('is-visible');
}

function updateGanttPointerLine(e) {
  const line = document.getElementById('gantt-pointer-line');
  const scroller = ganttChart?.querySelector('.gantt-week-scroll');
  const row = weekRowAtClientY(e.clientY);
  const track = row?.querySelector('.gantt-week-track');
  if (!line || !isGanttWeekView() || ganttDrag || !scroller || !track) {
    line?.classList.remove('is-visible');
    return;
  }
  const scrollRect = scroller.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();
  const trackRect = track.getBoundingClientRect();
  const labelRight = row.querySelector('.gantt-week-label')?.getBoundingClientRect().right ?? scrollRect.left;
  const gridLeft = Math.max(scrollRect.left, labelRight, trackRect.left);
  const gridRight = Math.min(scrollRect.right, trackRect.right);
  const top = Math.max(scrollRect.top, rowRect.top);
  const bottom = Math.min(scrollRect.bottom, rowRect.bottom);
  if (e.clientX < gridLeft || e.clientX > gridRight || e.clientY < top || e.clientY > bottom || bottom <= top) {
    line.classList.remove('is-visible');
    return;
  }
  line.classList.add('is-visible');
  line.style.left = `${e.clientX}px`;
  line.style.top = `${top}px`;
  line.style.height = `${bottom - top}px`;
}

function weekTrackHintHit(clientX, clientY) {
  if (!isGanttWeekView() || ganttDrag || ganttCreateDraft || sideEventDraft || sideEventRenameId != null || ganttRenameTaskIndex != null) return null;
  const row = weekRowAtClientY(clientY);
  const track = row?.querySelector('.gantt-week-track');
  if (!track) return null;
  const rect = track.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--edit-scale')) || 1;
  const halfBar = (52.5 * scale) / 2;
  const mid = rect.top + rect.height / 2;
  return { inTaskBand: clientY >= mid - halfBar && clientY <= mid + halfBar };
}

function sideEventHintZone(clientX, clientY) {
  const hit = weekTrackHintHit(clientX, clientY);
  return !!hit && !hit.inTaskBand;
}

function placeGanttCreateHint(hint, event, show) {
  if (!hint) return;
  hint.classList.toggle('is-visible', show);
  if (!show) return;
  hint.style.left = `${event.clientX + 12}px`;
  hint.style.top = `${event.clientY + 14}px`;
}

function updateSideEventHint(e) {
  const blocked = e.target.closest('button, input, textarea, .gantt-joint, .gantt-segment, .gantt-side-event, .gantt-side-joint, .gantt-all-day-event, .gantt-week-label, .gantt-week-head');
  const hit = blocked ? null : weekTrackHintHit(e.clientX, e.clientY);
  placeGanttCreateHint(document.getElementById('gantt-side-hint'), e, !!hit && !hit.inTaskBand);
  placeGanttCreateHint(document.getElementById('gantt-task-hint'), e, !!hit && hit.inTaskBand);
  updateGanttPointerLine(e);
}

function weekRowAtClientY(clientY) {
  const rows = ganttChart?.querySelectorAll('.gantt-week-row') || [];
  for (const row of rows) {
    const rect = row.getBoundingClientRect();
    if (clientY >= rect.top && clientY <= rect.bottom) return row;
  }
  return null;
}

function onSideEventPointerMove(e) {
  const drag = ganttDrag;
  if (!drag) return;
  if (drag.mode === 'side-move') {
    const row = weekRowAtClientY(e.clientY);
    if (row?.dataset.date) {
      drag.date = row.dataset.date;
      const track = row.querySelector('.gantt-week-track');
      if (track) drag.lane = sideEventLaneAt(e.clientY, track);
    }
  }
  const dxMin = ((e.clientX - drag.startX) / drag.trackWidth) * drag.span;
  const snap = ganttSnapSize(drag.span);
  if (drag.mode === 'side-resize-end') {
    let dur = Math.round((drag.originDur + dxMin) / snap) * snap;
    dur = Math.max(snap, Math.min(dur, drag.span - drag.originStart));
    drag.next = { start: drag.originStart, dur };
  } else if (drag.mode === 'side-resize-start') {
    const end = drag.originStart + drag.originDur;
    let start = Math.round((drag.originStart + dxMin) / snap) * snap;
    start = Math.max(0, Math.min(start, end - snap));
    drag.next = { start, dur: end - start };
  } else {
    let start = Math.round((drag.originStart + dxMin) / snap) * snap;
    start = Math.max(0, Math.min(start, Math.max(0, drag.span - drag.originDur)));
    drag.next = { start, dur: drag.originDur };
  }
  paintSideEventDrag();
}

function onSideEventPointerDown(e, target) {
  const id = target?.dataset?.sideId;
  const event = sideEventById(id);
  const row = target?.closest('.gantt-week-row');
  if (!event || event.subscriptionId || !row?.dataset.date) return;
  const measure = row.querySelector('.gantt-lane-fill') || row.querySelector('.gantt-week-track');
  if (!measure) return;
  const timeline = timelineForDate(row.dataset.date);
  const placed = sideEventPlacement(event, timeline);
  if (!placed) return;
  e.preventDefault();
  const rect = measure.getBoundingClientRect();
  const joint = target.dataset.sideJoint;
  ganttDrag = {
    free: true,
    mode: joint === 'start' ? 'side-resize-start' : joint === 'end' ? 'side-resize-end' : 'side-move',
    sideId: id,
    sideEvent: event,
    originStart: placed.offset,
    originDur: placed.dur,
    span: timeline.span,
    timeline,
    date: row.dataset.date,
    originDate: row.dataset.date,
    lane: event.lane === 'below' ? 'below' : 'above',
    week: true,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    trackWidth: Math.max(1, rect.width),
    next: { start: placed.offset, dur: placed.dur },
  };
  paintSideEventDrag();
  document.addEventListener('pointermove', onGanttPointerMove);
  document.addEventListener('pointerup', onGanttPointerUp);
}

function commitSideEventDrag(drag) {
  const event = sideEventById(drag?.sideId);
  if (!event || !drag.next) return false;
  const date = drag.date || event.scheduledDate;
  const timeline = timelineForDate(date);
  const start = timelineClock(timeline, drag.next.start);
  const limitMs = drag.next.dur * 60000;
  const lane = drag.mode === 'side-move' && (drag.lane === 'above' || drag.lane === 'below')
    ? drag.lane
    : event.lane;
  if (event.windowStartMinutes === start && event.limitMs === limitMs && event.scheduledDate === date && event.lane === lane) {
    return false;
  }
  event.windowStartMinutes = start;
  event.limitMs = limitMs;
  event.scheduledDate = date;
  event.lane = lane;
  return true;
}

function renderWeekGanttChart() {
  const jumpToWindow = ganttWeekJumpToWindow || ganttFocusToday;
  const scrollAnchor = jumpToWindow ? null : (ganttWeekScrollAnchor || captureGanttWeekScrollAnchor());
  ganttWeekScrollAnchor = null;
  if (jumpToWindow) resetGanttWeekLoadedRange();
  const maxAllDay = loadedWeekDates().reduce((max, date) => Math.max(max, allDayEventsForDate(date).length), 0);
  if (maxAllDay) {
    ganttChart.style.setProperty('--gantt-week-label', `calc((108px + ${maxAllDay} * 21px) * var(--edit-scale))`);
  } else {
    ganttChart.style.removeProperty('--gantt-week-label');
  }
  const preserveTime = ganttWeekScrollTime();
  const windowKey = `${state.weekWindowStartMinutes ?? ''}:${state.weekWindowEndMinutes ?? ''}`;
  if (ganttWeekFittedKey !== windowKey) ganttWeekScrollIntent = false;
  const snapToWindow = !ganttWeekScrollIntent || ganttWeekFittedKey !== windowKey;
  const today = todayDateKey();
  const sprintEnabled = isLabsFeatureEnabled('designSprints');
  const timeline = timelineForDate(today);
  const dedupedSideEvents = normalizeSideEvents(state.sideEvents);
  if (dedupedSideEvents.length !== (state.sideEvents || []).length) {
    state.sideEvents = dedupedSideEvents;
    persist({ skipUndoCheckpoint: true, skipBackupRotation: true });
  }
  const rows = loadedWeekDates().map((date) => {
    const layout = layoutForEntries(weekEntriesOnDate(date), timeline);
    const label = formatWeekdayLabel(date);
    const todayClass = date === today ? ' gantt-week-row--today' : '';
    const sprintBtn = sprintEnabled && date === today
      ? `<button type="button" class="gantt-week-play" data-week-sprint="${date}" aria-label="Start sprint for ${escapeHtml(label)}"><svg class="gantt-week-play-icon" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`
      : '';
    const dayControl = sprintEnabled
      ? `<button type="button" class="gantt-week-day" data-week-sprint="${date}">${escapeHtml(label)}</button>`
      : `<span class="gantt-week-day">${escapeHtml(label)}</span>`;
    const draft = ganttCreateDraft?.date === date ? ganttCreateDraftMarkup(timeline.span, date) : '';
    const nowLine = date === today ? ganttNowLineMarkup(timeline) : '';
    return `
      <div class="gantt-week-row${todayClass}" data-date="${date}">
        <div class="gantt-week-label">
          ${dayControl}
          ${sprintBtn}
          ${allDayStripMarkup(date)}
        </div>
        <div class="gantt-week-track">
          <div class="gantt-week-stack">
            ${sideLaneMarkup(date, 'above', timeline)}
            <div class="gantt-lane">
              <div class="gantt-lane-fill">
                ${ganttSegmentsMarkup(layout, timeline, true)}${draft}
              </div>
              ${ganttJointsMarkup(layout, timeline)}
              ${nowLine}
            </div>
            ${sideLaneMarkup(date, 'below', timeline)}
          </div>
        </div>
      </div>
    `;
  }).join('');
  ganttChart.innerHTML = `
    <div class="gantt-week-scroll">
      <div class="gantt-week">
        <div class="gantt-week-head">
          <div class="gantt-week-head-spacer" aria-hidden="true"></div>
          <div class="gantt-axis">${ganttWeekAxisMarkup(timeline)}</div>
        </div>
        <div class="gantt-week-body">
          ${ganttWeekGridMarkup(timeline)}
          ${rows}
        </div>
      </div>
    </div>
    <div class="gantt-week-fade gantt-week-fade--right" aria-hidden="true"></div>
  `;
  fitGanttSegmentLabels();
  bindGanttCreateInput();
  bindSideEventInputs();
  bindGanttWeekScrollIntent();
  renderWeekUnscheduled();
  finishGanttWeekViewport({
    snap: snapToWindow,
    time: preserveTime,
    windowKey,
  });
  layoutGanttWeekDayRows();
  if (jumpToWindow) {
    scrollGanttWeekToDate(currentScheduleWindowStartKey());
    ganttWeekJumpToWindow = false;
  } else {
    restoreGanttWeekScrollAnchor(scrollAnchor);
  }
  ensureGanttWeekResizeObserver();
}

function renderGanttChart() {
  if (!ganttTarget || !ganttChart || !ganttUnscheduled) return;
  const weekView = isGanttWeekView();
  ganttChart.classList.toggle('gantt-chart--week', weekView);
  ganttChart.classList.toggle('gantt-chart--focus-day', weekView && ganttFocusToday);
  ganttStage?.classList.toggle('gantt-stage--week', weekView);
  if (isGanttWeekView()) {
    renderWeekGanttChart();
    return;
  }
  applySchedulerSessionsCollapsed({ animate: false });
  if (plannedSessionsFilterMenu?.parentElement === document.body) closePlannedSessionsFilterMenu();
  const timeline = getGanttTimeline();
  const span = timeline.span;
  const layout = getGanttLayout();
  const unscheduled = getGanttEntries().filter(({ task }) => taskOffsetOnTimeline(task, timeline) == null);
  const axis = ganttAxisMarkup(timeline);

  const segments = layout.map((item, index) => {
    const name = item.task.text || 'Task';
    const range = ganttRangeLabel(timeline, item.offset, item.dur);
    const prev = layout[index - 1];
    const next = layout[index + 1];
    const capLeft = !prev || prev.offset + prev.dur < item.offset;
    const capRight = !next || item.offset + item.dur < next.offset;
    let caps = ' gantt-segment--free';
    if (capLeft) caps += ' gantt-segment--cap-left';
    if (capRight) caps += ' gantt-segment--cap-right';
    const paint = ganttSegmentPaint(item.task);
    const naming = ganttRenameTaskIndex === item.index ? ' gantt-segment--naming' : '';
    const done = item.task.completed ? 'Completed · ' : '';
    return `
      <div
        class="gantt-segment${caps}${paint.className}${naming}"
        data-index="${index}"
        data-task-index="${item.index}"
        style="left:${(item.offset / span) * 100}%;width:${(item.dur / span) * 100}%;${paint.style}"
        title="${escapeHtml(naming ? 'Task name' : `${done}${name} · ${range}. Right-click to complete, mark incomplete, change color, or delete.`)}"
      >
        ${ganttSegmentNameHtml(item.task, item.index, item.sessionId)}
      </div>
    `;
  }).join('');

  const jointsTouch = (left, right) => !!left && !!right && Math.abs((left.offset + left.dur) - right.offset) < 0.5;
  const joints = layout.flatMap((item, index) => {
    const name = item.task.text || 'Task';
    const startTime = formatClockMinutes(timelineClock(timeline, item.offset));
    const endTime = formatClockMinutes(timelineClock(timeline, item.offset + item.dur));
    const color = taskScheduleColor(item.task);
    const pairedStart = jointsTouch(layout[index - 1], item);
    const pairedEnd = jointsTouch(item, layout[index + 1]);
    const jointButton = (kind, at, time, paired) => {
      const pairedClass = paired ? ` gantt-joint--paired gantt-joint--paired-${kind}` : '';
      const colorStyle = paired ? `--joint-color:${color};` : '';
      const action = kind === 'start' ? 'start' : 'end';
      return `
        <button
          type="button"
          class="gantt-joint${kind === 'end' ? ' gantt-joint--end' : ''}${pairedClass}"
          data-joint="${kind}"
          data-task-index="${item.index}"
          style="left:${(at / span) * 100}%;${colorStyle}"
          title="${escapeHtml(paired ? `${name} · ${time}` : time)}"
          aria-label="${escapeHtml(`Adjust the ${action} of ${name}`)}"
        >
          <span class="gantt-joint-time">${escapeHtml(time)}</span>
        </button>
      `;
    };
    return [
      jointButton('start', item.offset, startTime, pairedStart),
      jointButton('end', item.offset + item.dur, endTime, pairedEnd),
    ];
  });

  const colorNote = layout.length ? ' Right-click a task to complete it, change its color, or delete it.' : '';
  const hint = `<p class="gantt-hint">Click or drag empty space to add a task. Double-click a task to rename it. Drop on the middle of a task to split it, then drag left or right to place the insert. Drop on an edge to swap. Drag a dot to change its length. Hold Option and drag a task to duplicate it.${colorNote}</p>`;
  const dayScrollRatio = ganttDayScrollRatio();

  ganttChart.innerHTML = `
    <div class="gantt-day-scroll">
      <div class="gantt-day-track">
        <div class="gantt-axis">${axis}</div>
        <div class="gantt-lane">
          <div class="gantt-lane-fill">
            ${ganttLaneGuidesMarkup(timeline)}${segments}${ganttCreateDraftMarkup(span)}
          </div>
          ${joints.join('')}
          ${ganttNowLineMarkup(timeline)}
        </div>
      </div>
    </div>
    ${hint}
  `;
  layoutGanttDayViewport({ ratio: dayScrollRatio });
  fitGanttSegmentLabels();
  bindGanttCreateInput();
  ensureGanttWeekResizeObserver();

  if (!unscheduled.length) {
    ganttUnscheduled.innerHTML = '';
    ganttUnscheduled.classList.add('hidden');
    return;
  }

  ganttUnscheduled.classList.remove('hidden');
  ganttUnscheduled.innerHTML = `
    <p class="gantt-unscheduled-label">Not scheduled</p>
    <div class="gantt-unscheduled-list">
      ${unscheduled.map(({ task, index, sessionId }) => {
        const name = escapeHtml(task.text || 'Task');
        const duration = task.limitMs > 0 ? ` · ${escapeHtml(formatLimitField(task.limitMs))}` : '';
        const billable = taskBillableIconHtml(task, sessionId, 'gantt-place-billable');
        return `<button type="button" class="gantt-place-btn" data-task-index="${index}" title="Add to the schedule">${name}${billable}${duration}</button>`;
      }).join('')}
    </div>
  `;
}

function syncWeekChains() {
  const dates = new Set();
  let changed = false;
  getWeekGanttEntries().forEach((entry) => {
    if (!taskIsScheduled(entry.task)) return;
    if (!isDateKey(entry.task.scheduledDate)) {
      entry.task.scheduledDate = todayDateKey();
      changed = true;
    }
    dates.add(entry.task.scheduledDate);
  });
  dates.forEach((date) => {
    const tasks = weekEntriesOnDate(date).map((entry) => entry.task);
    const timeline = timelineForDate(date);
    if (ensureTasksOnTimeline(tasks, timeline, date)) changed = true;
    if (resolveFreeDayPlacements(tasks, timeline)) changed = true;
    if (assignGanttColors(tasks.filter((task) => taskOffsetOnTimeline(task, timeline) != null))) changed = true;
  });
  return changed;
}

function syncGanttChain() {
  if (isGanttWeekView()) return syncWeekChains();
  const timeline = getGanttTimeline();
  const tasks = getGanttEntries().map((entry) => entry.task);
  let changed = false;
  tasks.forEach((task) => {
    if (taskIsScheduled(task) && !isDateKey(task.scheduledDate)) {
      task.scheduledDate = todayDateKey();
      changed = true;
    }
  });
  if (weekSchedulerAvailable() && ensureTasksOnTimeline(
    tasks.filter((task) => taskScheduledOnDate(task, todayDateKey())),
    timeline,
    todayDateKey(),
  )) changed = true;
  const placed = resolveFreeDayPlacements(tasks, timeline);
  const colored = assignGanttColors(tasks.filter((task) => taskOffsetOnTimeline(task, timeline) != null));
  return changed || placed || colored;
}

function ganttWindowEditable() {
  if (!ganttTarget) return false;
  if (ganttTarget.kind === 'quickStart') return !!quickStartSchedulerDraft;
  return !!getPlannedSession(ganttTarget.sessionId);
}

function readGanttWindowDraft() {
  return {
    start: parseWindowField(ganttWindowStartInput?.value),
    end: parseWindowField(ganttWindowEndInput?.value),
  };
}

function weekDayScheduledMs(date) {
  return weekEntriesOnDate(date).reduce(
    (sum, entry) => sum + (entry.task.limitMs > 0 ? entry.task.limitMs : 0),
    0,
  );
}

function updateGanttWindowFit() {
  if (!ganttWindowFit) return;
  const { start, end } = readGanttWindowDraft();
  const windowMs = start.minutes != null && end.minutes != null && start.minutes !== end.minutes
    ? getSessionWindowDurationMs({
      windowStartMinutes: start.minutes,
      windowEndMinutes: end.minutes,
    })
    : null;
  const totalMs = isGanttWeekView()
    ? weekDates().reduce((max, date) => Math.max(max, weekDayScheduledMs(date)), 0)
    : getGanttEntries().reduce((sum, { task }) => sum + (task.limitMs > 0 ? task.limitMs : 0), 0);
  const text = sessionWindowFitText(totalMs, windowMs);
  ganttWindowFit.textContent = text;
  ganttWindowFit.classList.toggle('hidden', !text);
  ganttWindowFit.classList.toggle('session-window-fit--over', !!(text && totalMs > windowMs));
}

function syncGanttToolbar() {
  const available = weekSchedulerAvailable();
  ganttToolbar?.classList.toggle('hidden', !available);
  ganttCalendarsSection?.classList.toggle('hidden', !available);
  const week = isGanttWeekView();
  ganttViewDayBtn?.classList.toggle('gantt-view-btn--active', !week);
  ganttViewWeekBtn?.classList.toggle('gantt-view-btn--active', week);
  ganttViewDayBtn?.setAttribute('aria-pressed', week ? 'false' : 'true');
  ganttViewWeekBtn?.setAttribute('aria-pressed', week ? 'true' : 'false');
  ganttWeekNav?.classList.toggle('hidden', !week);
  ganttWeekSettings?.classList.toggle('hidden', !available);
  ganttWeekFocusBtn?.setAttribute('aria-pressed', ganttFocusToday ? 'true' : 'false');
  if (week && ganttWeekRange) {
    ganttWeekRange.textContent = formatWeekRangeLabel(currentScheduleWindowStartKey());
  }
  syncGanttWeekNavLabels();
}

function syncGanttWeekNavLabels() {
  const weekAligned = scheduleWindowUsesWeekStart();
  if (ganttWeekTodayBtn) ganttWeekTodayBtn.textContent = weekAligned ? 'This week' : 'Today';
  const prevLabel = weekAligned ? 'Previous week' : 'Previous days';
  const nextLabel = weekAligned ? 'Next week' : 'Next days';
  ganttWeekPrevBtn?.setAttribute('aria-label', prevLabel);
  ganttWeekPrevBtn?.setAttribute('title', prevLabel);
  ganttWeekNextBtn?.setAttribute('aria-label', nextLabel);
  ganttWeekNextBtn?.setAttribute('title', nextLabel);
}

function syncWeekWindowFields() {
  ganttWindow?.classList.remove('hidden');
  ganttWindowScope?.classList.add('hidden');
  ganttWindowClearBtn?.classList.remove('hidden');
  ganttModalRange?.classList.add('hidden');
  if (ganttWindowStartInput && document.activeElement !== ganttWindowStartInput) {
    ganttWindowStartInput.value = formatClockMinutes(state.weekWindowStartMinutes);
  }
  if (ganttWindowEndInput && document.activeElement !== ganttWindowEndInput) {
    ganttWindowEndInput.value = formatClockMinutes(state.weekWindowEndMinutes);
  }
  updateGanttWindowFit();
}

function syncGanttWindowGear() {
  const visible = !!ganttWindow && !ganttWindow.classList.contains('hidden');
  ganttWindowGearBtn?.classList.toggle('hidden', !visible);
  if (!visible) closeGanttWindowModal();
}

function renderWeekSettings() {
  if (!ganttWeekStartDays || !ganttWeekShowDays) return;
  const start = normalizeWeekStartsOn(state.weekStartsOn);
  const hidden = new Set(normalizeHiddenWeekdays(state.hiddenWeekdays));
  const dayCount = scheduleDayCount();
  ganttWeekStartSetting?.classList.toggle('hidden', !scheduleWindowUsesWeekStart());
  if (ganttWeekDayCount) {
    ganttWeekDayCount.innerHTML = [3, 7, 10].map((count) => `
      <button type="button" class="gantt-week-day-btn" role="radio" data-schedule-days="${count}" aria-checked="${count === dayCount ? 'true' : 'false'}">${count}</button>
    `).join('');
  }
  ganttWeekStartDays.innerHTML = WEEKDAY_LABELS.map((label, day) => `
    <button type="button" class="gantt-week-day-btn" role="radio" data-week-start="${day}" aria-checked="${day === start ? 'true' : 'false'}">${label}</button>
  `).join('');
  ganttWeekShowDays.innerHTML = WEEKDAY_LABELS.map((label, day) => `
    <button type="button" class="gantt-week-day-btn" data-week-show="${day}" aria-pressed="${hidden.has(day) ? 'false' : 'true'}">${label}</button>
  `).join('');
}

function setWeekStartsOn(day) {
  const next = normalizeWeekStartsOn(day);
  if (next === normalizeWeekStartsOn(state.weekStartsOn)) return;
  state.weekStartsOn = next;
  if (scheduleWindowUsesWeekStart()) {
    const anchor = addDateKeys(currentScheduleWindowStartKey(), 3);
    ganttWeekStartKey = weekStartDateKey(anchor);
  }
  persist({ skipUndoCheckpoint: true });
  renderWeekSettings();
  syncGanttWindowControls();
  jumpGanttWeekWindow();
  renderGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function setScheduleDayCount(count) {
  const next = normalizeScheduleDayCount(count);
  if (next === scheduleDayCount()) return;
  const currentStart = currentScheduleWindowStartKey();
  const currentDates = weekDates();
  const today = todayDateKey();
  state.scheduleDayCount = next;
  if (next === 7) ganttWeekStartKey = weekStartDateKey(currentStart);
  else if (currentDates.includes(today)) ganttWeekStartKey = today;
  else ganttWeekStartKey = currentStart;
  persist({ skipUndoCheckpoint: true });
  renderWeekSettings();
  syncGanttWindowControls();
  jumpGanttWeekWindow();
  renderGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function toggleHiddenWeekday(day) {
  const weekday = normalizeWeekStartsOn(day);
  const hidden = new Set(normalizeHiddenWeekdays(state.hiddenWeekdays));
  if (hidden.has(weekday)) hidden.delete(weekday);
  else if (hidden.size >= 6) return;
  else hidden.add(weekday);
  state.hiddenWeekdays = [...hidden].sort((a, b) => a - b);
  persist({ skipUndoCheckpoint: true });
  renderWeekSettings();
  syncGanttWindowControls();
  jumpGanttWeekWindow();
  renderGanttChart();
}

function openGanttWindowModal() {
  if (!ganttWindowModal || !ganttWindow || ganttWindow.classList.contains('hidden')) return;
  renderWeekSettings();
  renderCalendarsModal();
  ganttWindowModal.classList.remove('hidden');
  ganttWindowGearBtn?.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => ganttWindowStartInput?.focus());
}

function closeGanttWindowModal(options = {}) {
  const wasOpen = !!ganttWindowModal && !ganttWindowModal.classList.contains('hidden');
  ganttWindowModal?.classList.add('hidden');
  ganttWindowGearBtn?.setAttribute('aria-expanded', 'false');
  if (wasOpen && options.restoreFocus && ganttWindowGearBtn && !ganttWindowGearBtn.classList.contains('hidden')) {
    ganttWindowGearBtn.focus();
  }
}

function toggleGanttWindowModal() {
  if (ganttWindowModal && !ganttWindowModal.classList.contains('hidden')) {
    closeGanttWindowModal({ restoreFocus: true });
    return;
  }
  openGanttWindowModal();
}

function syncGanttWindowControls() {
  syncGanttToolbar();
  if (weekSchedulerAvailable()) {
    syncWeekWindowFields();
    syncGanttWindowGear();
    return;
  }
  const editable = ganttWindowEditable();
  const session = getGanttSession();
  ganttWindowScope?.classList.add('hidden');
  ganttWindow?.classList.toggle('hidden', !editable);
  ganttWindowClearBtn?.classList.toggle('hidden', !editable);
  if (!editable) {
    ganttWindowFit?.classList.add('hidden');
    const timeline = getGanttTimeline();
    if (ganttModalRange) {
      ganttModalRange.textContent = timeline.hasWindow ? timeline.label : 'Full day';
      ganttModalRange.classList.remove('hidden');
    }
    syncGanttWindowGear();
    return;
  }
  ganttModalRange?.classList.add('hidden');
  if (ganttWindowStartInput && document.activeElement !== ganttWindowStartInput) {
    ganttWindowStartInput.value = formatClockMinutes(session?.windowStartMinutes);
  }
  if (ganttWindowEndInput && document.activeElement !== ganttWindowEndInput) {
    ganttWindowEndInput.value = formatClockMinutes(session?.windowEndMinutes);
  }
  updateGanttWindowFit();
  syncGanttWindowGear();
}

function refreshGanttAfterWindowChange() {
  if (weekSchedulerAvailable()) syncWeekChains();
  else syncGanttChain();
  renderGanttChart();
  if (ganttTarget?.kind === 'quickStart') return;
  persist();
  renderEditView();
}

function applyWeekWindowFromFields() {
  const { start, end } = readGanttWindowDraft();
  updateGanttWindowFit();
  if (start.empty && end.empty) {
    if (state.weekWindowStartMinutes == null && state.weekWindowEndMinutes == null) return;
    state.weekWindowStartMinutes = null;
    state.weekWindowEndMinutes = null;
    refreshGanttAfterWindowChange();
    return;
  }
  if (start.empty || end.empty || start.minutes == null || end.minutes == null || start.minutes === end.minutes) return;
  if (state.weekWindowStartMinutes === start.minutes && state.weekWindowEndMinutes === end.minutes) return;
  state.weekWindowStartMinutes = start.minutes;
  state.weekWindowEndMinutes = end.minutes;
  refreshGanttAfterWindowChange();
}

function applyGanttWindowFromFields() {
  if (weekSchedulerAvailable()) {
    applyWeekWindowFromFields();
    return;
  }
  const session = ganttTarget?.kind === 'quickStart'
    ? quickStartSchedulerDraft
    : getPlannedSession(ganttTarget?.sessionId);
  if (!session) return;
  const { start, end } = readGanttWindowDraft();
  updateGanttWindowFit();
  if (start.empty && end.empty) {
    if (session.windowStartMinutes == null && session.windowEndMinutes == null) return;
    session.windowStartMinutes = null;
    session.windowEndMinutes = null;
    refreshGanttAfterWindowChange();
    return;
  }
  if (start.empty || end.empty || start.minutes == null || end.minutes == null || start.minutes === end.minutes) return;
  if (session.windowStartMinutes === start.minutes && session.windowEndMinutes === end.minutes) return;
  session.windowStartMinutes = start.minutes;
  session.windowEndMinutes = end.minutes;
  if (ganttTarget?.kind === 'quickStart') {
    resolveFreeDayPlacements(session.tasks, getPlacementTimeline(session));
  } else {
    clampTasksToSessionWindow(session);
  }
  refreshGanttAfterWindowChange();
}

function clearGanttWindow() {
  if (ganttWindowStartInput) ganttWindowStartInput.value = '';
  if (ganttWindowEndInput) ganttWindowEndInput.value = '';
  applyGanttWindowFromFields();
}

let ganttScreenClosing = false;
let ganttScreenCloseTimer = null;

function schedulerUsesFullScreen() {
  return !document.body.classList.contains('design-sprint-scheduler-open');
}

function workspaceScheduleTabActive() {
  if (!isLabsFeatureEnabled('scheduler') || ganttScreenClosing) return false;
  if (!schedulerUsesFullScreen()) return false;
  if (!document.body.classList.contains('scheduler-open')) return false;
  if (!ganttModal || ganttModal.classList.contains('hidden')) return false;
  return isGanttWeekView();
}

function syncWorkspaceTabs() {
  const enabled = isLabsFeatureEnabled('scheduler');
  const scheduleOn = workspaceScheduleTabActive();
  document.querySelectorAll('.workspace-tabs').forEach((tabs) => {
    const inScheduler = tabs.id === 'gantt-workspace-tabs';
    tabs.classList.toggle('hidden', !enabled || (inScheduler && !scheduleOn));
    tabs.querySelectorAll('[data-workspace-tab]').forEach((button) => {
      const selected = button.dataset.workspaceTab === (scheduleOn ? 'schedule' : 'tasks');
      button.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  });
}

function onWorkspaceTabClick(event) {
  const button = event.target.closest('[data-workspace-tab]');
  if (!button || !button.closest('.workspace-tabs')) return;
  if (button.dataset.workspaceTab === 'schedule') {
    openGanttChart('planned', BRAINDUMP_SESSION_ID);
    return;
  }
  if (ganttModal && !ganttModal.classList.contains('hidden')) closeGanttChart();
}

function schedulerMotionReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function cancelGanttScreenClose() {
  ganttScreenClosing = false;
  if (ganttScreenCloseTimer) {
    clearTimeout(ganttScreenCloseTimer);
    ganttScreenCloseTimer = null;
  }
  ganttModal?.querySelector('.gantt-modal-card')?.removeEventListener('transitionend', onGanttScreenTransitionEnd);
}

function finishGanttScreenHide() {
  cancelGanttScreenClose();
  ganttModal?.classList.add('hidden');
  ganttModal?.classList.remove('clear-session-modal--stacked');
  document.body.classList.remove('scheduler-open', 'scheduler-shown');
  syncWorkspaceTabs();
}

function onGanttScreenTransitionEnd(event) {
  if (!ganttScreenClosing) return;
  if (event.propertyName !== 'transform') return;
  const card = ganttModal?.querySelector('.gantt-modal-card');
  if (event.target !== card) return;
  finishGanttScreenHide();
}

function showGanttScreen() {
  cancelGanttScreenClose();
  const full = schedulerUsesFullScreen();
  const alreadyOpen = full
    && document.body.classList.contains('scheduler-open')
    && document.body.classList.contains('scheduler-shown')
    && !ganttModal.classList.contains('hidden');
  if (!full) {
    document.body.classList.remove('scheduler-open', 'scheduler-shown');
    ganttModal.classList.remove('hidden');
    syncWorkspaceTabs();
    return;
  }
  if (alreadyOpen) {
    syncWorkspaceTabs();
    return;
  }
  document.body.classList.add('scheduler-open');
  if (schedulerMotionReduced()) {
    document.body.classList.add('scheduler-shown');
    ganttModal.classList.remove('hidden');
    syncWorkspaceTabs();
    return;
  }
  document.body.classList.remove('scheduler-shown');
  ganttModal.classList.remove('hidden');
  void ganttModal.offsetWidth;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (ganttScreenClosing || ganttModal.classList.contains('hidden')) return;
      if (!document.body.classList.contains('scheduler-open')) return;
      document.body.classList.add('scheduler-shown');
      syncWorkspaceTabs();
    });
  });
  syncWorkspaceTabs();
}

function hideGanttScreen(immediate) {
  const animated = !immediate
    && document.body.classList.contains('scheduler-shown')
    && !schedulerMotionReduced();
  if (!animated) {
    finishGanttScreenHide();
    return;
  }
  if (ganttScreenClosing) return;
  ganttScreenClosing = true;
  syncWorkspaceTabs();
  document.body.classList.remove('scheduler-shown');
  const card = ganttModal.querySelector('.gantt-modal-card');
  card?.addEventListener('transitionend', onGanttScreenTransitionEnd);
  ganttScreenCloseTimer = setTimeout(() => {
    if (!ganttScreenClosing) return;
    finishGanttScreenHide();
  }, 420);
}

function setSchedulerWindowOpen(open) {
  const resize = window.slashIt?.setSchedulerWindow;
  if (!resize) return;
  resize(!!open).catch((err) => {
    console.error('Failed to resize the scheduler window:', err);
  });
}

function openGanttChart(kind, sessionId, options = {}) {
  if (!isLabsFeatureEnabled('scheduler')) return;
  if (kind === 'quickStart' && !quickStartSchedulerDraft) return;
  if (kind === 'planned' && !getPlannedSession(sessionId)) return;
  const focusDate = isDateKey(options.date) ? options.date : todayDateKey();
  const openWeek = kind !== 'quickStart' && !sprintSchedulerOpen;
  ganttTarget = { kind, sessionId };
  ganttView = openWeek ? 'week' : 'day';
  ganttWeekStartKey = scheduleWindowStartForDate(focusDate);
  jumpGanttWeekWindow();
  const changed = syncGanttChain();
  syncGanttTitle();
  syncGanttWindowControls();
  renderGanttChart();
  ganttModal.classList.toggle('clear-session-modal--stacked', kind === 'quickStart');
  showGanttScreen();
  setSchedulerWindowOpen(true);
  scheduleGanttNowLineTick();
  if (changed && kind !== 'quickStart') {
    persist();
    renderEditView();
  }
  if (kind !== 'quickStart' && schedulerCalendarNeedsSync()) requestCalendarSync();
}

function closeGanttChart(options = {}) {
  if (!ganttModal || ganttModal.classList.contains('hidden') || ganttScreenClosing) return;
  if (tutorialTourId === 'scheduler') stopTutorial();
  clearGanttNowLineTimer();
  schedulerPlacementUndo = [];
  setSchedulerWindowOpen(false);
  const fromQuickStart = ganttTarget?.kind === 'quickStart';
  const returnToSprint = options.skipSprintReturn !== true
    && !fromQuickStart
    && sprintSchedulerOpen
    && state.mode === 'focus';
  ganttCreateDraft = null;
  ganttRenameTaskIndex = null;
  sideEventDraft = null;
  sideEventRenameId = null;
  cancelGanttSegmentDetail();
  endGanttDrag();
  hideGanttColorMenu();
  hideSideEventMenu();
  hideSideEventHint();
  closeSideEventHelp();
  closeWeekSprintModal();
  closeGanttWindowModal();
  ganttView = 'day';
  ganttWeekFittedKey = null;
  ganttWeekScrollIntent = false;
  ganttTimeZoom = 1;
  sprintQueueRailPending = false;
  clearGanttWeekSnapTimers();
  ganttTarget = null;
  const immediate = options.immediate === true
    || options.skipSprintReturn === true
    || document.body.classList.contains('design-sprint-scheduler-open');
  hideGanttScreen(immediate);
  if (fromQuickStart) {
    applyQuickStartTasksFromScheduler();
    return;
  }
  if (returnToSprint) {
    returnToSprintFromScheduler();
    return;
  }
  sprintSchedulerOpen = false;
  document.body.classList.remove('design-sprint-scheduler-open');
  renderEditView();
}

function commitGanttDurations(durs) {
  const layout = getGanttLayout();
  if (!layout.length || layout.length !== durs.length) return false;
  noteSchedulerTasks(layout.map((entry) => entry.task));
  const timeline = getGanttTimeline();
  let offset = 0;
  let changed = false;
  layout.forEach((entry, index) => {
    const limitMs = durs[index] * 60000;
    const start = timelineClock(timeline, offset);
    if (entry.task.limitMs !== limitMs || entry.task.windowStartMinutes !== start) {
      entry.task.limitMs = limitMs;
      entry.task.windowStartMinutes = start;
      changed = true;
    }
    offset += durs[index];
  });
  return changed;
}

function snappedGanttDuration(minutes, span) {
  const snap = ganttSnapSize(span);
  const wanted = Math.max(1, Math.round(minutes));
  if (snap <= 1) return wanted;
  return Math.max(snap, Math.round(wanted / snap) * snap);
}

function packGanttTasksInOrder(tasks, durations, timeline) {
  let offset = 0;
  tasks.forEach((task, index) => {
    const dur = Math.max(1, durations[index] || 1);
    task.limitMs = dur * 60000;
    task.windowStartMinutes = timelineClock(timeline, offset);
    offset += dur;
  });
}

function finishGanttEdit(changed, options = {}) {
  if (ganttTarget?.kind === 'quickStart') {
    discardSchedulerGesture();
    renderGanttChart();
    return;
  }
  if (!changed) {
    discardSchedulerGesture();
    renderGanttChart();
    return;
  }
  commitSchedulerGesture();
  if (ganttTarget?.kind !== 'planned' || isGanttWeekView()) syncFreeTimeTasks();
  sortBraindumpSchedule();
  if (sprintSchedulerOpen && state.mode === 'focus') {
    syncTodayScheduleIntoQueue({ force: true });
  }
  persist(options.schedulerDrop ? { schedulerDrop: true } : undefined);
  renderGanttChart();
  if (sprintSchedulerOpen && isDesignSprintFocus()) renderDesignSprintBar();
  else if (sprintSchedulerOpen && state.mode === 'focus') renderFocusView();
  renderEditView();
}

function nowOffsetOnTimeline(timeline, now = Date.now()) {
  const clock = minutesSinceMidnight(now);
  if (!timeline) return clock;
  const span = timeline.span || 24 * 60;
  const start = timeline.start || 0;
  if (!timeline.hasWindow) return Math.max(0, Math.min(clock - start, Math.max(0, span - 1)));
  if (!clockInsideTimeline(timeline, clock)) return null;
  const offset = timelineOffset(timeline, clock);
  if (offset == null || offset >= span) return null;
  return offset;
}

function addFreeDayTask(entry, timeline) {
  const span = timeline.span;
  const layout = getFreeDayLayout(timeline);
  const wanted = entry.task.limitMs > 0 ? taskDurationMinutes(entry.task) : 30;
  const dur = snappedGanttDuration(wanted, span);
  const nowOffset = nowOffsetOnTimeline(timeline);
  const latestEnd = layout.reduce((end, item) => Math.max(end, item.offset + item.dur), 0);
  const start = nowOffset == null ? latestEnd : Math.max(latestEnd, nowOffset);
  noteSchedulerPlacement(entry.task);
  entry.task.scheduledDate = todayDateKey();
  if (start < span) {
    entry.task.windowStartMinutes = timelineClock(timeline, start);
    entry.task.limitMs = Math.min(dur, Math.max(1, span - start)) * 60000;
  } else {
    entry.task.windowStartMinutes = minutesSinceMidnight();
    entry.task.limitMs = dur * 60000;
  }
  assignGanttColors(getGanttEntries().map((item) => item.task).filter((task) => taskOffsetOnTimeline(task, timeline) != null));
  finishGanttEdit(true);
}

function scheduleTasksAtNow(items) {
  if (!isGanttWeekView()) return;
  const tasks = (items || [])
    .map(({ list, index }) => getTasksForList(list)?.[index])
    .filter((task) => task && !task.freeTime && !task.completed && !taskIsScheduled(task));
  if (!tasks.length) return;
  const date = todayDateKey();
  const timeline = ganttWeekDayTimeline();
  const layout = layoutForEntries(weekEntriesOnDate(date), timeline);
  const nowOffset = nowOffsetOnTimeline(timeline);
  let cursor = Math.max(
    nowOffset == null ? 0 : nowOffset,
    layout.reduce((end, item) => Math.max(end, item.offset + item.dur), 0),
  );
  tasks.forEach((task) => {
    noteSchedulerPlacement(task);
    const wanted = task.limitMs > 0 ? taskDurationMinutes(task) : 30;
    const dur = snappedGanttDuration(wanted, timeline.span);
    const start = Math.min(cursor, Math.max(0, timeline.span - 1));
    task.scheduledDate = date;
    task.windowStartMinutes = timelineClock(timeline, start);
    task.limitMs = Math.min(dur, Math.max(1, timeline.span - start)) * 60000;
    cursor = start + Math.max(1, Math.round(task.limitMs / 60000));
  });
  const placed = weekEntriesOnDate(date).map((entry) => entry.task);
  assignGanttColors(placed.filter((task) => taskOffsetOnTimeline(task, timeline) != null));
  if (!loadedWeekDates().includes(date) && !weekDates().includes(date)) {
    ganttWeekStartKey = scheduleWindowStartForDate(date);
    jumpGanttWeekWindow();
  }
  finishGanttEdit(true);
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function addGanttTask(index) {
  const entry = ganttEntryByIndex(index);
  const timeline = getGanttTimeline();
  if (!entry || taskOffsetOnTimeline(entry.task, timeline) != null) return;
  addFreeDayTask(entry, timeline);
}

function clearGanttTimeGuides() {
  ganttChart?.querySelectorAll('.gantt-time-guide').forEach((guide) => guide.remove());
}

function syncGanttTimeGuide(lane, kind, minutes, span, time) {
  let guide = lane.querySelector(`.gantt-time-guide--${kind}`);
  if (!guide) {
    guide = document.createElement('div');
    guide.className = `gantt-time-guide gantt-time-guide--${kind}`;
    guide.innerHTML = '<span class="gantt-time-guide-time"></span>';
    lane.appendChild(guide);
  }
  const ratio = minutes / span;
  guide.classList.toggle('gantt-time-guide--edge-start', ratio < 0.08);
  guide.classList.toggle('gantt-time-guide--edge-end', ratio > 0.92);
  guide.style.left = `${ratio * 100}%`;
  const label = guide.querySelector('.gantt-time-guide-time');
  if (label) label.textContent = time;
  return guide;
}

function syncGanttTimeGuides(start, dur, span, startTime, endTime) {
  const lane = ganttDrag?.root?.querySelector?.('.gantt-lane') || ganttChart?.querySelector('.gantt-lane');
  if (!lane || !span) return;
  const end = start + dur;
  syncGanttTimeGuide(lane, 'start', start, span, startTime);
  const endGuide = syncGanttTimeGuide(lane, 'end', end, span, endTime);
  endGuide?.classList.toggle('gantt-time-guide--below', dur / span < 0.12);
}

function paintGanttSegmentAt(segment, start, dur, span, timeline) {
  if (!segment) return;
  segment.style.left = `${(start / span) * 100}%`;
  segment.style.width = `${(dur / span) * 100}%`;
  const name = segment.querySelector('.gantt-segment-label')?.textContent || 'Task';
  segment.title = `${name} · ${ganttRangeLabel(timeline, start, dur)}. Right-click to change color.`;
  fitGanttSegmentLabel(segment);
  const taskIndex = segment.dataset.taskIndex;
  const startTime = formatClockMinutes(timelineClock(timeline, start));
  const endTime = formatClockMinutes(timelineClock(timeline, start + dur));
  const startJoint = ganttChart.querySelector(`.gantt-joint[data-task-index="${taskIndex}"][data-joint="start"]`);
  const endJoint = ganttChart.querySelector(`.gantt-joint[data-task-index="${taskIndex}"][data-joint="end"]`);
  if (startJoint) {
    startJoint.style.left = `${(start / span) * 100}%`;
    startJoint.title = startTime;
    const label = startJoint.querySelector('.gantt-joint-time');
    if (label) label.textContent = startTime;
  }
  if (endJoint) {
    endJoint.style.left = `${((start + dur) / span) * 100}%`;
    endJoint.title = endTime;
    const label = endJoint.querySelector('.gantt-joint-time');
    if (label) label.textContent = endTime;
  }
}

function paintGanttSwapTarget(taskIndex) {
  ganttChart?.querySelectorAll('.gantt-segment--swap-target').forEach((el) => {
    el.classList.remove('gantt-segment--swap-target');
  });
  if (taskIndex == null) return;
  ganttChart?.querySelector(`.gantt-segment[data-task-index="${taskIndex}"]`)?.classList.add('gantt-segment--swap-target');
}

function paintGanttCreateGhost() {
  const lane = ganttDrag?.laneFill || ganttChart?.querySelector('.gantt-lane-fill');
  if (!lane) return;
  let ghost = lane.querySelector('.gantt-create-ghost');
  const next = ganttDrag?.next;
  if (!ganttDrag || ganttDrag.mode !== 'create' || !next) {
    ghost?.remove();
    return;
  }
  if (!ghost) {
    ghost = document.createElement('div');
    ghost.className = 'gantt-create-ghost';
    lane.appendChild(ghost);
  }
  ghost.style.left = `${(next.start / ganttDrag.span) * 100}%`;
  ghost.style.width = `${(next.dur / ganttDrag.span) * 100}%`;
}

function paintFreeGanttDrag() {
  const drag = ganttDrag;
  if (!drag?.free || !ganttChart || drag.mode === 'create') return;
  if (drag.duplicate) {
    paintGanttDuplicateDrag();
    return;
  }
  const timeline = drag.timeline || getGanttTimeline();
  const span = drag.span || timeline.span;
  const placed = new Map((drag.placements || []).map((place) => [place.index, place]));
  (drag.layout || []).forEach((item) => {
    let place = placed.get(item.index);
    if (!place && item.index === drag.taskIndex && drag.next) {
      place = { start: drag.next.start, dur: drag.next.dur };
    }
    if (!place) place = { start: item.offset, dur: item.dur };
    const segment = ganttChart.querySelector(`.gantt-segment[data-task-index="${item.index}"]`);
    paintGanttSegmentAt(segment, place.start, place.dur, span, timeline);
  });
  if (drag.mode === 'move' && drag.next && drag.swapIndex == null) {
    syncGanttTimeGuides(
      drag.next.start,
      drag.next.dur,
      span,
      formatClockMinutes(timelineClock(timeline, drag.next.start)),
      formatClockMinutes(timelineClock(timeline, drag.next.start + drag.next.dur)),
    );
  } else {
    clearGanttTimeGuides();
  }
}

function paintGanttDrag() {
  if (ganttDrag?.free) {
    paintFreeGanttDrag();
    return;
  }
  if (!ganttDrag?.durs || !ganttChart) return;
  const timeline = getGanttTimeline();
  const span = timeline.span;
  const durs = ganttDrag.durs;
  let offset = 0;
  const segments = [...ganttChart.querySelectorAll('.gantt-segment')];
  segments.forEach((segment, index) => {
    const dur = durs[index];
    segment.style.left = `${(offset / span) * 100}%`;
    segment.style.width = `${(dur / span) * 100}%`;
    const name = segment.querySelector('.gantt-segment-label')?.textContent || 'Task';
    segment.title = `${name} · ${ganttRangeLabel(timeline, offset, dur)}`;
    fitGanttSegmentLabel(segment);
    const isLast = index === durs.length - 1;
    const used = durs.reduce((sum, item) => sum + item, 0);
    segment.classList.toggle('gantt-segment--end', isLast && used < span);
    offset += dur;
  });
  ganttChart.querySelectorAll('.gantt-joint').forEach((joint) => {
    let at = 0;
    if (joint.dataset.joint === 'end') {
      at = durs.reduce((sum, dur) => sum + dur, 0);
    } else {
      const left = Number(joint.dataset.left);
      for (let index = 0; index <= left; index += 1) at += durs[index];
    }
    joint.style.left = `${(at / span) * 100}%`;
    const time = formatClockMinutes(timelineClock(timeline, at));
    joint.title = time;
    const label = joint.querySelector('.gantt-joint-time');
    if (label) label.textContent = time;
  });
}

function ganttSwapTargetAt(event, taskIndex) {
  const hit = document.elementFromPoint(event.clientX, event.clientY);
  const segment = hit?.closest('.gantt-segment');
  const joint = segment ? null : hit?.closest('.gantt-joint');
  if (segment?.classList.contains('gantt-segment--naming')) return null;
  const index = segment
    ? Number(segment.dataset.taskIndex)
    : (joint ? Number(joint.dataset.taskIndex) : NaN);
  if (!Number.isFinite(index) || index === taskIndex) return null;
  const row = (segment || joint)?.closest('.gantt-week-row');
  if (ganttDrag?.week && row && ganttDrag.root && row !== ganttDrag.root) return null;
  if (ganttDrag?.week && ganttDrag.date !== ganttDrag.originDate) return null;
  if (segment && !ganttChart?.contains(segment)) return null;
  if (joint && !ganttChart?.contains(joint)) return null;
  return index;
}

const GANTT_SPLIT_EDGE_RATIO = 0.22;

function ganttDragDayLayout(drag) {
  if (!drag) return [];
  if (drag.week && drag.date) {
    const timeline = drag.timeline || timelineForDate(drag.date);
    const entries = weekEntriesOnDate(drag.date).filter((entry) => entry.task !== drag.task);
    return layoutForEntries(entries, timeline);
  }
  return drag.layout || [];
}

function ganttSplitInsertDur(drag) {
  const span = drag?.span || 24 * 60;
  const raw = drag?.originDur || (drag?.task?.limitMs > 0 ? taskDurationMinutes(drag.task) : 30);
  return snappedGanttDuration(raw, span);
}

function resolveGanttSplitInsert(target, insertDur, span, desiredInsertStart) {
  if (!target || target.task?.completed) return null;
  const snap = ganttSnapSize(span);
  const dur = Math.max(1, Math.round(insertDur));
  const remaining = target.dur - dur;
  if (remaining < snap * 2) return null;
  const minStart = target.offset + snap;
  const maxStart = target.offset + target.dur - dur - snap;
  let insertStart;
  if (desiredInsertStart == null) {
    let leftDur = Math.round((remaining / 2) / snap) * snap;
    leftDur = Math.max(snap, Math.min(leftDur, remaining - snap));
    insertStart = target.offset + leftDur;
  } else {
    insertStart = Math.round(desiredInsertStart / snap) * snap;
    insertStart = Math.max(minStart, Math.min(insertStart, maxStart));
  }
  const leftDur = insertStart - target.offset;
  const rightDur = target.offset + target.dur - (insertStart + dur);
  if (leftDur < snap || rightDur < snap) return null;
  return {
    targetIndex: target.index,
    targetTask: target.task,
    targetStart: target.offset,
    targetDur: target.dur,
    left: { start: target.offset, dur: leftDur },
    insert: { start: insertStart, dur },
    right: { start: insertStart + dur, dur: rightDur },
  };
}

function ganttPointerInLayoutMiddle(event, item, drag) {
  const lane = drag?.laneFill;
  if (!lane || !item || !drag?.span) return false;
  const rect = lane.getBoundingClientRect();
  const startX = rect.left + (item.offset / drag.span) * rect.width;
  const endX = rect.left + ((item.offset + item.dur) / drag.span) * rect.width;
  const width = Math.max(1, endX - startX);
  const t = (event.clientX - startX) / width;
  return t >= GANTT_SPLIT_EDGE_RATIO && t <= (1 - GANTT_SPLIT_EDGE_RATIO);
}

function ganttPointerOverLayoutItem(event, item, drag) {
  const lane = drag?.laneFill;
  if (!lane || !item || !drag?.span) return false;
  const rect = lane.getBoundingClientRect();
  if (event.clientY < rect.top || event.clientY > rect.bottom) return false;
  const minute = laneMinuteFromClientX(event.clientX, rect, drag.span);
  return minute >= item.offset && minute < item.offset + item.dur;
}

function ganttSplitDesiredInsertStart(event, drag, insertDur) {
  const lane = drag?.laneFill;
  if (!lane || !drag?.span) return null;
  const rect = lane.getBoundingClientRect();
  const minute = laneMinuteFromClientX(event.clientX, rect, drag.span);
  return minute - (insertDur / 2);
}

function ganttLayoutItemAtPointer(event, drag, skipIndex) {
  const lane = drag?.laneFill;
  if (!lane || !drag?.span) return null;
  const rect = lane.getBoundingClientRect();
  if (event.clientY < rect.top || event.clientY > rect.bottom) return null;
  const minute = laneMinuteFromClientX(event.clientX, rect, drag.span);
  return ganttDragDayLayout(drag).find((item) => (
    item.index !== skipIndex
    && item.task !== drag.task
    && minute >= item.offset
    && minute < item.offset + item.dur
  )) || null;
}

function ganttSplitTargetAt(event, drag) {
  if (!drag || !event) return null;
  const insertDur = ganttSplitInsertDur(drag);
  if (drag.split?.targetTask) {
    const active = ganttDragDayLayout(drag).find((entry) => entry.task === drag.split.targetTask) || null;
    if (active && !active.task?.completed && ganttPointerOverLayoutItem(event, active, drag)) {
      return resolveGanttSplitInsert(
        active,
        insertDur,
        drag.span,
        ganttSplitDesiredInsertStart(event, drag, insertDur),
      );
    }
  }
  const hit = document.elementFromPoint(event.clientX, event.clientY);
  if (hit?.closest('.gantt-joint')) return null;
  const skipIndex = drag.duplicate || drag.mode === 'chip' ? null : drag.taskIndex;
  const item = ganttLayoutItemAtPointer(event, drag, skipIndex);
  if (!item || item.task?.completed) return null;
  if (!ganttPointerInLayoutMiddle(event, item, drag)) return null;
  return resolveGanttSplitInsert(item, insertDur, drag.span);
}

function ganttSplitLane(drag) {
  return drag?.laneFill || ganttChart?.querySelector('.gantt-lane-fill');
}

function ganttSplitTargetSegment(split, drag) {
  if (!split) return null;
  const scope = drag?.root || ganttChart;
  return scope?.querySelector(`.gantt-segment[data-task-index="${split.targetIndex}"]`)
    || ganttChart?.querySelector(`.gantt-segment[data-task-index="${split.targetIndex}"]`);
}

function clearGanttSplitPreview() {
  ganttChart?.querySelectorAll('.gantt-split-half, .gantt-split-slot, .gantt-split-insert').forEach((el) => el.remove());
  ganttChart?.querySelectorAll('.gantt-segment--splitting, .gantt-segment--split-target').forEach((el) => {
    el.classList.remove('gantt-segment--splitting', 'gantt-segment--split-target', 'gantt-segment--split-open');
  });
  ganttChart?.classList.remove('gantt-chart--splitting', 'gantt-chart--split-sliding');
}

function paintGanttSplitPiece(el, start, dur, span) {
  if (!el) return;
  el.style.left = `${(start / span) * 100}%`;
  el.style.width = `${(dur / span) * 100}%`;
}

function ensureGanttSplitOverlay(lane, className) {
  let el = lane.querySelector(`.${className}`);
  if (!el) {
    el = document.createElement('div');
    el.className = className;
    lane.appendChild(el);
  }
  return el;
}

function paintGanttSplitPreview(drag) {
  const split = drag?.split;
  const lane = ganttSplitLane(drag);
  const segment = ganttSplitTargetSegment(split, drag);
  if (!split || !lane || !segment) {
    clearGanttSplitPreview();
    return;
  }
  const span = drag.span;
  const timeline = drag.timeline || getGanttTimeline();
  const reduced = schedulerMotionReduced();
  ganttChart?.classList.add('gantt-chart--splitting');
  ganttChart?.classList.toggle('gantt-chart--split-sliding', !!drag.splitSliding);
  if (segment.dataset.splitCapLeft == null) {
    segment.dataset.splitCapLeft = segment.classList.contains('gantt-segment--cap-left') ? '1' : '0';
    segment.dataset.splitCapRight = segment.classList.contains('gantt-segment--cap-right') ? '1' : '0';
  }
  segment.classList.add('gantt-segment--splitting', 'gantt-segment--split-target', 'gantt-segment--cap-right');
  segment.classList.toggle('gantt-segment--split-open', !reduced);
  paintGanttSplitPiece(segment, split.left.start, split.left.dur, span);
  const name = split.targetTask?.text || 'Task';
  segment.title = `${name} · ${ganttRangeLabel(timeline, split.left.start, split.left.dur)}`;
  fitGanttSegmentLabel(segment);

  const half = ensureGanttSplitOverlay(lane, 'gantt-split-half');
  half.className = `gantt-segment gantt-segment--free gantt-segment--cap-left gantt-segment--cap-right gantt-split-half${segment.classList.contains('gantt-segment--on-dark') ? ' gantt-segment--on-dark' : ''}${segment.classList.contains('gantt-segment--completed') ? ' gantt-segment--completed' : ''}`;
  half.style.cssText = segment.style.cssText;
  paintGanttSplitPiece(half, split.right.start, split.right.dur, span);
  half.innerHTML = segment.innerHTML;
  half.style.pointerEvents = 'none';

  const slot = ensureGanttSplitOverlay(lane, 'gantt-split-slot');
  paintGanttSplitPiece(slot, split.insert.start, split.insert.dur, span);

  const insert = ensureGanttSplitOverlay(lane, 'gantt-split-insert');
  const color = taskScheduleColor(drag.task, drag.date);
  insert.classList.toggle('gantt-split-insert--on-dark', ganttFillNeedsLightText(color));
  insert.style.setProperty('--gantt-fill', color);
  insert.style.background = color;
  insert.textContent = drag.task?.text || 'Task';
  paintGanttSplitPiece(insert, split.insert.start, split.insert.dur, span);
  syncGanttTimeGuides(
    split.insert.start,
    split.insert.dur,
    span,
    formatClockMinutes(timelineClock(timeline, split.insert.start)),
    formatClockMinutes(timelineClock(timeline, split.insert.start + split.insert.dur)),
  );

  if (drag.mode === 'move' && !drag.duplicate && drag.date === drag.originDate) {
    const dragged = ganttChart?.querySelector(`.gantt-segment[data-task-index="${drag.taskIndex}"]`);
    if (dragged) dragged.style.opacity = '0.35';
  }
}

function restoreGanttSplitDraggedOpacity(drag) {
  if (drag?.taskIndex == null) return;
  const dragged = ganttChart?.querySelector(`.gantt-segment[data-task-index="${drag.taskIndex}"]`);
  if (dragged && !dragged.classList.contains('gantt-segment--lifting')) dragged.style.opacity = '';
}

function restoreGanttSplitTargetPaint(drag) {
  const split = drag?.split;
  const segment = ganttSplitTargetSegment(split, drag);
  if (!split || !segment) return;
  const timeline = drag.timeline || getGanttTimeline();
  paintGanttSegmentAt(segment, split.targetStart, split.targetDur, drag.span, timeline);
  segment.classList.toggle('gantt-segment--cap-left', segment.dataset.splitCapLeft === '1');
  segment.classList.toggle('gantt-segment--cap-right', segment.dataset.splitCapRight === '1');
  delete segment.dataset.splitCapLeft;
  delete segment.dataset.splitCapRight;
}

function applyGanttSplitHover(event, drag) {
  const split = ganttSplitTargetAt(event, drag);
  if (!split) {
    if (drag.split) {
      restoreGanttSplitTargetPaint(drag);
      clearGanttSplitPreview();
      restoreGanttSplitDraggedOpacity(drag);
      if (drag.week && drag.date && drag.originDate && drag.date !== drag.originDate) {
        ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => {
          ghost.style.visibility = '';
        });
      }
    }
    drag.split = null;
    drag.splitSliding = false;
    return false;
  }
  const sliding = !!drag.split;
  drag.split = split;
  drag.splitSliding = sliding;
  drag.swapIndex = null;
  drag.placements = null;
  paintGanttSwapTarget(null);
  if (drag.mode !== 'chip' && !drag.duplicate && drag.date === drag.originDate) {
    drag.next = { start: drag.originStart, dur: drag.originDur };
  } else {
    drag.next = { start: split.insert.start, dur: split.insert.dur };
  }
  return true;
}

async function copyGanttTaskAttachments(task) {
  if (!task?.attachments?.length) return;
  try {
    const result = await window.slashIt.copyTaskAttachments(task.attachments);
    if (result?.attachments?.length) task.attachments = result.attachments;
    else delete task.attachments;
  } catch (err) {
    console.error('Split attachment copy failed:', err);
    delete task.attachments;
  }
}

function placeGanttTaskAt(task, timeline, date, start, dur) {
  task.scheduledDate = date;
  task.windowStartMinutes = timelineClock(timeline, start);
  task.limitMs = Math.max(1, dur) * 60000;
}

async function commitGanttSplitInsert(drag) {
  const split = drag?.split;
  if (!split?.targetTask || !drag.date) return false;
  const timeline = drag.timeline || (drag.week ? timelineForDate(drag.date) : getGanttTimeline());
  const targetEntry = getGanttEntries().find((entry) => entry.task === split.targetTask);
  if (!targetEntry) return false;
  const rightCopy = cloneScheduledTaskDuplicate(split.targetTask, targetEntry);
  placeGanttTaskAt(rightCopy, timeline, drag.date, split.right.start, split.right.dur);
  await copyGanttTaskAttachments(rightCopy);

  let inserted = drag.task;
  if (drag.duplicate) {
    const sourceEntry = ganttEntryByIndex(drag.taskIndex)
      || getGanttEntries().find((item) => item.task === drag.task);
    if (!sourceEntry) return false;
    inserted = cloneScheduledTaskDuplicate(drag.task, sourceEntry);
    await copyGanttTaskAttachments(inserted);
    const storedInsert = insertDuplicatedGanttTask(drag.task, inserted, sourceEntry);
    if (!storedInsert) return false;
    inserted = storedInsert;
    noteSchedulerDuplicate(inserted);
  }

  if (!drag.duplicate) noteSchedulerPlacement(inserted);
  noteSchedulerPlacement(split.targetTask);
  placeGanttTaskAt(split.targetTask, timeline, drag.date, split.left.start, split.left.dur);
  placeGanttTaskAt(inserted, timeline, drag.date, split.insert.start, split.insert.dur);
  const storedRight = insertDuplicatedGanttTask(split.targetTask, rightCopy, targetEntry);
  if (!storedRight) return false;
  noteSchedulerCreate(storedRight);
  return true;
}

function animateGanttSplit(drag, done) {
  if (schedulerMotionReduced()) {
    done();
    return;
  }
  paintGanttSplitPreview(drag);
  const insert = ganttSplitLane(drag)?.querySelector('.gantt-split-insert');
  insert?.classList.add('gantt-split-insert--drop');
  ganttChart?.classList.add('gantt-chart--split-dropping');
  window.setTimeout(() => {
    ganttChart?.classList.remove('gantt-chart--split-dropping');
    done();
  }, 280);
}

function aheadShrinkKeep(dur, span) {
  return Math.min(ganttSnapSize(span), Math.max(1, dur));
}

function aheadTaskWall(next, span) {
  return next.offset + next.dur - aheadShrinkKeep(next.dur, span);
}

function resolveGanttResizeEnd(layout, taskIndex, desiredDur, span) {
  const minDur = ganttSnapSize(span);
  const ordered = layout.slice().sort((a, b) => a.offset - b.offset || a.index - b.index);
  const selfPos = ordered.findIndex((item) => item.index === taskIndex);
  if (selfPos < 0) return null;
  const self = ordered[selfPos];
  const dur = Math.max(minDur, Math.round(desiredDur));
  let end = Math.min(span, self.offset + dur);
  const next = ordered[selfPos + 1];
  if (!next) {
    end = Math.max(self.offset + Math.min(minDur, Math.max(1, span - self.offset)), end);
    return [{ index: self.index, start: self.offset, dur: Math.max(1, end - self.offset) }];
  }
  if (end <= next.offset) {
    const room = Math.max(1, next.offset - self.offset);
    const minEnd = self.offset + Math.min(minDur, room);
    end = Math.max(minEnd, Math.min(end, next.offset));
    return [{ index: self.index, start: self.offset, dur: Math.max(1, end - self.offset) }];
  }
  const wall = Math.min(span, aheadTaskWall(next, span));
  end = Math.min(end, wall);
  const intrude = Math.max(0, end - next.offset);
  const placements = [
    { index: self.index, start: self.offset, dur: Math.max(1, end - self.offset) },
  ];
  if (intrude > 0) {
    placements.push({
      index: next.index,
      start: next.offset + intrude,
      dur: Math.max(aheadShrinkKeep(next.dur, span), next.dur - intrude),
    });
  }
  return placements;
}

function resolveGanttResizeStart(layout, taskIndex, desiredStart, span) {
  const minDur = ganttSnapSize(span);
  const ordered = layout.slice().sort((a, b) => a.offset - b.offset || a.index - b.index);
  const selfPos = ordered.findIndex((item) => item.index === taskIndex);
  if (selfPos < 0) return null;
  const self = ordered[selfPos];
  const end = self.offset + self.dur;
  let start = Math.max(0, Math.min(span - 1, Math.round(desiredStart)));
  const prev = ordered[selfPos - 1];
  if (!prev) {
    const latest = Math.max(0, end - Math.min(minDur, Math.max(1, end)));
    start = Math.max(0, Math.min(start, latest));
    return [{ index: self.index, start, dur: Math.max(1, end - start) }];
  }
  const prevEnd = prev.offset + prev.dur;
  if (start >= prevEnd) {
    const room = Math.max(1, end - prevEnd);
    const latest = end - Math.min(minDur, room);
    start = Math.max(prevEnd, Math.min(start, latest));
    return [{ index: self.index, start, dur: Math.max(1, end - start) }];
  }
  const keep = aheadShrinkKeep(prev.dur, span);
  const wall = prev.offset + keep;
  start = Math.max(wall, start);
  const room = Math.max(1, end - wall);
  start = Math.min(start, end - Math.min(minDur, room));
  const intrude = Math.max(0, prevEnd - start);
  const placements = [
    { index: self.index, start, dur: Math.max(1, end - start) },
  ];
  if (intrude > 0) {
    placements.push({
      index: prev.index,
      start: prev.offset,
      dur: Math.max(keep, prev.dur - intrude),
    });
  }
  return placements;
}

function resolveGanttMoveIntoNext(layout, taskIndex, desiredStart, span) {
  const ordered = layout.slice().sort((a, b) => a.offset - b.offset || a.index - b.index);
  const selfPos = ordered.findIndex((item) => item.index === taskIndex);
  if (selfPos < 0) return null;
  const self = ordered[selfPos];
  const next = ordered[selfPos + 1];
  if (!next) return null;
  const dur = Math.max(1, self.dur);
  const snap = ganttSnapSize(span);
  let desired = Math.round(desiredStart / snap) * snap;
  desired = Math.max(0, Math.min(desired, Math.max(0, span - dur)));
  if (desired <= self.offset) return null;
  const nextEnd = next.offset + next.dur;
  if (desired >= nextEnd || desired + dur <= next.offset) return null;
  const wall = Math.min(span, aheadTaskWall(next, span));
  let start = desired;
  if (start + dur > wall) start = wall - dur;
  if (start <= self.offset) return null;
  const prev = ordered[selfPos - 1];
  if (prev && start < prev.offset + prev.dur) return null;
  const end = start + dur;
  const intrude = Math.max(0, end - next.offset);
  const placements = [{ index: self.index, start, dur }];
  if (intrude > 0) {
    placements.push({
      index: next.index,
      start: next.offset + intrude,
      dur: Math.max(aheadShrinkKeep(next.dur, span), next.dur - intrude),
    });
  }
  return { start, dur, placements };
}

function onFreeGanttPointerMove(e) {
  const drag = ganttDrag;
  if (!drag.moved && (Math.abs(e.clientX - drag.startX) > 4 || Math.abs(e.clientY - (drag.startY ?? e.clientY)) > 4)) {
    drag.moved = true;
  }
  if (drag.week && drag.mode === 'move') {
    const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('.gantt-week-row');
    const date = row?.dataset.date;
    if (date && date !== drag.originDate) adoptWeekDragRow(drag, row);
    else if (date === drag.originDate && drag.date !== drag.originDate) restoreGanttDragRow(drag);
    if (drag.date !== drag.originDate) {
      drag.swapIndex = null;
      paintGanttSwapTarget(null);
      drag.placements = null;
      const lane = drag.laneFill;
      if (lane && drag.span) {
        const rect = lane.getBoundingClientRect();
        const snap = ganttSnapSize(drag.span);
        const desired = Math.round(laneMinuteFromClientX(e.clientX, rect, drag.span) / snap) * snap;
        const dur = snappedGanttDuration(drag.originDur, drag.span);
        if (drag.duplicate) {
          drag.next = nearestGapPlacement(desired, dur, drag.intervals || [], drag.span);
        } else {
          drag.next = nearestGapPlacement(desired, dur, drag.intervals || [], drag.span)
            || { start: Math.max(0, Math.min(desired, Math.max(0, drag.span - snap))), dur: Math.min(dur, drag.span) };
        }
      }
      if (applyGanttSplitHover(e, drag)) {
        if (drag.duplicate) paintGanttDuplicateDrag();
        else paintWeekMoveGhost();
        ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => {
          ghost.style.visibility = 'hidden';
        });
        paintGanttSplitPreview(drag);
        return;
      }
      if (drag.duplicate) paintGanttDuplicateDrag();
      else paintWeekMoveGhost();
      return;
    }
  }
  const dxMin = ((e.clientX - drag.startX) / drag.trackWidth) * drag.span;
  const snap = ganttSnapSize(drag.span);
  if (drag.mode === 'move') {
    if (applyGanttSplitHover(e, drag)) {
      if (drag.duplicate) {
        paintGanttDuplicateDrag();
        ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => {
          ghost.style.visibility = 'hidden';
        });
      } else {
        paintFreeGanttDrag();
      }
      paintGanttSplitPreview(drag);
      return;
    }
    if (drag.duplicate) {
      placeGanttDuplicateNext(drag, drag.originStart + dxMin);
    } else {
      const swapIndex = ganttSwapTargetAt(e, drag.taskIndex);
      drag.swapIndex = swapIndex;
      paintGanttSwapTarget(swapIndex);
      drag.placements = null;
      if (swapIndex != null) {
        drag.next = { start: drag.originStart, dur: drag.originDur };
      } else {
        const pushed = resolveGanttMoveIntoNext(
          drag.layout,
          drag.taskIndex,
          drag.originStart + dxMin,
          drag.span,
        );
        if (pushed) {
          drag.placements = pushed.placements;
          drag.next = { start: pushed.start, dur: pushed.dur };
        } else {
          const start = placeFreeDayStart(drag.originStart + dxMin, drag.originDur, drag.intervals, drag.span);
          drag.next = start == null
            ? { start: drag.originStart, dur: drag.originDur }
            : { start, dur: drag.originDur };
        }
      }
    }
  } else if (drag.mode === 'resize-end') {
    drag.split = null;
    drag.splitSliding = false;
    clearGanttSplitPreview();
    drag.swapIndex = null;
    paintGanttSwapTarget(null);
    let dur = Math.round((drag.originDur + dxMin) / snap) * snap;
    dur = Math.max(snap, dur);
    drag.placements = resolveGanttResizeEnd(drag.layout, drag.taskIndex, dur, drag.span);
    const self = drag.placements?.find((item) => item.index === drag.taskIndex);
    drag.next = self
      ? { start: self.start, dur: self.dur }
      : { start: drag.originStart, dur: drag.originDur };
  } else {
    drag.split = null;
    drag.splitSliding = false;
    clearGanttSplitPreview();
    drag.swapIndex = null;
    paintGanttSwapTarget(null);
    let start = Math.round((drag.originStart + dxMin) / snap) * snap;
    start = Math.max(0, start);
    drag.placements = resolveGanttResizeStart(drag.layout, drag.taskIndex, start, drag.span);
    const self = drag.placements?.find((item) => item.index === drag.taskIndex);
    drag.next = self
      ? { start: self.start, dur: self.dur }
      : { start: drag.originStart, dur: drag.originDur };
  }
  paintFreeGanttDrag();
}

function onGanttPointerMove(e) {
  if (!ganttDrag || e.pointerId !== ganttDrag.pointerId) return;
  if (ganttDrag.mode === 'chip') {
    onGanttChipPointerMove(e);
    return;
  }
  if (ganttDrag.mode === 'create') {
    onGanttCreatePointerMove(e);
    return;
  }
  if (ganttDrag.mode === 'side-create') {
    onSideEventCreatePointerMove(e);
    return;
  }
  if (typeof ganttDrag.mode === 'string' && ganttDrag.mode.startsWith('side-')) {
    onSideEventPointerMove(e);
    return;
  }
  if (ganttDrag.free) {
    onFreeGanttPointerMove(e);
    return;
  }
  const dxMin = ((e.clientX - ganttDrag.startX) / ganttDrag.trackWidth) * ganttDrag.span;
  const snap = ganttSnapSize(ganttDrag.span);
  const durs = ganttDrag.originDurs.slice();
  const floor = ganttPairFloor(ganttMinDuration(ganttDrag.span, durs.length), ganttDrag.pair);
  if (ganttDrag.mode === 'end') {
    const last = durs.length - 1;
    const room = Math.max(1, ganttDrag.span - ganttDrag.originOffset);
    const minDur = Math.min(floor, room);
    let dur = Math.round((ganttDrag.originDurs[last] + dxMin) / snap) * snap;
    dur = Math.max(minDur, Math.min(dur, room));
    durs[last] = dur;
  } else {
    let left = Math.round((ganttDrag.originLeft + dxMin) / snap) * snap;
    left = Math.max(floor, Math.min(left, ganttDrag.pair - floor));
    durs[ganttDrag.left] = left;
    durs[ganttDrag.left + 1] = ganttDrag.pair - left;
  }
  ganttDrag.durs = durs;
  paintGanttDrag();
}

function endGanttDrag() {
  document.removeEventListener('pointermove', onGanttPointerMove);
  document.removeEventListener('pointerup', onGanttPointerUp);
  clearGanttTimeGuides();
  ganttChart?.querySelectorAll('.gantt-create-ghost, .gantt-move-ghost, .gantt-side-create-ghost').forEach((ghost) => ghost.remove());
  ganttChart?.querySelectorAll('.gantt-segment--swap-target, .gantt-segment--lifting').forEach((el) => {
    el.classList.remove('gantt-segment--swap-target', 'gantt-segment--lifting');
  });
  restoreGanttSplitTargetPaint(ganttDrag);
  restoreGanttSplitDraggedOpacity(ganttDrag);
  clearGanttSplitPreview();
  ganttChart?.classList.remove('gantt-chart--duplicating');
  ganttDrag = null;
}

function commitFreeGanttDrag(drag) {
  const entry = drag.task ? { task: drag.task } : ganttEntryByIndex(drag.taskIndex);
  if (!entry || !drag.next) return false;
  const timeline = drag.timeline || getGanttTimeline();
  const date = drag.date || todayDateKey();
  const limitMs = drag.next.dur * 60000;
  const start = timelineClock(timeline, drag.next.start);
  if (entry.task.limitMs === limitMs && entry.task.windowStartMinutes === start && entry.task.scheduledDate === date) {
    return false;
  }
  noteSchedulerPlacement(entry.task);
  entry.task.limitMs = limitMs;
  entry.task.windowStartMinutes = start;
  entry.task.scheduledDate = date;
  return true;
}

function ganttPlacementsChanged(drag) {
  if (!drag.placements || !drag.layout) return false;
  return drag.placements.some((place) => {
    const origin = drag.layout.find((item) => item.index === place.index);
    return !origin || origin.offset !== place.start || origin.dur !== place.dur;
  });
}

function commitGanttPlacements(placements, drag) {
  const timeline = drag?.timeline || getGanttTimeline();
  const date = drag?.date || todayDateKey();
  let changed = false;
  placements.forEach((place) => {
    const remembered = drag?.layout?.find((item) => item.index === place.index && item.task);
    const entry = remembered ? { task: remembered.task } : ganttEntryByIndex(place.index);
    if (!entry) return;
    const limitMs = place.dur * 60000;
    const start = timelineClock(timeline, place.start);
    if (entry.task.limitMs === limitMs && entry.task.windowStartMinutes === start && entry.task.scheduledDate === date) {
      return;
    }
    noteSchedulerPlacement(entry.task);
    entry.task.limitMs = limitMs;
    entry.task.windowStartMinutes = start;
    entry.task.scheduledDate = date;
    changed = true;
  });
  return changed;
}

function resolveGanttSwapPlacements(layout, taskIndex, otherIndex, span) {
  const minDur = ganttSnapSize(span);
  const items = layout.map((item) => ({
    index: item.index,
    offset: item.offset,
    dur: item.dur,
    desired: item.offset,
  }));
  const a = items.find((item) => item.index === taskIndex);
  const b = items.find((item) => item.index === otherIndex);
  if (!a || !b || a === b) return null;
  const earlier = a.offset <= b.offset ? a : b;
  const later = earlier === a ? b : a;
  const pairStart = earlier.offset;
  const protectedSet = new Set([taskIndex, otherIndex]);
  const packFromDesired = () => {
    later.desired = pairStart;
    earlier.desired = pairStart + later.dur;
    items.forEach((item) => {
      item.offset = item.desired;
    });
    items.sort((left, right) => left.offset - right.offset || left.index - right.index);
    for (let i = 1; i < items.length; i += 1) {
      const prevEnd = items[i - 1].offset + items[i - 1].dur;
      if (items[i].offset < prevEnd) items[i].offset = prevEnd;
    }
  };
  const tail = () => {
    const last = items[items.length - 1];
    return last.offset + last.dur;
  };
  const packedToTail = (index) => {
    for (let cursor = index; cursor < items.length - 1; cursor += 1) {
      if (items[cursor + 1].offset > items[cursor].offset + items[cursor].dur) return false;
    }
    return true;
  };
  packFromDesired();
  let guard = 0;
  while (tail() > span && guard < items.length * 8) {
    guard += 1;
    const overflow = tail() - span;
    const last = items[items.length - 1];
    let target = null;
    if (last.offset > last.desired) {
      for (let i = items.length - 1; i >= 0; i -= 1) {
        if (items[i].dur <= minDur || !packedToTail(i)) continue;
        if (!protectedSet.has(items[i].index)) {
          target = items[i];
          break;
        }
        if (!target) target = items[i];
      }
    } else if (last.dur > minDur) {
      target = last;
    }
    if (!target) break;
    const give = Math.min(overflow, target.dur - minDur);
    if (give <= 0) break;
    target.dur -= give;
    packFromDesired();
  }
  return items.map((item) => ({ index: item.index, start: item.offset, dur: item.dur }));
}

function animateGanttSwap(drag, placements, done) {
  const timeline = drag.timeline || getGanttTimeline();
  const span = drag.span;
  ganttChart?.classList.add('gantt-chart--swapping');
  const moved = new Set();
  placements.forEach((place) => {
    const origin = drag.layout.find((item) => item.index === place.index);
    if (!origin || origin.offset !== place.start || origin.dur !== place.dur) moved.add(place.index);
  });
  placements.forEach((place) => {
    const segment = ganttChart?.querySelector(`.gantt-segment[data-task-index="${place.index}"]`);
    if (!segment) return;
    segment.classList.add('gantt-segment--swapping');
    if (place.index === drag.taskIndex || place.index === drag.swapIndex) {
      segment.classList.add('gantt-segment--swap-target');
    }
  });
  window.requestAnimationFrame(() => {
    placements.forEach((place) => {
      const segment = ganttChart?.querySelector(`.gantt-segment[data-task-index="${place.index}"]`);
      paintGanttSegmentAt(segment, place.start, place.dur, span, timeline);
    });
    window.setTimeout(() => {
      ganttChart?.classList.remove('gantt-chart--swapping');
      done();
    }, moved.size ? 260 : 0);
  });
}

function onGanttPointerUp(e) {
  if (!ganttDrag || e.pointerId !== ganttDrag.pointerId) return;
  const drag = ganttDrag;
  endGanttDrag();
  ganttSuppressBackdropClick = true;
  setTimeout(() => {
    ganttSuppressBackdropClick = false;
  }, 0);
  if (drag.mode === 'side-create') {
    const snap = ganttSnapSize(drag.span);
    const moved = Math.abs(e.clientX - drag.startX) > 4;
    let slot = moved && drag.next && drag.next.dur >= snap ? drag.next : null;
    if (!slot) {
      let start = drag.originStart;
      const dur = Math.min(60, drag.span);
      if (start + dur > drag.span) start = Math.max(0, drag.span - dur);
      slot = { start, dur };
    }
    beginSideEventDraft({
      date: drag.date,
      start: slot.start,
      dur: slot.dur,
      lane: drag.lane,
      timeline: drag.timeline,
    });
    return;
  }
  if (drag.mode === 'create') {
    const snap = ganttSnapSize(drag.span);
    const moved = Math.abs(e.clientX - drag.startX) > 4;
    const slot = moved && drag.next && drag.next.dur >= snap
      ? drag.next
      : ganttCreateClickSlot(drag);
    if (slot && slot.dur >= snap) {
      openGanttCreateDraft({
        start: slot.start,
        dur: slot.dur,
        date: drag.date || null,
        timeline: drag.timeline || null,
      });
    } else renderGanttChart();
    return;
  }
  if (drag.mode === 'chip') {
    if (!drag.moved) {
      if (drag.row) drag.row.draggable = true;
      return;
    }
    if (drag.split) {
      void commitGanttSplitDrop(drag);
      return;
    }
    if (drag.templateSource) {
      void commitTemplateChipDrop(drag);
      return;
    }
    finishGanttEdit(commitChipDrop(drag), { schedulerDrop: true });
    return;
  }
  if (typeof drag.mode === 'string' && drag.mode.startsWith('side-')) {
    finishGanttEdit(commitSideEventDrag(drag));
    return;
  }
  if (ganttSegmentClickReleased(drag, e)) {
    finishGanttEdit(false);
    playClickSound();
    scheduleGanttSegmentDetail(drag.taskIndex);
    return;
  }
  if (drag.split) {
    if (drag.duplicate && !drag.moved) {
      drag.moved = Math.abs(e.clientX - drag.startX) > 4
        || Math.abs(e.clientY - (drag.startY ?? e.clientY)) > 4;
    }
    void commitGanttSplitDrop(drag);
    return;
  }
  if (drag.duplicate) {
    if (!drag.moved) {
      drag.moved = Math.abs(e.clientX - drag.startX) > 4
        || Math.abs(e.clientY - (drag.startY ?? e.clientY)) > 4;
    }
    void commitGanttDuplicateDrag(drag);
    return;
  }
  if (drag.week && drag.mode === 'move' && drag.date && drag.date !== drag.originDate) {
    finishGanttEdit(commitWeekMove(drag), { schedulerDrop: true });
    return;
  }
  if (drag.swapIndex != null) {
    const placements = resolveGanttSwapPlacements(drag.layout, drag.taskIndex, drag.swapIndex, drag.span);
    const changed = !!(placements && ganttPlacementsChanged({ placements, layout: drag.layout }));
    if (!changed) {
      finishGanttEdit(false);
      return;
    }
    ganttSwapAnimating = true;
    animateGanttSwap(drag, placements, () => {
      ganttSwapAnimating = false;
      finishGanttEdit(commitGanttPlacements(placements, drag));
    });
    return;
  }
  let changed = false;
  if (drag.placements) changed = ganttPlacementsChanged(drag) && commitGanttPlacements(drag.placements, drag);
  else if (drag.free) {
    changed = !!(drag.next
      && (drag.next.start !== drag.originStart || drag.next.dur !== drag.originDur)
      && commitFreeGanttDrag(drag));
  } else {
    changed = !!(drag.durs
      && drag.durs.some((dur, index) => dur !== drag.originDurs[index])
      && commitGanttDurations(drag.durs));
  }
  finishGanttEdit(changed);
}

function ganttContextFromTarget(target) {
  const row = target?.closest?.('.gantt-week-row');
  if (isGanttWeekView() && row?.dataset.date) {
    const date = row.dataset.date;
    const timeline = timelineForDate(date);
    return {
      week: true,
      date,
      timeline,
      layout: layoutForEntries(weekEntriesOnDate(date), timeline),
      lane: row.querySelector('.gantt-lane-fill'),
      root: row,
    };
  }
  const timeline = getGanttTimeline();
  return {
    week: false,
    date: todayDateKey(),
    timeline,
    layout: getFreeDayLayout(timeline),
    lane: ganttChart?.querySelector('.gantt-lane-fill'),
    root: ganttChart,
  };
}

function onFreeGanttPointerDown(e) {
  const joint = e.target.closest('.gantt-joint');
  const segment = joint ? null : e.target.closest('.gantt-segment');
  const target = joint || segment;
  if (!target || !ganttChart) return;
  const taskIndex = Number(target.dataset.taskIndex);
  const ctx = ganttContextFromTarget(target);
  const layout = ctx.layout;
  const item = layout.find((entry) => entry.index === taskIndex);
  if (!item || !ctx.lane) return;
  e.preventDefault();
  const rect = ctx.lane.getBoundingClientRect();
  const timeline = ctx.timeline;
  if (joint) joint.classList.add('gantt-joint--active');
  const duplicate = !joint && ganttOptionHeld(e);
  const occupiedIntervals = freeDayIntervals(layout, duplicate ? null : taskIndex);
  if (duplicate) ganttChart.classList.add('gantt-chart--duplicating');
  ganttDrag = {
    free: true,
    duplicate,
    moved: false,
    mode: joint ? (joint.dataset.joint === 'start' ? 'resize-start' : 'resize-end') : 'move',
    taskIndex,
    task: item.task,
    originStart: item.offset,
    originDur: item.dur,
    originClock: item.task.windowStartMinutes,
    intervals: occupiedIntervals,
    layout: layout.map((entry) => ({
      index: entry.index,
      offset: entry.offset,
      dur: entry.dur,
      task: entry.task,
    })),
    span: timeline.span,
    timeline,
    date: ctx.date,
    originDate: ctx.date,
    originTimeline: timeline,
    originSpan: timeline.span,
    originIntervals: occupiedIntervals,
    originLane: ctx.lane,
    originRoot: ctx.root,
    originTrackWidth: Math.max(1, rect.width),
    week: ctx.week,
    laneFill: ctx.lane,
    root: ctx.root,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    trackWidth: Math.max(1, rect.width),
    next: { start: item.offset, dur: item.dur },
    placements: null,
    swapIndex: null,
    split: null,
    splitSliding: false,
  };
  if (!joint && !duplicate) paintFreeGanttDrag();
  document.addEventListener('pointermove', onGanttPointerMove);
  document.addEventListener('pointerup', onGanttPointerUp);
}

function laneMinuteFromClientX(clientX, rect, span) {
  const raw = ((clientX - rect.left) / Math.max(1, rect.width)) * span;
  return Math.max(0, Math.min(span, raw));
}

function ganttCreateClickSlot(drag) {
  const snap = ganttSnapSize(drag.span);
  const room = drag.gapEnd - drag.gapStart;
  let dur = Math.floor(Math.min(60, room) / snap) * snap;
  if (dur < snap) return null;
  let start = drag.originStart;
  if (start + dur > drag.gapEnd) start = drag.gapEnd - dur;
  start = Math.max(drag.gapStart, Math.min(start, drag.gapEnd - dur));
  return { start, dur };
}

function onGanttCreatePointerDown(e) {
  const ctx = ganttContextFromTarget(e.target);
  const lane = ctx.lane;
  if (!lane) return;
  const rect = lane.getBoundingClientRect();
  const timeline = ctx.timeline;
  const span = timeline.span;
  const snap = ganttSnapSize(span);
  const raw = laneMinuteFromClientX(e.clientX, rect, span);
  const layout = ctx.layout;
  const gap = freeDayGaps(layout.map((item) => [item.offset, item.offset + item.dur]), span)
    .find(([start, end]) => raw >= start && raw < end);
  if (!gap || gap[1] - gap[0] < snap) return;
  e.preventDefault();
  let origin = Math.round(raw / snap) * snap;
  origin = Math.max(gap[0], Math.min(origin, Math.max(gap[0], gap[1] - snap)));
  ganttDrag = {
    free: true,
    mode: 'create',
    originStart: origin,
    gapStart: gap[0],
    gapEnd: gap[1],
    span,
    timeline,
    date: ctx.week ? ctx.date : null,
    week: ctx.week,
    laneFill: lane,
    root: ctx.root,
    pointerId: e.pointerId,
    startX: e.clientX,
    trackWidth: Math.max(1, rect.width),
    next: null,
  };
  document.addEventListener('pointermove', onGanttPointerMove);
  document.addEventListener('pointerup', onGanttPointerUp);
}

function sideEventLaneAt(clientY, track) {
  const rect = track.getBoundingClientRect();
  return clientY < rect.top + rect.height / 2 ? 'above' : 'below';
}

function onSideEventCreatePointerDown(e) {
  const row = weekRowAtClientY(e.clientY);
  const track = row?.querySelector('.gantt-week-track');
  const lane = row?.querySelector('.gantt-lane-fill');
  if (!row?.dataset.date || !track || !lane) return;
  const rect = lane.getBoundingClientRect();
  const timeline = timelineForDate(row.dataset.date);
  const span = timeline.span;
  const snap = ganttSnapSize(span);
  let origin = Math.round(laneMinuteFromClientX(e.clientX, rect, span) / snap) * snap;
  origin = Math.max(0, Math.min(origin, Math.max(0, span - snap)));
  e.preventDefault();
  hideSideEventHint();
  ganttDrag = {
    free: true,
    mode: 'side-create',
    originStart: origin,
    span,
    timeline,
    date: row.dataset.date,
    lane: sideEventLaneAt(e.clientY, track),
    week: true,
    laneFill: lane,
    pointerId: e.pointerId,
    startX: e.clientX,
    trackWidth: Math.max(1, rect.width),
    next: null,
  };
  document.addEventListener('pointermove', onGanttPointerMove);
  document.addEventListener('pointerup', onGanttPointerUp);
}

function onSideEventCreatePointerMove(e) {
  const drag = ganttDrag;
  if (!drag?.laneFill) return;
  const rect = drag.laneFill.getBoundingClientRect();
  const snap = ganttSnapSize(drag.span);
  let pointer = Math.round(laneMinuteFromClientX(e.clientX, rect, drag.span) / snap) * snap;
  pointer = Math.max(0, Math.min(drag.span, pointer));
  let start = Math.min(drag.originStart, pointer);
  let end = Math.max(drag.originStart, pointer);
  let dur = Math.floor((end - start) / snap) * snap;
  if (start + dur > drag.span) dur = Math.floor((drag.span - start) / snap) * snap;
  drag.next = dur >= snap ? { start, dur } : null;
  paintSideEventCreateGhost();
}

function paintSideEventCreateGhost() {
  const drag = ganttDrag;
  ganttChart?.querySelectorAll('.gantt-side-create-ghost').forEach((ghost) => {
    if (ghost.parentElement?.dataset.sideLane !== drag?.lane) ghost.remove();
  });
  if (!drag || drag.mode !== 'side-create' || !drag.next) {
    ganttChart?.querySelectorAll('.gantt-side-create-ghost').forEach((ghost) => ghost.remove());
    return;
  }
  const stack = ganttChart?.querySelector(`.gantt-week-row[data-date="${drag.date}"] .gantt-week-stack`);
  if (!stack) return;
  let lane = stack.querySelector(`.gantt-side-lane[data-side-lane="${drag.lane}"]`);
  if (!lane) {
    lane = document.createElement('div');
    lane.className = 'gantt-side-lane';
    lane.dataset.sideLane = drag.lane;
    if (drag.lane === 'above') stack.prepend(lane);
    else stack.append(lane);
  }
  let ghost = lane.querySelector('.gantt-side-create-ghost');
  if (!ghost) {
    ghost = document.createElement('div');
    ghost.className = 'gantt-side-event gantt-side-create-ghost';
    ghost.style.setProperty('--side-fill', ganttColorValue('gray'));
    lane.appendChild(ghost);
  }
  ghost.style.left = `${(drag.next.start / drag.span) * 100}%`;
  ghost.style.width = `${(drag.next.dur / drag.span) * 100}%`;
}

function onGanttCreatePointerMove(e) {
  const drag = ganttDrag;
  const lane = drag?.laneFill || ganttChart?.querySelector('.gantt-lane-fill');
  if (!drag || !lane) return;
  const rect = lane.getBoundingClientRect();
  const snap = ganttSnapSize(drag.span);
  let pointer = Math.round(laneMinuteFromClientX(e.clientX, rect, drag.span) / snap) * snap;
  pointer = Math.max(drag.gapStart, Math.min(drag.gapEnd, pointer));
  const forward = pointer >= drag.originStart;
  let start = Math.min(drag.originStart, pointer);
  let end = Math.max(drag.originStart, pointer);
  let dur = Math.floor((end - start) / snap) * snap;
  if (forward) end = start + dur;
  else start = end - dur;
  if (start < drag.gapStart) {
    start = drag.gapStart;
    dur = Math.floor((end - start) / snap) * snap;
  }
  if (start + dur > drag.gapEnd) dur = Math.floor((drag.gapEnd - start) / snap) * snap;
  drag.next = dur >= snap ? { start, dur } : null;
  paintGanttCreateGhost();
}

function ganttSegmentPaint(task) {
  const color = taskScheduleColor(task);
  if (task?.completed) {
    return {
      className: ' gantt-segment--completed',
      style: `--gantt-fill:${color};`,
    };
  }
  const lightText = ganttFillNeedsLightText(color) ? ' gantt-segment--on-dark' : '';
  return { className: lightText, style: `--gantt-fill:${color};background:${color};` };
}

function taskBillableIconHtml(task, sessionId, className) {
  if (!taskBillableIconIsActive(task, sessionId)) return '';
  return `<span class="${className}" aria-hidden="true">$</span>`;
}

function ganttSegmentNameHtml(task, index, sessionId) {
  if (ganttRenameTaskIndex === index) {
    return `<input class="gantt-create-input" type="text" maxlength="120" aria-label="Task name" value="${escapeHtml(task.text || '')}" />`;
  }
  const check = task?.completed
    ? '<span class="gantt-segment-check" aria-hidden="true">✓</span>'
    : '';
  const billable = taskBillableIconHtml(task, sessionId, 'gantt-segment-billable');
  return `<span class="gantt-segment-label">${check}<span class="gantt-segment-name">${escapeHtml(task.text || 'Task')}</span>${billable}${taskSubtaskBadgeHtml(task)}</span>`;
}

function ganttCreateDraftMarkup(span, date) {
  if (!ganttCreateDraft || !span) return '';
  if (date && ganttCreateDraft.date !== date) return '';
  if (!date && ganttCreateDraft.date) return '';
  const { start, dur } = ganttCreateDraft;
  return `
    <div class="gantt-segment gantt-segment--naming gantt-segment--cap-left gantt-segment--cap-right" style="left:${(start / span) * 100}%;width:${(dur / span) * 100}%;">
      <input class="gantt-create-input" type="text" maxlength="120" aria-label="Task name" placeholder="Task name" />
    </div>
  `;
}

function cancelGanttCreateDraft() {
  if (!ganttCreateDraft) return;
  ganttCreateDraft = null;
  renderGanttChart();
}

function insertGanttCreatedTask(task) {
  if (!ganttTarget) return;
  if (isGanttWeekView()) {
    ensureBraindumpSession();
    getBraindumpSession().tasks.push(normalizeBraindumpTask(task));
    state.expandedSessionIds.add(BRAINDUMP_SESSION_ID);
    return;
  }
  if (ganttTarget.kind === 'planned' || ganttTarget.kind === 'quickStart') {
    const session = ganttTarget.kind === 'quickStart'
      ? quickStartSchedulerDraft
      : getPlannedSession(ganttTarget.sessionId);
    if (!session) return;
    const normalized = normalizeBraindumpTask(task);
    const at = session.tasks.findIndex((item) => (
      item.windowStartMinutes != null
      && normalized.windowStartMinutes != null
      && item.windowStartMinutes > normalized.windowStartMinutes
    ));
    if (at < 0) session.tasks.push(normalized);
    else session.tasks.splice(at, 0, normalized);
    return;
  }
  const sourceMeta = getSourceMetaFromSession(getGanttSession());
  const sessionTask = toSessionTaskFromBraindump(task, sourceMeta);
  const sessionId = ganttTarget.sessionId;
  let at = state.sessionTasks.length;
  state.sessionTasks.forEach((item, index) => {
    if (item.sourceSessionId === sessionId && !item.freeTime) at = index + 1;
  });
  state.sessionTasks.splice(at, 0, sessionTask);
}

function commitGanttCreateDraft(name) {
  const draft = ganttCreateDraft;
  const text = (name || '').trim();
  ganttCreateDraft = null;
  if (!draft || !text || !ganttTarget) {
    renderGanttChart();
    return;
  }
  const timeline = draft.timeline || getGanttTimeline();
  const date = draft.date || todayDateKey();
  const createdAt = Date.now();
  insertGanttCreatedTask({
    text,
    limitMs: draft.dur * 60000,
    windowStartMinutes: timelineClock(timeline, draft.start),
    scheduledDate: date,
    createdAt,
  });
  const createdTask = [
    ...(state.sessionTasks || []),
    ...state.plannedSessions.flatMap((session) => session.tasks || []),
  ].find((task) => task?.createdAt === createdAt);
  noteSchedulerCreate(createdTask);
  const peers = (draft.date ? weekEntriesOnDate(draft.date) : getGanttEntries())
    .map((item) => item.task)
    .filter((task) => taskOffsetOnTimeline(task, timeline) != null);
  assignGanttColors(peers);
  finishGanttEdit(true);
}

function bindGanttCreateInput() {
  if (!ganttCreateDraft) {
    bindGanttRenameInput();
    return;
  }
  const input = ganttChart?.querySelector('.gantt-create-input');
  if (!input) return;
  input.addEventListener('keydown', (event) => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      commitGanttCreateDraft(input.value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelGanttCreateDraft();
    }
  });
  input.addEventListener('blur', () => {
    if (!ganttCreateDraft) return;
    const text = input.value.trim();
    if (!text) cancelGanttCreateDraft();
    else commitGanttCreateDraft(text);
  });
  input.focus();
}

function commitGanttRename(name) {
  const index = ganttRenameTaskIndex;
  if (index == null) return;
  ganttRenameTaskIndex = null;
  const entry = ganttEntryByIndex(index);
  const text = (name || '').trim();
  if (!entry || !text || text === (entry.task.text || '').trim()) {
    renderGanttChart();
    return;
  }
  noteSchedulerRename(entry.task, entry.task.text);
  entry.task.text = text;
  finishGanttEdit(true);
}

function cancelGanttRename() {
  if (ganttRenameTaskIndex == null) return;
  ganttRenameTaskIndex = null;
  renderGanttChart();
}

function bindGanttRenameInput() {
  const input = ganttChart?.querySelector('.gantt-segment--naming .gantt-create-input');
  if (!input || ganttCreateDraft) return;
  input.addEventListener('keydown', (event) => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      commitGanttRename(input.value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelGanttRename();
    }
  });
  input.addEventListener('blur', () => {
    if (ganttRenameTaskIndex == null) return;
    commitGanttRename(input.value);
  });
  input.focus();
  input.select();
}

let ganttSegmentClickAt = 0;
let ganttSegmentClickIndex = null;
let ganttSegmentDetailTimer = null;

function noteGanttSegmentClick(segment) {
  ganttSegmentClickAt = Date.now();
  ganttSegmentClickIndex = Number(segment.dataset.taskIndex);
}

function ganttSegmentClickReleased(drag, event) {
  if (!drag?.free || drag.mode !== 'move') return false;
  if (drag.week && drag.date && drag.originDate && drag.date !== drag.originDate) return false;
  const startY = drag.startY ?? event.clientY;
  if (Math.abs(event.clientX - drag.startX) > 4 || Math.abs(event.clientY - startY) > 4) return false;
  const segment = event.target?.closest?.('.gantt-segment');
  if (!segment || segment.classList.contains('gantt-segment--naming')) return false;
  return Number(segment.dataset.taskIndex) === drag.taskIndex;
}

function cancelGanttSegmentDetail() {
  if (ganttSegmentDetailTimer == null) return;
  clearTimeout(ganttSegmentDetailTimer);
  ganttSegmentDetailTimer = null;
}

function ganttTaskDetailLocation(entry) {
  if (!entry?.task || entry.store === 'quickStart') return null;
  const task = entry.task;
  if (entry.store === 'queue') {
    const taskIndex = state.sessionTasks.indexOf(task);
    if (taskIndex < 0) return null;
    return { listId: 'session', taskIndex };
  }
  if (entry.store !== 'planned' || !entry.sessionId) return null;
  const tasks = ganttTasksForEntry(entry);
  const taskIndex = tasks ? tasks.indexOf(task) : -1;
  if (taskIndex < 0) return null;
  return { listId: listIdForSession(entry.sessionId), taskIndex };
}

function scheduleGanttSegmentDetail(taskIndex) {
  const entry = ganttEntryByIndex(taskIndex);
  if (!ganttTaskDetailLocation(entry)) return;
  cancelGanttSegmentDetail();
  const task = entry.task;
  const wait = Math.max(0, 400 - (Date.now() - ganttSegmentClickAt));
  ganttSegmentDetailTimer = setTimeout(() => {
    ganttSegmentDetailTimer = null;
    openGanttSegmentDetail(task);
  }, wait);
}

function openGanttSegmentDetail(task) {
  if (!task || ganttRenameTaskIndex != null || ganttCreateDraft) return;
  if (!ganttTarget || !ganttModal || ganttModal.classList.contains('hidden')) return;
  const entry = getGanttEntries().find((item) => item.task === task);
  const location = ganttTaskDetailLocation(entry);
  if (!location) return;
  hideGanttColorMenu();
  taskDetailModal.classList.add('task-detail-modal--over-scheduler');
  openTaskDetailModal(location.listId, location.taskIndex);
}

function isGanttSegmentDoubleClick(segment) {
  const index = Number(segment.dataset.taskIndex);
  return index === ganttSegmentClickIndex && Date.now() - ganttSegmentClickAt < 400;
}

function beginGanttRename(segment) {
  cancelGanttSegmentDetail();
  if (taskDetailModal?.classList.contains('task-detail-modal--over-scheduler')
    && !taskDetailModal.classList.contains('hidden')) {
    closeTaskDetailModal({ save: false });
  }
  endGanttDrag();
  hideGanttColorMenu();
  ganttSegmentClickIndex = null;
  const index = Number(segment.dataset.taskIndex);
  if (!Number.isFinite(index) || !ganttEntryByIndex(index)) return;
  ganttRenameTaskIndex = index;
  renderGanttChart();
}

function onGanttSegmentDblClick(e) {
  const side = e.target.closest('.gantt-side-event');
  if (side && !side.classList.contains('gantt-side-event--naming') && !side.classList.contains('gantt-side-event--draft')) {
    if (sideEventById(side.dataset.sideId)?.subscriptionId) return;
    e.preventDefault();
    e.stopPropagation();
    beginSideEventRename(side.dataset.sideId);
    return;
  }
  const segment = e.target.closest('.gantt-segment');
  if (!segment || segment.classList.contains('gantt-segment--naming')) return;
  if (e.target.closest('.gantt-joint, .gantt-create-input')) return;
  e.preventDefault();
  e.stopPropagation();
  beginGanttRename(segment);
}

function openGanttCreateDraft(span) {
  ganttCreateDraft = {
    start: span.start,
    dur: span.dur,
    date: span.date || null,
    timeline: span.timeline || null,
  };
  renderGanttChart();
}

function onGanttPointerDown(e) {
  cancelGanttSegmentDetail();
  if (e.button !== 0) return;
  if (ganttSwapAnimating) return;
  if (e.target.closest('[data-week-sprint]')) return;
  if (ganttCreateDraft || sideEventDraft || sideEventRenameId != null || e.target.closest('.gantt-create-input, .gantt-segment--naming, .gantt-side-event--naming')) return;
  if (e.target.closest('.gantt-all-day-event')) {
    e.preventDefault();
    return;
  }
  const sideHit = e.target.closest('.gantt-side-event, .gantt-side-joint');
  if (sideHit) {
    if (sideEventById(sideHit.dataset.sideId)?.subscriptionId) {
      e.preventDefault();
      return;
    }
    const sideEl = sideHit.classList.contains('gantt-side-event')
      ? sideHit
      : ganttChart?.querySelector(`.gantt-side-event[data-side-id="${CSS.escape(sideHit.dataset.sideId || '')}"]`);
    if (sideEl && !sideHit.classList.contains('gantt-side-joint') && (e.detail >= 2 || isSideEventDoubleClick(sideEl))) {
      e.preventDefault();
      e.stopPropagation();
      beginSideEventRename(sideEl.dataset.sideId);
      return;
    }
    if (!sideHit.classList.contains('gantt-side-joint')) {
      sideEventClickAt = Date.now();
      sideEventClickId = sideHit.dataset.sideId;
    }
    onSideEventPointerDown(e, sideHit);
    return;
  }
  const joint = e.target.closest('.gantt-joint');
  const segment = joint ? null : e.target.closest('.gantt-segment');
  if (segment && (e.detail >= 2 || isGanttSegmentDoubleClick(segment))) {
    e.preventDefault();
    e.stopPropagation();
    beginGanttRename(segment);
    return;
  }
  if (segment) noteGanttSegmentClick(segment);
  if (!joint && !segment && isGanttWeekView() && sideEventHintZone(e.clientX, e.clientY)) {
    onSideEventCreatePointerDown(e);
    return;
  }
  if (!joint && !segment && e.target.closest('.gantt-lane-fill')) {
    onGanttCreatePointerDown(e);
    return;
  }
  onFreeGanttPointerDown(e);
}

function hideGanttColorMenu() {
  ganttColorTaskIndex = null;
  ganttColorMenu?.classList.add('hidden');
}

function ganttTasksForEntry(entry) {
  if (!entry) return null;
  if (entry.store === 'quickStart') return quickStartSchedulerDraft?.tasks || null;
  if (entry.store === 'queue') return state.sessionTasks;
  const session = getPlannedSession(entry.sessionId);
  return session?.tasks || null;
}

function ganttTaskCanReturn(entry) {
  if (!entry || entry.store === 'quickStart' || entry.task.freeTime) return false;
  if (!taskIsScheduled(entry.task)) return false;
  if (!entry.sessionId) return false;
  return !!getPlannedSession(entry.sessionId);
}

function ganttColorMenuAction(className, dataAttr, label, icon) {
  return `<button type="button" class="${className}" ${dataAttr}>${icon}<span>${label}</span></button>`;
}

const GANTT_COLOR_MENU_ICONS = {
  complete: '<svg class="gantt-color-menu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  incomplete: '<svg class="gantt-color-menu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>',
  return: '<svg class="gantt-color-menu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
  delete: '<svg class="gantt-color-menu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
};

function showGanttColorMenu(taskIndex, x, y) {
  const entry = ganttEntryByIndex(taskIndex);
  if (!entry || !ganttColorMenu) return;
  ganttColorTaskIndex = taskIndex;
  const current = entry.task.ganttColorCustom ? normalizeGanttColor(entry.task.ganttColor) : null;
  const completeAction = entry.task.freeTime || entry.store === 'quickStart'
    ? ''
    : entry.task.completed
      ? ganttColorMenuAction('gantt-color-menu-complete', 'data-gantt-incomplete', 'Mark incomplete', GANTT_COLOR_MENU_ICONS.incomplete)
      : ganttColorMenuAction('gantt-color-menu-complete', 'data-gantt-complete', 'Complete task', GANTT_COLOR_MENU_ICONS.complete);
  const returnAction = ganttTaskCanReturn(entry)
    ? ganttColorMenuAction('gantt-color-menu-return', 'data-gantt-return', 'Move back to session', GANTT_COLOR_MENU_ICONS.return)
    : '';
  const deleteAction = ganttColorMenuAction('gantt-color-menu-delete', 'data-gantt-delete', 'Delete task', GANTT_COLOR_MENU_ICONS.delete);
  ganttColorMenu.innerHTML = `
    ${ganttColorOptionsMarkup(current)}
    <div class="gantt-color-menu-actions">
      ${completeAction}
      ${returnAction}
      ${deleteAction}
    </div>
  `;
  ganttColorMenu.classList.remove('hidden');
  ganttColorMenu.style.left = '0px';
  ganttColorMenu.style.top = '0px';
  const rect = ganttColorMenu.getBoundingClientRect();
  const left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
  const top = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
  ganttColorMenu.style.left = `${left}px`;
  ganttColorMenu.style.top = `${top}px`;
}

function setGanttTaskColor(colorId) {
  const entry = ganttEntryByIndex(ganttColorTaskIndex);
  const color = normalizeGanttColor(colorId);
  const remembered = rememberRecentGanttColor(color);
  hideGanttColorMenu();
  if (!entry || !color) return;
  const same = entry.task.ganttColor === color && entry.task.ganttColorCustom;
  if (same && !remembered) return;
  entry.task.ganttColor = color;
  entry.task.ganttColorCustom = true;
  if (ganttTarget?.kind === 'quickStart') {
    renderGanttChart();
    return;
  }
  persist();
  renderGanttChart();
}

function onGanttContextMenu(e) {
  cancelGanttSegmentDetail();
  if (sideEventDraft || sideEventRenameId != null) {
    e.preventDefault();
    return;
  }
  const segment = e.target.closest('.gantt-segment');
  if (segment && !segment.classList.contains('gantt-segment--naming')) {
    e.preventDefault();
    e.stopPropagation();
    hideSideEventMenu();
    showGanttColorMenu(Number(segment.dataset.taskIndex), e.clientX, e.clientY);
    return;
  }
  if (!isGanttWeekView()) return;
  const side = e.target.closest('.gantt-side-event, .gantt-side-joint, .gantt-all-day-event');
  if (side && !side.classList.contains('gantt-side-event--naming') && !side.classList.contains('gantt-side-event--draft')) {
    e.preventDefault();
    e.stopPropagation();
    showSideEventMenu(side.dataset.sideId, e.clientX, e.clientY);
    return;
  }
  const track = e.target.closest('.gantt-week-track');
  const row = e.target.closest('.gantt-week-row');
  if (!track || !row || e.target.closest('button, input, .gantt-joint')) return;
  e.preventDefault();
  e.stopPropagation();
  showSideCreateMenu(row.dataset.date, e.clientX, e.clientY, track.getBoundingClientRect());
}

function onGanttColorMenuClick(e) {
  if (e.target.closest('[data-gantt-complete]')) {
    e.stopPropagation();
    completeGanttTask();
    return;
  }
  if (e.target.closest('[data-gantt-incomplete]')) {
    e.stopPropagation();
    uncompleteGanttTask();
    return;
  }
  if (e.target.closest('[data-gantt-return]')) {
    e.stopPropagation();
    returnGanttTaskToSession();
    return;
  }
  if (e.target.closest('[data-gantt-delete]')) {
    e.stopPropagation();
    deleteGanttTask();
    return;
  }
  if (e.target.closest('[data-gantt-color-add]')) {
    e.preventDefault();
    e.stopPropagation();
    openGanttCustomColorPicker('task');
    return;
  }
  const swatch = e.target.closest('[data-gantt-color]');
  if (!swatch) return;
  e.stopPropagation();
  setGanttTaskColor(swatch.dataset.ganttColor);
}

function removeQueueTask(task) {
  const index = state.sessionTasks.indexOf(task);
  if (index < 0) return false;
  const removingCurrent = state.sessionTasks[state.focusTaskIndex] === task;
  const keptCurrent = removingCurrent ? null : state.sessionTasks[state.focusTaskIndex];
  const wasRunning = removingCurrent && state.isRunning && !(isPomodoroBreakActive() && pomodoroBreakPausesTask());
  state.sessionTasks.splice(index, 1);
  state.selectedTasks.delete(task);
  syncFreeTimeTasks();
  if (keptCurrent && state.sessionTasks.includes(keptCurrent) && !keptCurrent.completed) {
    state.focusTaskIndex = state.sessionTasks.indexOf(keptCurrent);
  } else if (removingCurrent) {
    const clockIndex = scheduleClockFocusIndex();
    state.focusTaskIndex = clockIndex >= 0 ? clockIndex : getNextFocusTaskIndex();
    const next = state.sessionTasks[state.focusTaskIndex];
    if (next) restoreTaskTimerFromTask(next);
    else resetTaskTimerState();
    if (wasRunning && next && state.sessionTasks[state.focusTaskIndex] === next && !state.limitExpired) {
      state.isRunning = true;
      state.sessionStartMs = Date.now() - (state.elapsedMs || 0);
    }
  }
  return true;
}

function refreshAfterGanttTaskChange() {
  if (ganttTarget?.kind === 'quickStart') {
    renderGanttChart();
    return;
  }
  persist();
  renderGanttChart();
  if (sprintSchedulerOpen && isDesignSprintFocus()) renderDesignSprintBar();
  else if (sprintSchedulerOpen && state.mode === 'focus') renderFocusView();
  else renderEditView();
}

function returnGanttTaskToSession() {
  const entry = ganttEntryByIndex(ganttColorTaskIndex);
  hideGanttColorMenu();
  if (!ganttTaskCanReturn(entry)) return;
  const session = getPlannedSession(entry.sessionId);
  if (!session) return;
  const task = entry.task;
  if (entry.store === 'queue') {
    const moved = toBraindumpTaskFromSession(task);
    clearTaskSchedule(moved);
    noteSchedulerDelete(task);
    if (!removeQueueTask(task)) {
      discardSchedulerGesture();
      return;
    }
    session.tasks.push(moved);
    noteSchedulerCreate(moved);
  } else if (session.tasks.includes(task)) {
    noteSchedulerPlacement(task);
    clearTaskSchedule(task);
  } else {
    return;
  }
  state.expandedSessionIds.add(session.id);
  commitSchedulerGesture();
  refreshAfterGanttTaskChange();
}

function deleteGanttTask() {
  const entry = ganttEntryByIndex(ganttColorTaskIndex);
  hideGanttColorMenu();
  if (!entry || entry.task.freeTime) return;
  const tasks = ganttTasksForEntry(entry);
  const task = entry.task;
  if (!tasks || tasks.indexOf(task) < 0) return;
  if (entry.store === 'quickStart') {
    tasks.splice(tasks.indexOf(task), 1);
    renderGanttChart();
    return;
  }
  const fromQueue = entry.store === 'queue';
  noteSchedulerDelete(task);
  deferAttachmentCleanup(task);
  if (fromQueue) {
    if (!removeQueueTask(task)) {
      discardSchedulerGesture();
      return;
    }
  } else {
    const liveIndex = tasks.indexOf(task);
    if (liveIndex < 0) {
      discardSchedulerGesture();
      return;
    }
    tasks.splice(liveIndex, 1);
    state.selectedTasks.delete(task);
  }
  commitSchedulerGesture();
  refreshAfterGanttTaskChange();
}

function completeGanttTask() {
  const entry = ganttEntryByIndex(ganttColorTaskIndex);
  hideGanttColorMenu();
  if (!entry || entry.task.freeTime || entry.task.completed || entry.store === 'quickStart') return;
  const task = entry.task;
  const durationMs = task.limitMs > 0 ? task.limitMs : 0;
  let wasRunningFocus = false;
  if (entry.store === 'queue') {
    const index = state.sessionTasks.indexOf(task);
    if (index < 0) return;
    wasRunningFocus = state.mode === 'focus' && index === getFocusTaskIndex();
    if (wasRunningFocus) {
      state.isRunning = false;
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
    }
    if (!applyCompleteTask('session', index, durationMs)) return;
  } else {
    const tasks = ganttTasksForEntry(entry);
    const index = tasks ? tasks.indexOf(task) : -1;
    if (index < 0) return;
    if (!applyCompleteTask(listIdForSession(entry.sessionId), index, durationMs)) return;
  }
  playCompleteSound();
  refreshAfterGanttTaskChange();
  if (!wasRunningFocus) return;
  const next = state.focusTaskIndex >= 0 ? state.sessionTasks[state.focusTaskIndex] : null;
  if (next && !next.completed) {
    startNextTaskFresh(next);
    renderFocusView();
    startTimer();
    return;
  }
  resetTaskTimerState();
  renderFocusView();
}

function uncompleteGanttTask() {
  const entry = ganttEntryByIndex(ganttColorTaskIndex);
  hideGanttColorMenu();
  if (!entry || entry.task.freeTime || !entry.task.completed || entry.store === 'quickStart') return;
  const task = entry.task;
  if (entry.store === 'queue') {
    const index = state.sessionTasks.indexOf(task);
    if (index < 0) return;
    if (!applyUncompleteTask('session', index)) return;
  } else {
    const tasks = ganttTasksForEntry(entry);
    const index = tasks ? tasks.indexOf(task) : -1;
    if (index < 0) return;
    if (!applyUncompleteTask(listIdForSession(entry.sessionId), index)) return;
  }
  persist();
  refreshAfterGanttTaskChange();
  if (state.mode === 'edit') renderEditView();
}

function onGanttColorMenuDismiss(e) {
  if (ganttSideMenu && !ganttSideMenu.classList.contains('hidden') && !ganttSideMenu.contains(e.target)) {
    if (!e.target.closest('#gantt-custom-color')) hideSideEventMenu();
  }
  if (!ganttColorMenu || ganttColorMenu.classList.contains('hidden')) return;
  if (ganttColorMenu.contains(e.target) || e.target.closest('#gantt-custom-color')) return;
  hideGanttColorMenu();
  if (e.target === ganttModal) {
    const swallow = (event) => {
      event.stopPropagation();
      document.removeEventListener('click', swallow, true);
    };
    document.addEventListener('click', swallow, true);
  }
}

function clockInsideTimeline(timeline, clock) {
  if (!timeline?.hasWindow) return true;
  const offset = (clock - timeline.start + 1440) % 1440;
  return offset < timeline.span;
}

function clampOffsetForClock(timeline, clock, dur) {
  const span = timeline?.span || 24 * 60;
  const safeDur = Math.max(1, Math.min(dur || 1, span));
  const normalized = ((clock % 1440) + 1440) % 1440;
  if (clockInsideTimeline(timeline, normalized)) {
    let offset = timelineOffset(timeline, normalized);
    if (offset == null || offset >= span) offset = 0;
    if (offset + safeDur > span) offset = Math.max(0, span - safeDur);
    return offset;
  }
  const toStart = (timeline.start - normalized + 1440) % 1440;
  const endClock = (timeline.start + span) % 1440;
  const toEnd = (normalized - endClock + 1440) % 1440;
  return toStart <= toEnd ? 0 : Math.max(0, span - safeDur);
}

function nearestGapPlacement(desired, dur, intervals, span) {
  const snap = ganttSnapSize(span);
  const start = placeFreeDayStart(desired, dur, intervals, span);
  if (start != null) return { start, dur };
  const gaps = freeDayGaps(intervals, span).filter(([gapStart, gapEnd]) => gapEnd - gapStart >= snap);
  if (!gaps.length) return null;
  let best = null;
  let bestDist = Infinity;
  gaps.forEach(([gapStart, gapEnd]) => {
    const room = gapEnd - gapStart;
    const fitDur = Math.max(snap, Math.min(room, Math.floor(Math.min(dur, room) / snap) * snap));
    const raw = Math.max(gapStart, Math.min(desired, gapEnd - fitDur));
    const dist = Math.abs(raw - desired);
    if (dist < bestDist) {
      bestDist = dist;
      best = { start: raw, dur: Math.min(fitDur, room) };
    }
  });
  return best;
}

function ganttOptionHeld(event) {
  return !!(event?.altKey || event?.getModifierState?.('Alt'));
}

function paintWeekMoveGhost() {
  const drag = ganttDrag;
  const lane = drag?.laneFill;
  ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => {
    if (ghost.parentElement !== lane) ghost.remove();
  });
  if (!drag?.next || !lane) return;
  let ghost = lane.querySelector('.gantt-move-ghost');
  if (!ghost) {
    ghost = document.createElement('div');
    ghost.className = 'gantt-move-ghost';
    lane.appendChild(ghost);
  }
  const color = taskScheduleColor(drag.task, drag.date);
  const duplicate = !!drag.duplicate;
  const completed = !duplicate && !!drag.task?.completed;
  ghost.classList.toggle('gantt-move-ghost--duplicate', duplicate);
  ghost.classList.toggle('gantt-move-ghost--completed', completed);
  ghost.classList.toggle('gantt-move-ghost--on-dark', !duplicate && !completed && ganttFillNeedsLightText(color));
  ghost.style.left = `${(drag.next.start / drag.span) * 100}%`;
  ghost.style.width = `${(drag.next.dur / drag.span) * 100}%`;
  ghost.style.setProperty('--gantt-fill', color);
  if (duplicate) {
    ghost.style.background = '';
    ghost.textContent = drag.task?.text || 'Task';
  } else if (completed) {
    ghost.style.background = '';
    ghost.textContent = `✓ ${drag.task?.text || 'Task'}`;
  } else {
    ghost.style.removeProperty('--gantt-fill');
    ghost.style.background = color;
    ghost.textContent = drag.task?.text || 'Task';
  }
}

function paintGanttDuplicateDrag() {
  const drag = ganttDrag;
  if (!drag?.duplicate) return;
  if (!drag.next) {
    ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => ghost.remove());
    clearGanttTimeGuides();
    return;
  }
  paintWeekMoveGhost();
  const timeline = drag.timeline || getGanttTimeline();
  const span = drag.span || timeline.span;
  syncGanttTimeGuides(
    drag.next.start,
    drag.next.dur,
    span,
    formatClockMinutes(timelineClock(timeline, drag.next.start)),
    formatClockMinutes(timelineClock(timeline, drag.next.start + drag.next.dur)),
  );
}

function placeGanttDuplicateNext(drag, desired) {
  const dur = snappedGanttDuration(drag.originDur, drag.span);
  const start = placeFreeDayStart(desired, dur, drag.intervals || [], drag.span);
  drag.next = start == null ? null : { start, dur };
  drag.swapIndex = null;
  drag.placements = null;
  paintGanttSwapTarget(null);
}

function adoptWeekDragRow(drag, row) {
  const date = row?.dataset?.date;
  if (!date || date === drag.date) return;
  const timeline = timelineForDate(date);
  const entries = weekEntriesOnDate(date).filter((entry) => entry.task !== drag.task);
  const layout = layoutForEntries(entries, timeline);
  const lane = row.querySelector('.gantt-lane-fill');
  if (!lane) return;
  const rect = lane.getBoundingClientRect();
  drag.date = date;
  drag.timeline = timeline;
  drag.span = timeline.span;
  drag.intervals = layout.map((item) => [item.offset, item.offset + item.dur]);
  drag.laneFill = lane;
  drag.root = row;
  drag.trackWidth = Math.max(1, rect.width);
  if (!drag.duplicate) {
    ganttChart?.querySelector(`.gantt-segment[data-task-index="${drag.taskIndex}"]`)
      ?.classList.add('gantt-segment--lifting');
  }
}

function restoreGanttDragRow(drag) {
  drag.date = drag.originDate;
  drag.timeline = drag.originTimeline;
  drag.span = drag.originSpan;
  drag.intervals = drag.originIntervals;
  drag.laneFill = drag.originLane;
  drag.root = drag.originRoot;
  drag.trackWidth = drag.originTrackWidth;
  ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => ghost.remove());
  ganttChart?.querySelectorAll('.gantt-segment--lifting').forEach((el) => {
    el.classList.remove('gantt-segment--lifting');
  });
}

function ensureTasksOnTimeline(tasks, timeline, date) {
  let changed = false;
  tasks.forEach((task) => {
    if (task.completed) return;
    if (!taskIsScheduled(task)) return;
    if (taskOffsetOnTimeline(task, timeline) != null) return;
    const dur = Math.max(1, Math.min(taskDurationMinutes(task), timeline.span));
    const offset = clampOffsetForClock(timeline, task.windowStartMinutes, dur);
    const clock = timelineClock(timeline, offset);
    const limitMs = dur * 60000;
    if (task.windowStartMinutes !== clock || task.limitMs !== limitMs || task.scheduledDate !== date) {
      task.windowStartMinutes = clock;
      task.limitMs = limitMs;
      task.scheduledDate = date;
      changed = true;
    }
  });
  return changed;
}

function settleDayTasks(tasks, timeline, date) {
  const placed = tasks.filter((task) => taskIsScheduled(task));
  if (!placed.length || !timeline) return false;
  const flexible = placed.filter((task) => !task.completed);
  const packAll = () => {
    if (!flexible.length) return false;
    const ordered = flexible.slice().sort((a, b) => (a.windowStartMinutes ?? 0) - (b.windowStartMinutes ?? 0));
    const durs = fitDurationsToSpan(ordered.map((task) => taskDurationMinutes(task)), timeline.span);
    packGanttTasksInOrder(ordered, durs, timeline);
    ordered.forEach((task) => { task.scheduledDate = date; });
    return true;
  };
  const sum = flexible.reduce((total, task) => total + taskDurationMinutes(task), 0);
  if (flexible.length && sum > timeline.span) return packAll();
  resolveFreeDayPlacements(placed, timeline);
  if (placed.some((task) => !taskIsScheduled(task))) {
    placed.forEach((task) => {
      if (taskIsScheduled(task)) return;
      task.scheduledDate = date;
      task.windowStartMinutes = timeline.start || 0;
      if (!(task.limitMs > 0)) task.limitMs = GANTT_SNAP_MINUTES * 60000;
    });
    return packAll();
  }
  placed.forEach((task) => { task.scheduledDate = date; });
  return true;
}

function captureSchedulerPlacement(task) {
  let membership = null;
  for (const session of state.plannedSessions) {
    const index = session.tasks?.indexOf(task) ?? -1;
    if (index >= 0) {
      membership = { store: 'planned', sessionId: session.id, index };
      break;
    }
  }
  if (!membership) {
    const index = state.sessionTasks.indexOf(task);
    if (index >= 0) membership = { store: 'queue', index };
  }
  return {
    task,
    scheduledDate: task.scheduledDate ?? null,
    windowStartMinutes: task.windowStartMinutes ?? null,
    limitMs: task.limitMs ?? null,
    membership,
  };
}

function schedulerUndoEnabled() {
  return state.mode !== 'edit';
}

function noteSchedulerPlacement(task) {
  if (!task || !schedulerUndoEnabled()) return;
  schedulerPlacementGesture.push(captureSchedulerPlacement(task));
}

function noteSchedulerTasks(tasks) {
  (tasks || []).forEach((task) => noteSchedulerPlacement(task));
}

function commitSchedulerGesture() {
  if (!schedulerUndoEnabled() || !schedulerPlacementGesture.length) {
    schedulerPlacementGesture = [];
    return;
  }
  schedulerPlacementUndo.push({ batch: schedulerPlacementGesture });
  schedulerPlacementGesture = [];
}

function discardSchedulerGesture() {
  schedulerPlacementGesture = [];
}

function schedulerPlacementMembership(task) {
  for (const session of state.plannedSessions) {
    const index = session.tasks?.indexOf(task) ?? -1;
    if (index >= 0) return { store: 'planned', sessionId: session.id, index };
  }
  const index = state.sessionTasks.indexOf(task);
  if (index >= 0) return { store: 'queue', index };
  return null;
}

function noteSchedulerDuplicate(task) {
  if (!task || !schedulerUndoEnabled()) return;
  schedulerPlacementGesture.push({
    duplicate: true,
    task,
    membership: schedulerPlacementMembership(task),
  });
}

function noteSchedulerCreate(task) {
  if (!task || !schedulerUndoEnabled()) return;
  schedulerPlacementGesture.push({
    create: true,
    task,
    membership: schedulerPlacementMembership(task),
  });
}

function noteSchedulerRename(task, previousText) {
  if (!task || !schedulerUndoEnabled()) return;
  schedulerPlacementGesture.push({
    rename: true,
    task,
    text: previousText,
  });
}

function noteSchedulerDelete(task) {
  if (!task || !schedulerUndoEnabled()) return;
  schedulerPlacementGesture.push({
    deleted: true,
    task: structuredClone(task),
    membership: schedulerPlacementMembership(task),
  });
}

function restoreDeletedSchedulerTask(entry) {
  const task = entry?.task;
  const membership = entry?.membership;
  if (!task || !membership) return;
  if (membership.store === 'planned') {
    const session = getPlannedSession(membership.sessionId);
    if (!session || session.tasks.includes(task)) return;
    const index = Math.max(0, Math.min(membership.index, session.tasks.length));
    session.tasks.splice(index, 0, task);
    return;
  }
  if (membership.store === 'queue' && !state.sessionTasks.includes(task)) {
    const index = Math.max(0, Math.min(membership.index, state.sessionTasks.length));
    state.sessionTasks.splice(index, 0, task);
  }
}

function restoreSchedulerPlacement(entry) {
  if (entry?.batch) {
    [...entry.batch].reverse().forEach((item) => restoreSchedulerPlacement(item));
    return;
  }
  if (entry?.rename) {
    if (entry.task) entry.task.text = entry.text;
    return;
  }
  if (entry?.deleted) {
    restoreDeletedSchedulerTask(entry);
    return;
  }
  const task = entry?.task;
  if (!task) return;
  if (entry.duplicate || entry.create) {
    const membership = schedulerPlacementMembership(task) || entry.membership;
    if (membership?.store === 'planned') {
      const session = getPlannedSession(membership.sessionId);
      const index = session?.tasks.indexOf(task) ?? -1;
      if (index >= 0) session.tasks.splice(index, 1);
    } else if (membership?.store === 'queue') {
      const index = state.sessionTasks.indexOf(task);
      if (index >= 0) state.sessionTasks.splice(index, 1);
    } else if (quickStartSchedulerDraft?.tasks) {
      const index = quickStartSchedulerDraft.tasks.indexOf(task);
      if (index >= 0) quickStartSchedulerDraft.tasks.splice(index, 1);
    }
    return;
  }
  const membership = entry.membership;
  const current = schedulerPlacementMembership(task);
  const samePlace = !!current && !!membership
    && current.store === membership.store
    && current.sessionId === membership.sessionId;
  if (membership && !samePlace) {
    if (current?.store === 'planned') {
      const session = getPlannedSession(current.sessionId);
      const index = session?.tasks.indexOf(task) ?? -1;
      if (index >= 0) session.tasks.splice(index, 1);
    } else if (current?.store === 'queue') {
      const index = state.sessionTasks.indexOf(task);
      if (index >= 0) state.sessionTasks.splice(index, 1);
    }
    if (membership.store === 'planned') {
      const session = getPlannedSession(membership.sessionId);
      if (session && !session.tasks.includes(task)) {
        const index = Math.max(0, Math.min(membership.index, session.tasks.length));
        session.tasks.splice(index, 0, task);
      }
    } else if (membership.store === 'queue' && !state.sessionTasks.includes(task)) {
      const index = Math.max(0, Math.min(membership.index, state.sessionTasks.length));
      state.sessionTasks.splice(index, 0, task);
    }
  }
  task.scheduledDate = entry.scheduledDate ?? null;
  task.windowStartMinutes = entry.windowStartMinutes ?? null;
  task.limitMs = entry.limitMs ?? null;
}

function cloneScheduledTaskDuplicate(source, entry) {
  const queue = entry?.store === 'queue';
  const copy = withoutCompletionFields(queue
    ? normalizeSessionTask({
      ...source,
      createdAt: Date.now(),
      elapsedMs: 0,
      skipped: false,
    })
    : normalizeBraindumpTask({ ...source, createdAt: Date.now() }));
  const subtasks = copyTemplateSubtasks(source?.subtasks);
  if (subtasks.length) copy.subtasks = subtasks;
  else delete copy.subtasks;
  return copy;
}

function insertDuplicatedGanttTask(sourceTask, copy, entry) {
  const tasks = entry ? ganttTasksForEntry(entry) : null;
  if (!tasks || !copy) return null;
  let stored = copy;
  if (entry.store === 'queue' && !copy.sourceSessionId && sourceTask?.sourceSessionId) {
    stored = toSessionTaskFromBraindump(copy, {
      sourceSessionId: sourceTask.sourceSessionId,
      sourceSessionName: sourceTask.sourceSessionName || 'Session',
    });
  }
  const index = tasks.indexOf(sourceTask);
  if (index < 0) tasks.push(stored);
  else tasks.splice(index + 1, 0, stored);
  return stored;
}

async function commitGanttDuplicateDrag(drag) {
  if (!drag?.moved || !drag.task || !drag.next || !drag.date) {
    finishGanttEdit(false);
    return;
  }
  const entry = ganttEntryByIndex(drag.taskIndex)
    || getGanttEntries().find((item) => item.task === drag.task);
  if (!entry) {
    finishGanttEdit(false);
    return;
  }
  const timeline = drag.timeline || (drag.week ? timelineForDate(drag.date) : getGanttTimeline());
  const copy = cloneScheduledTaskDuplicate(drag.task, entry);
  copy.scheduledDate = drag.date;
  copy.windowStartMinutes = timelineClock(timeline, drag.next.start);
  copy.limitMs = Math.max(1, drag.next.dur) * 60000;
  if (copy.attachments?.length) {
    try {
      const result = await window.slashIt.copyTaskAttachments(copy.attachments);
      if (result?.attachments?.length) copy.attachments = result.attachments;
      else delete copy.attachments;
    } catch (err) {
      console.error('Duplicate attachment copy failed:', err);
      delete copy.attachments;
    }
  }
  const stored = insertDuplicatedGanttTask(drag.task, copy, entry);
  if (!stored) {
    finishGanttEdit(false);
    return;
  }
  noteSchedulerDuplicate(stored);
  finishGanttEdit(true, { schedulerDrop: true });
}

function commitWeekMove(drag) {
  const task = drag.task;
  if (!task || !drag.date || !drag.next) return false;
  const timeline = drag.timeline || timelineForDate(drag.date);
  const dur = Math.max(1, Math.min(drag.next.dur, timeline.span));
  const start = timelineClock(timeline, drag.next.start);
  const limitMs = dur * 60000;
  if (task.limitMs === limitMs && task.windowStartMinutes === start && task.scheduledDate === drag.date) {
    return false;
  }
  noteSchedulerPlacement(task);
  task.scheduledDate = drag.date;
  task.windowStartMinutes = start;
  task.limitMs = limitMs;
  return true;
}

async function commitGanttSplitDrop(drag) {
  if (!drag?.moved || !drag.split || !drag.date) {
    finishGanttEdit(false);
    return;
  }
  if (drag.mode === 'chip' && drag.templateSource) {
    const task = await cloneTemplateTask(drag.templateSource.templateId, drag.templateSource.taskIndex);
    if (!task) {
      finishGanttEdit(false);
      return;
    }
    drag.task = task;
  }
  const finishSplit = async () => {
    const changed = await commitGanttSplitInsert(drag);
    finishGanttEdit(changed, { schedulerDrop: true });
  };
  if (schedulerMotionReduced()) {
    await finishSplit();
    return;
  }
  ganttSwapAnimating = true;
  animateGanttSplit(drag, () => {
    ganttSwapAnimating = false;
    void finishSplit();
  });
}

async function commitTemplateChipDrop(drag) {
  if (!drag.moved || !drag.date || !drag.next || !drag.templateSource) {
    finishGanttEdit(false);
    return;
  }
  const task = await cloneTemplateTask(drag.templateSource.templateId, drag.templateSource.taskIndex);
  if (!task) {
    finishGanttEdit(false);
    return;
  }
  drag.task = task;
  finishGanttEdit(commitChipDrop(drag), { schedulerDrop: true });
}

function commitChipDrop(drag) {
  const task = drag.task;
  if (!drag.moved || !drag.date || !drag.next || !task) return false;
  noteSchedulerPlacement(task);
  task.scheduledDate = drag.date;
  const timeline = timelineForDate(drag.date);
  const sourceTimeline = drag.timeline || timeline;
  const dur = Math.max(1, Math.min(drag.next.dur, timeline.span));
  const clock = timelineClock(sourceTimeline, drag.next.start);
  const offset = clampOffsetForClock(timeline, clock, dur);
  task.windowStartMinutes = timelineClock(timeline, offset);
  task.limitMs = dur * 60000;
  const tasks = weekEntriesOnDate(drag.date).map((entry) => entry.task);
  if (!tasks.includes(task)) tasks.push(task);
  settleDayTasks(tasks, timeline, drag.date);
  return true;
}

function onGanttChipPointerMove(e) {
  const drag = ganttDrag;
  if (!drag) return;
  if (!drag.moved && (Math.abs(e.clientX - drag.startX) > 3 || Math.abs(e.clientY - drag.startY) > 3)) {
    drag.moved = true;
    window.getSelection()?.removeAllRanges();
  }
  const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('.gantt-week-row');
  if (!row) {
    drag.date = null;
    drag.next = null;
    drag.split = null;
    drag.splitSliding = false;
    clearGanttSplitPreview();
    ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => ghost.remove());
    return;
  }
  adoptWeekDragRow(drag, row);
  if (!drag.laneFill || !drag.span) return;
  const rect = drag.laneFill.getBoundingClientRect();
  const snap = ganttSnapSize(drag.span);
  const desired = Math.round(laneMinuteFromClientX(e.clientX, rect, drag.span) / snap) * snap;
  const dur = snappedGanttDuration(drag.originDur, drag.span);
  drag.next = nearestGapPlacement(desired, dur, drag.intervals || [], drag.span)
    || { start: Math.max(0, Math.min(desired, Math.max(0, drag.span - snap))), dur: Math.min(dur, drag.span) };
  if (applyGanttSplitHover(e, drag)) {
    paintWeekMoveGhost();
    ganttChart?.querySelectorAll('.gantt-move-ghost').forEach((ghost) => {
      ghost.style.visibility = 'hidden';
    });
    paintGanttSplitPreview(drag);
    return;
  }
  paintWeekMoveGhost();
}

function weekRailTemplateFromEvent(event) {
  if (event.target.closest('button, input, textarea, select, .task-limit-input')) return null;
  const row = event.target.closest('#gantt-unscheduled .task-item--template');
  if (!row) return null;
  const templateId = row.dataset.templateId;
  const taskIndex = Number(row.dataset.templateTaskIndex);
  const template = state.listTemplates.find((item) => item.id === templateId);
  const source = template?.tasks?.[taskIndex];
  if (!source || !(source.text || '').trim()) return null;
  return { templateId, taskIndex, source, row };
}

function weekRailTaskEntryFromEvent(event) {
  if (event.target.closest('button, input, textarea, select, .task-limit-input')) return null;
  const row = event.target.closest('#gantt-unscheduled .task-item');
  if (!row || row.classList.contains('task-item--template')) return null;
  const tasks = getTasksForList(row.dataset.listId);
  const task = tasks?.[Number(row.dataset.taskIndex)];
  if (!task || task.freeTime) return null;
  const entry = getWeekGanttEntries().find((item) => item.task === task);
  return entry ? { entry, row } : null;
}

function onGanttChipPointerDown(e) {
  if (!isGanttWeekView() || e.button !== 0) return;
  const btn = e.target.closest('.gantt-place-btn');
  let entry = null;
  let row = null;
  let templateSource = null;
  let previewTask = null;
  if (btn) {
    entry = ganttEntryByIndex(Number(btn.dataset.taskIndex));
    if (!entry) return;
    e.preventDefault();
  } else {
    const templateHit = weekRailTemplateFromEvent(e);
    if (templateHit) {
      templateSource = {
        templateId: templateHit.templateId,
        taskIndex: templateHit.taskIndex,
      };
      previewTask = withoutCompletionFields(normalizeBraindumpTask(templateHit.source));
      delete previewTask.scheduledDate;
      delete previewTask.windowStartMinutes;
      previewTask.completed = false;
      row = templateHit.row;
      row.draggable = false;
    } else {
      const hit = weekRailTaskEntryFromEvent(e);
      if (!hit) return;
      entry = hit.entry;
      row = hit.row;
      row.draggable = false;
    }
  }
  const task = previewTask || entry.task;
  ganttDrag = {
    free: true,
    mode: 'chip',
    week: true,
    taskIndex: entry ? entry.index : -1,
    task,
    templateSource,
    originDur: task.limitMs > 0 ? taskDurationMinutes(task) : 30,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    moved: false,
    date: null,
    next: null,
    split: null,
    splitSliding: false,
    row,
  };
  document.addEventListener('pointermove', onGanttPointerMove);
  document.addEventListener('pointerup', onGanttPointerUp);
}

function showGanttDay() {
  if (!sprintSchedulerOpen || !ganttTarget || ganttView === 'day') return;
  ganttCreateDraft = null;
  ganttRenameTaskIndex = null;
  endGanttDrag();
  ganttView = 'day';
  const changed = syncGanttChain();
  syncGanttTitle();
  syncGanttWindowControls();
  renderGanttChart();
  if (changed && ganttTarget?.kind !== 'quickStart') {
    persist();
    renderEditView();
  }
}

function showGanttWeek() {
  if (!ganttTarget || !weekSchedulerAvailable() || sprintSchedulerOpen) return;
  ganttCreateDraft = null;
  ganttRenameTaskIndex = null;
  endGanttDrag();
  ganttView = 'week';
  if (!ganttWeekStartKey) ganttWeekStartKey = scheduleWindowStartForDate(todayDateKey());
  jumpGanttWeekWindow();
  const changed = syncGanttChain();
  syncGanttTitle();
  syncGanttWindowControls();
  renderGanttChart();
  if (changed && ganttTarget?.kind !== 'quickStart') {
    persist();
    renderEditView();
  }
}

function shiftGanttWeek(days) {
  ganttFocusToday = false;
  ganttWeekStartKey = addDateKeys(currentScheduleWindowStartKey(), days);
  jumpGanttWeekWindow();
  syncGanttWindowControls();
  renderGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function showGanttThisWeek() {
  ganttFocusToday = false;
  ganttWeekStartKey = scheduleWindowStartForDate(todayDateKey());
  jumpGanttWeekWindow();
  syncGanttWindowControls();
  renderGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function toggleGanttFocusToday() {
  if (!isGanttWeekView()) return;
  ganttFocusToday = !ganttFocusToday;
  if (ganttFocusToday) ganttWeekStartKey = scheduleWindowStartForDate(todayDateKey());
  jumpGanttWeekWindow();
  syncGanttWindowControls();
  renderGanttChart();
  if (calendarWeekNeedsSync()) requestCalendarSync();
}

function resetGanttWeekWindow() {
  if (!isGanttWeekView()) return;
  resetGanttTimeZoom();
}

function closeWeekSprintModal() {
  ganttWeekSprintDate = null;
  ganttWeekSprintModal?.classList.add('hidden');
}

function parkQueueTask(task) {
  const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
  const session = getPlannedSession(sessionId) || getPlannedSession(BRAINDUMP_SESSION_ID);
  if (!session) return;
  session.tasks.push(toBraindumpTaskFromSession(task));
}

function braindumpTaskFromQueueReturn(task) {
  const moved = toBraindumpTaskFromSession(task);
  if (
    isLabsFeatureEnabled('scheduler')
    && !task?.completed
    && taskScheduledOnDate(task, todayDateKey())
  ) {
    clearTaskSchedule(moved);
  }
  return moved;
}

function retainCompletedSchedule(tasks, alreadyArchived = false) {
  (tasks || []).forEach((task) => {
    if (!task?.completed || task.freeTime || !taskIsScheduled(task)) return;
    if (alreadyArchived) task.historyRecorded = true;
    parkQueueTask(task);
  });
}

let syncingTodaySchedule = false;
let todayScheduleSyncTimer = null;
let lastTodayScheduleSyncDate = null;

function queueHasQuickStartTasks() {
  return state.sessionTasks.some((task) => (task?.sourceSessionId || '') === QUICK_START_SESSION_ID);
}

function taskScheduledForToday(task) {
  return !!(task && !task.completed && !task.freeTime && taskScheduledOnDate(task, todayDateKey()));
}

function parkIncompleteQueueTasks() {
  ensureBraindumpSession();
  const kept = [];
  let changed = false;
  state.sessionTasks.forEach((task) => {
    if (!task) return;
    if (task.completed) {
      kept.push(task);
      return;
    }
    if (task.freeTime) {
      changed = true;
      return;
    }
    parkQueueTask(task);
    changed = true;
  });
  if (kept.length !== state.sessionTasks.length) {
    state.sessionTasks = kept;
    changed = true;
  }
  if (state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }
  return changed;
}

function parkQuickStartQueueTasks() {
  if (!queueHasQuickStartTasks()) return false;
  ensureBraindumpSession();
  const kept = [];
  let changed = false;
  state.sessionTasks.forEach((task) => {
    if (!task) return;
    if ((task.sourceSessionId || '') !== QUICK_START_SESSION_ID) {
      kept.push(task);
      return;
    }
    changed = true;
    if (task.freeTime && !task.completed) return;
    if (task.completed) {
      if (taskIsScheduled(task)) parkQueueTask(task);
      return;
    }
    parkQueueTask(task);
  });
  if (changed) {
    state.sessionTasks = kept;
    if (state.currentIndex >= state.sessionTasks.length) {
      state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
    }
  }
  return changed;
}

function reorderQueueForTodaySchedule() {
  const today = todayDateKey();
  const scheduled = [];
  const manual = [];
  const completed = [];
  const free = [];
  state.sessionTasks.forEach((task) => {
    if (!task) return;
    if (task.freeTime) free.push(task);
    else if (task.completed) completed.push(task);
    else if (taskScheduledOnDate(task, today)) scheduled.push(task);
    else manual.push(task);
  });
  scheduled.sort((a, b) => (
    (a.windowStartMinutes ?? 0) - (b.windowStartMinutes ?? 0)
    || (a.createdAt ?? 0) - (b.createdAt ?? 0)
  ));
  const next = [...scheduled, ...manual, ...free, ...completed];
  const same = next.length === state.sessionTasks.length
    && next.every((task, index) => task === state.sessionTasks[index]);
  if (same) return false;
  const focused = state.sessionTasks[state.focusTaskIndex] || null;
  state.sessionTasks = next;
  if (focused && next.includes(focused)) state.focusTaskIndex = next.indexOf(focused);
  if (state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }
  return true;
}

function syncTodayScheduleIntoQueue({ force = false } = {}) {
  if (syncingTodaySchedule) return false;
  if (!isLabsFeatureEnabled('scheduler')) return false;
  if (!force && state.mode === 'focus') return false;
  if (queueHasQuickStartTasks()) return false;

  syncingTodaySchedule = true;
  try {
    const today = todayDateKey();
    lastTodayScheduleSyncDate = today;
    let changed = false;
    ensureBraindumpSession();

    const kept = [];
    state.sessionTasks.forEach((task) => {
      if (!task) return;
      if (task.freeTime || task.completed || !taskIsScheduled(task)) {
        kept.push(task);
        return;
      }
      const date = isDateKey(task.scheduledDate) ? task.scheduledDate : today;
      if (date === today) {
        kept.push(task);
        return;
      }
      parkQueueTask(task);
      changed = true;
    });
    if (kept.length !== state.sessionTasks.length) state.sessionTasks = kept;

    const pulled = [];
    state.plannedSessions.forEach((session) => {
      if (!session?.tasks) return;
      const remaining = [];
      session.tasks.forEach((task) => {
        if (taskScheduledForToday(task)) {
          pulled.push(toSessionTaskFromBraindump(task, getSourceMetaFromSession(session)));
          changed = true;
          return;
        }
        remaining.push(task);
      });
      session.tasks = remaining;
    });
    if (pulled.length) {
      const insertAt = getSessionActiveInsertIndex();
      state.sessionTasks.splice(insertAt, 0, ...pulled);
    }

    if (reorderQueueForTodaySchedule()) changed = true;
    return changed;
  } finally {
    syncingTodaySchedule = false;
  }
}

function restoreTodayScheduleAfterQuickStart() {
  const parked = parkQuickStartQueueTasks();
  const synced = syncTodayScheduleIntoQueue({ force: true });
  return parked || synced;
}

function checkTodayScheduleRollover() {
  const today = todayDateKey();
  if (lastTodayScheduleSyncDate === today) return;
  if (state.mode !== 'edit') return;
  const restored = restoreTodayScheduleAfterQuickStart();
  const synced = restored || syncTodayScheduleIntoQueue();
  if (!synced) {
    lastTodayScheduleSyncDate = today;
    return;
  }
  persist({ skipUndoCheckpoint: true });
  renderEditView();
}

function startTodayScheduleSyncWatch() {
  if (todayScheduleSyncTimer) return;
  lastTodayScheduleSyncDate = todayDateKey();
  todayScheduleSyncTimer = setInterval(checkTodayScheduleRollover, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkTodayScheduleRollover();
  });
}

function schedulableWeekEntries(date) {
  return weekEntriesOnDate(date).filter((entry) => !entry.task.completed);
}

function startWeekSprint(date) {
  const entries = schedulableWeekEntries(date)
    .slice()
    .sort((a, b) => a.task.windowStartMinutes - b.task.windowStartMinutes || a.index - b.index);
  if (!entries.length) {
    showAppAlert('Schedule a task on this day before starting a sprint.', { title: 'Sprint' });
    return;
  }
  stopTimer();
  const archivedSprint = hasArchivableProgress();
  if (archivedSprint) archiveCurrentSession('abandoned');
  const keep = new Set(entries.filter((entry) => entry.store === 'queue').map((entry) => entry.task));
  const sprintTasks = entries.map((entry) => {
    if (entry.store === 'planned') {
      const session = getPlannedSession(entry.sessionId);
      const copy = toSessionTaskFromBraindump(entry.task, getSourceMetaFromSession(session));
      if (session) {
        const index = session.tasks.indexOf(entry.task);
        if (index >= 0) session.tasks.splice(index, 1);
      }
      return copy;
    }
    return toSessionTaskFromBraindump(entry.task, entry.task.sourceSessionId ? {
      sourceSessionId: entry.task.sourceSessionId,
      sourceSessionName: entry.task.sourceSessionName,
    } : null);
  });
  state.sessionTasks.forEach((task) => {
    if (keep.has(task) || task.freeTime || task.completed) return;
    parkQueueTask(task);
  });
  retainCompletedSchedule(
    state.sessionTasks.filter((task) => task.completed && !keep.has(task)),
    archivedSprint,
  );
  state.sessionTasks = sprintTasks;
  state.currentIndex = 0;
  resetSessionProgressState();
  clearSelection();
  state.designSprintEnabled = true;
  state.designSprintMode = true;
  updateDesignSprintToggleUi();
  closeWeekSprintModal();
  closeGanttChart({ skipSprintReturn: true });
  persist();
  beginFreshSession();
  requestAnimationFrame(() => {
    syncDesignSprintAfterLayout();
    openDesignSprintShortcutModal();
  });
}

function requestWeekSprint(date) {
  if (!isLabsFeatureEnabled('designSprints')) return;
  if (!schedulableWeekEntries(date).length) {
    showAppAlert('Schedule a task on this day before starting a sprint.', { title: 'Sprint' });
    return;
  }
  if (isDesignSprintFocus() || isSessionInProgress()) {
    ganttWeekSprintDate = date;
    const label = formatWeekdayLabel(date);
    if (ganttWeekSprintMessage) {
      ganttWeekSprintMessage.textContent = isDesignSprintFocus()
        ? `A sprint is already running. Replace it with ${label}?`
        : `A session is already in progress. Replace it with ${label}'s sprint?`;
    }
    ganttWeekSprintModal?.classList.remove('hidden');
    return;
  }
  startWeekSprint(date);
}

function confirmWeekSprintReplace() {
  const date = ganttWeekSprintDate;
  closeWeekSprintModal();
  if (date) startWeekSprint(date);
}

function onGanttWeekSprintClick(e) {
  const button = e.target.closest('[data-week-sprint]');
  if (!button) return;
  e.preventDefault();
  e.stopPropagation();
  requestWeekSprint(button.dataset.weekSprint);
}

function onGanttWeekSprintKeydown(e) {
  if (e.key !== 'Escape' || !ganttWeekSprintModal || ganttWeekSprintModal.classList.contains('hidden')) return;
  e.preventDefault();
  closeWeekSprintModal();
}

function onGanttUnscheduledClick(e) {
  if (isGanttWeekView()) return;
  const btn = e.target.closest('.gantt-place-btn');
  if (!btn) return;
  addGanttTask(Number(btn.dataset.taskIndex));
}

let calendarSubscriptions = [];
let calendarRange = { start: null, end: null };
let calendarSyncedAt = 0;
let calendarSyncing = false;
let calendarFormError = '';
const CALENDAR_REOPEN_SYNC_MS = 60 * 1000;

function schedulerCalendarNeedsSync() {
  if (!calendarSyncedAt || Date.now() - calendarSyncedAt >= CALENDAR_REOPEN_SYNC_MS) return true;
  return calendarWeekNeedsSync();
}

function calendarSubscriptionById(id) {
  return calendarSubscriptions.find((item) => item.id === id) || null;
}

function mergeCalendarSideEvents(existing, { activeIds, updates } = {}) {
  const list = Array.isArray(existing) ? existing : [];
  const active = new Set((Array.isArray(activeIds) ? activeIds : []).filter((id) => typeof id === 'string' && id));
  const changed = updates && typeof updates === 'object' ? updates : {};
  const overrides = new Map();
  list.forEach((event) => {
    if (!event?.subscriptionId || !event.ganttColorCustom || !event.id) return;
    if (typeof event.ganttColor !== 'string' || !event.ganttColor) return;
    overrides.set(event.id, event.ganttColor);
  });
  const kept = list.filter((event) => (
    event?.subscriptionId
    && active.has(event.subscriptionId)
    && !Object.prototype.hasOwnProperty.call(changed, event.subscriptionId)
  ));
  const incoming = [];
  active.forEach((id) => {
    if (!Object.prototype.hasOwnProperty.call(changed, id)) return;
    const events = Array.isArray(changed[id]) ? changed[id] : [];
    events.forEach((event) => {
      if (event?.subscriptionId !== id) return;
      if (!overrides.has(event.id)) {
        incoming.push(event);
        return;
      }
      incoming.push({
        ...event,
        ganttColor: overrides.get(event.id),
        ganttColorCustom: true,
      });
    });
  });
  const subscribedIds = new Set([...kept, ...incoming].map((event) => event && event.id).filter(Boolean));
  const manual = list.filter((event) => !event?.subscriptionId && !subscribedIds.has(event.id));
  return [...manual, ...kept, ...incoming];
}

function formatCalendarSyncTime(stamp) {
  if (!stamp) return '';
  const date = new Date(stamp);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function calendarStatusText(subscription) {
  if (subscription.lastError) return subscription.lastError;
  const time = formatCalendarSyncTime(subscription.lastSyncedAt);
  return time ? `Last synced ${time}` : 'Not synced yet';
}

function renderCalendarsModal() {
  if (!ganttCalendarsList) return;
  const hasCalendars = calendarSubscriptions.length > 0;
  ganttCalendarsEmpty?.classList.toggle('hidden', hasCalendars);
  ganttCalendarsList.innerHTML = calendarSubscriptions.map((subscription) => {
    const color = ganttColorValue(subscription.color || 'sky');
    const meta = calendarSyncing ? 'Syncing…' : calendarStatusText(subscription);
    const host = subscription.host ? `${subscription.host} · ` : '';
    return `
      <li class="gantt-calendars-item">
        <span class="gantt-calendars-swatch" style="--side-fill:${color};" aria-hidden="true"></span>
        <span class="gantt-calendars-name">${escapeHtml(subscription.name || 'Calendar')}</span>
        <button type="button" class="gantt-calendars-remove" data-calendar-remove="${escapeHtml(subscription.id)}">Remove</button>
        <span class="gantt-calendars-meta${subscription.lastError && !calendarSyncing ? ' gantt-calendars-meta--error' : ''}">${escapeHtml(`${host}${meta}`)}</span>
      </li>
    `;
  }).join('');
  if (ganttCalendarsStatus) {
    const formMessage = calendarSyncing ? 'Syncing…' : calendarFormError;
    ganttCalendarsStatus.textContent = formMessage;
    ganttCalendarsStatus.classList.toggle('schedule-api-status--error', !calendarSyncing && !!calendarFormError);
  }
  if (ganttCalendarsAddBtn) ganttCalendarsAddBtn.disabled = calendarSyncing;
  if (ganttCalendarsSyncBtn) {
    ganttCalendarsSyncBtn.disabled = calendarSyncing || !hasCalendars;
    ganttCalendarsSyncBtn.textContent = calendarSyncing ? 'Syncing…' : 'Sync now';
  }
  if (ganttCalendarsUrlInput) ganttCalendarsUrlInput.disabled = calendarSyncing;
  if (ganttCalendarsNameInput) ganttCalendarsNameInput.disabled = calendarSyncing;
}

function visibleCalendarRange() {
  if (!ganttTarget || !isGanttWeekView()) return {};
  if (ganttFocusToday) {
    const today = todayDateKey();
    return { visibleStart: today, visibleEnd: today };
  }
  ensureGanttWeekLoadedRange();
  return { visibleStart: ganttWeekLoadedStart, visibleEnd: ganttWeekLoadedEnd };
}

function calendarWeekNeedsSync() {
  if (!calendarRange.start || !calendarRange.end) return true;
  const range = visibleCalendarRange();
  if (!range.visibleStart || !range.visibleEnd) return true;
  return range.visibleStart < calendarRange.start || range.visibleEnd > calendarRange.end;
}

function applyCalendarSync(payload) {
  if (!payload || !Array.isArray(payload.subscriptions)) return;
  calendarSyncedAt = Date.now();
  calendarSubscriptions = payload.subscriptions;
  if (payload.rangeStart && payload.rangeEnd) {
    calendarRange = { start: payload.rangeStart, end: payload.rangeEnd };
  }
  const next = normalizeSideEvents(mergeCalendarSideEvents(state.sideEvents, {
    activeIds: Array.isArray(payload.activeIds) ? payload.activeIds : calendarSubscriptions.map((item) => item.id),
    updates: payload.updates && typeof payload.updates === 'object' ? payload.updates : {},
  }));
  const changed = JSON.stringify(next) !== JSON.stringify(state.sideEvents || []);
  state.sideEvents = next;
  renderCalendarsModal();
  if (!changed) return;
  persist({ skipUndoCheckpoint: true, skipBackupRotation: true });
  if (ganttTarget && ganttModal && !ganttModal.classList.contains('hidden')) renderGanttChart();
}

function requestCalendarSync() {
  if (!window.slashIt?.calendar?.sync) return Promise.resolve();
  calendarSyncing = true;
  renderCalendarsModal();
  return window.slashIt.calendar.sync(visibleCalendarRange()).then((result) => {
    calendarSyncing = false;
    applyCalendarSync(result);
    return result;
  }).catch(() => {
    calendarSyncing = false;
    calendarFormError = 'Sync failed.';
    renderCalendarsModal();
  });
}

async function addCalendarFromModal() {
  const url = ganttCalendarsUrlInput?.value.trim() || '';
  const name = ganttCalendarsNameInput?.value.trim() || '';
  if (!url) {
    calendarFormError = 'Add a calendar link.';
    renderCalendarsModal();
    return;
  }
  calendarSyncing = true;
  calendarFormError = '';
  renderCalendarsModal();
  try {
    const previousIds = new Set(calendarSubscriptions.map((item) => item.id));
    const result = await window.slashIt.calendar.add({
      url,
      name,
      ...visibleCalendarRange(),
    });
    calendarSyncing = false;
    const added = (result?.subscriptions || []).some((item) => !previousIds.has(item.id));
    if (added) {
      calendarFormError = '';
      if (ganttCalendarsUrlInput) ganttCalendarsUrlInput.value = '';
      if (ganttCalendarsNameInput) ganttCalendarsNameInput.value = '';
    } else if (!result?.ok) {
      calendarFormError = result?.error || 'Could not add the calendar.';
    }
    applyCalendarSync(result);
  } catch {
    calendarSyncing = false;
    calendarFormError = 'Could not add the calendar.';
    renderCalendarsModal();
  }
}

async function removeCalendarFromModal(id) {
  calendarSyncing = true;
  calendarFormError = '';
  renderCalendarsModal();
  try {
    const result = await window.slashIt.calendar.remove(id);
    calendarSyncing = false;
    if (!result?.ok) calendarFormError = result?.error || 'Could not remove the calendar.';
    applyCalendarSync(result);
  } catch {
    calendarSyncing = false;
    calendarFormError = 'Could not remove the calendar.';
    renderCalendarsModal();
  }
}

function setupGanttInteractions() {
  ganttChart?.addEventListener('pointerdown', onGanttPointerDown);
  ganttChart?.addEventListener('pointermove', updateSideEventHint);
  ganttChart?.addEventListener('pointerleave', hideSideEventHint);
  ganttChart?.addEventListener('dblclick', onGanttSegmentDblClick);
  ganttChart?.addEventListener('click', onGanttWeekSprintClick);
  ganttChart?.addEventListener('contextmenu', onGanttContextMenu);
  ganttUnscheduled?.addEventListener('click', onGanttUnscheduledClick);
  ganttUnscheduled?.addEventListener('pointerdown', onGanttChipPointerDown);
  ganttColorMenu?.addEventListener('click', onGanttColorMenuClick);
  bindGanttHexForm(ganttColorMenu, setGanttTaskColor);
  document.getElementById('gantt-custom-color')?.addEventListener('change', (event) => {
    const hex = normalizeGanttHex(event.target.value);
    if (!hex) return;
    if (event.target.dataset.target === 'side') {
      sideEventMenuId = event.target.dataset.sideId || null;
      setSideEventColor(hex);
      return;
    }
    const index = Number(event.target.dataset.taskIndex);
    if (!Number.isFinite(index)) return;
    ganttColorTaskIndex = index;
    setGanttTaskColor(hex);
  });
  ganttSideMenu?.addEventListener('click', onSideEventMenuClick);
  bindGanttHexForm(ganttSideMenu, setSideEventColor);
  sideEventHelpModal?.addEventListener('click', (event) => {
    if (event.target === sideEventHelpModal) closeSideEventHelp();
  });
  document.getElementById('side-event-help-ok')?.addEventListener('click', closeSideEventHelp);
  document.addEventListener('pointerdown', onGanttColorMenuDismiss, true);
  document.addEventListener('keydown', onGanttWeekSprintKeydown);
  ganttDoneBtn?.addEventListener('click', closeGanttChart);
  document.addEventListener('click', onWorkspaceTabClick);
  ganttViewDayBtn?.addEventListener('click', showGanttDay);
  ganttViewWeekBtn?.addEventListener('click', showGanttWeek);
  ganttWeekPrevBtn?.addEventListener('click', () => shiftGanttWeek(-scheduleDayCount()));
  ganttWeekNextBtn?.addEventListener('click', () => shiftGanttWeek(scheduleDayCount()));
  ganttWeekTodayBtn?.addEventListener('click', showGanttThisWeek);
  ganttWeekResetBtn?.addEventListener('click', resetGanttWeekWindow);
  ganttWeekFocusBtn?.addEventListener('click', toggleGanttFocusToday);
  ganttWeekDayCount?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-schedule-days]');
    if (!button) return;
    setScheduleDayCount(Number(button.dataset.scheduleDays));
  });
  ganttWeekStartDays?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-week-start]');
    if (!button) return;
    setWeekStartsOn(Number(button.dataset.weekStart));
  });
  ganttWeekShowDays?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-week-show]');
    if (!button) return;
    toggleHiddenWeekday(Number(button.dataset.weekShow));
  });
  ganttWeekSprintReplaceBtn?.addEventListener('click', confirmWeekSprintReplace);
  ganttWeekSprintCancelBtn?.addEventListener('click', closeWeekSprintModal);
  ganttWeekSprintModal?.addEventListener('click', (e) => {
    if (e.target === ganttWeekSprintModal) closeWeekSprintModal();
  });
  ganttWindowStartInput?.addEventListener('input', applyGanttWindowFromFields);
  ganttWindowEndInput?.addEventListener('input', applyGanttWindowFromFields);
  ganttWindowClearBtn?.addEventListener('click', clearGanttWindow);
  document.getElementById('gantt-window-close')?.addEventListener('click', () => {
    closeGanttWindowModal({ restoreFocus: true });
  });
  ganttWindowGearBtn?.addEventListener('click', toggleGanttWindowModal);
  ganttWindowModal?.addEventListener('click', (e) => {
    if (e.target === ganttWindowModal) closeGanttWindowModal({ restoreFocus: true });
  });
  ganttCalendarsAddBtn?.addEventListener('click', () => {
    void addCalendarFromModal();
  });
  ganttCalendarsSyncBtn?.addEventListener('click', () => {
    calendarFormError = '';
    void requestCalendarSync();
  });
  ganttCalendarsList?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-calendar-remove]');
    if (!button || calendarSyncing) return;
    void removeCalendarFromModal(button.dataset.calendarRemove);
  });
  ganttCalendarsUrlInput?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    void addCalendarFromModal();
  });
  ganttCalendarsNameInput?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    void addCalendarFromModal();
  });
  ganttModal?.addEventListener('click', (e) => {
    if (!ganttColorMenu.classList.contains('hidden')) return;
    if (e.target !== ganttModal) return;
    if (ganttSuppressBackdropClick) return;
    if (document.body.classList.contains('scheduler-open')) return;
    closeGanttChart();
  });
}

function renderSessionBillableButton(session, tutorialAnchor) {
  const enabled = !!session.hourlyRateEnabled;
  const label = `Billable settings for ${session.name}`;
  const tutorialAttr = tutorialAnchor ? ` data-tutorial="${tutorialAnchor}"` : '';
  return `
    <button
      type="button"
      class="session-billable-btn${enabled ? ' session-billable-btn--active' : ''}"
      data-session-id="${escapeHtml(session.id)}"
      ${tutorialAttr}
      title="${escapeHtml(label)}"
      aria-label="${escapeHtml(label)}"
    >$</button>
  `;
}

function sessionEstimatesExceedWindow(session) {
  if (!isLabsFeatureEnabled('scheduler')) return false;
  const windowMs = getSessionWindowDurationMs(session);
  if (!windowMs) return false;
  const totalMs = getPlannedSessionEstimateTotalMs(session.id);
  if (!totalMs) return false;
  return totalMs > windowMs;
}

function sessionWindowFitText(totalMs, windowMs) {
  if (!totalMs || !windowMs) return '';
  return `Tasks estimate ${formatLimitField(totalMs)}. This window is ${formatLimitField(windowMs)}.`;
}

function renderSessionEstimateBadge(session) {
  const totalMs = getPlannedSessionEstimateTotalMs(session.id);
  if (!totalMs) return '';
  const over = sessionEstimatesExceedWindow(session);
  const title = over
    ? sessionWindowFitText(totalMs, getSessionWindowDurationMs(session))
    : 'Total planned time from task estimates';
  const overClass = over ? ' session-estimate-badge--over' : '';
  return `<span class="session-estimate-badge${overClass}" title="${escapeHtml(title)}">${escapeHtml(formatLimitField(totalMs))}</span>`;
}

function renderSessionWindowControl(session) {
  const range = session.windowStartMinutes == null
    ? ''
    : `${formatClockMinutes(session.windowStartMinutes)}–${formatClockMinutes(session.windowEndMinutes)}`;
  if (range && hasPlannedSessionQueueTasks(session.id)) return '';
  if (!range) {
    const label = `Set a time window for ${session.name}`;
    return `
      <button
        type="button"
        class="session-window-btn"
        data-session-id="${escapeHtml(session.id)}"
        title="${escapeHtml(label)}"
        aria-label="${escapeHtml(label)}"
      >
        <svg class="session-window-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 7v10"/>
          <path d="M19 7v10"/>
          <path d="M5 12h14"/>
        </svg>
      </button>
    `;
  }

  const over = sessionEstimatesExceedWindow(session);
  const label = `Session window ${range}`;
  const title = over
    ? sessionWindowFitText(getPlannedSessionEstimateTotalMs(session.id), getSessionWindowDurationMs(session))
    : label;
  const overClass = over ? ' session-window-badge--over' : '';
  return `
    <button
      type="button"
      class="session-window-badge${overClass}"
      data-session-id="${escapeHtml(session.id)}"
      title="${escapeHtml(title)}"
      aria-label="${escapeHtml(label)}"
    >${escapeHtml(range)}</button>
  `;
}

function renderSessionEarningsBadge(session) {
  if (!hasPlannedSessionQueueTasks(session.id)) return '';
  const sessionBillable = !!(session.hourlyRateEnabled && session.hourlyRate);
  const taskBillable = state.sessionTasks.some((task) => (
    getTaskOwningSessionId(task) === session.id && isTaskBillable(task)
  ));
  if (!sessionBillable && !taskBillable) return '';
  const earnings = getPlannedSessionQueueEarnings(session.id);
  return `<span class="session-earnings-badge" title="Earnings from queued tasks">${escapeHtml(formatCurrency(earnings))}</span>`;
}

function confirmArchivePlannedSession() {
  if (!pendingArchiveSessionId) return;
  archivePlannedSession(pendingArchiveSessionId);
}

function getTasksForList(listId) {
  if (listId === 'session') return state.sessionTasks;
  if (isPlannedList(listId)) {
    const session = getPlannedSession(getPlannedSessionIdFromListId(listId));
    return session ? session.tasks : [];
  }
  return [];
}

function clearSelection() {
  state.selectedTasks.clear();
  state.lastSelected = null;
  updateSelectionClasses();
}

function selectOnly(task, listId) {
  state.selectedTasks.clear();
  state.selectedTasks.add(task);
  state.lastSelected = { task, listId };
  updateSelectionClasses();
}

function toggleSelection(task, listId) {
  if (state.selectedTasks.has(task)) {
    state.selectedTasks.delete(task);
  } else {
    state.selectedTasks.add(task);
  }
  state.lastSelected = { task, listId };
  updateSelectionClasses();
}

function getVisibleTasksInList(listId) {
  const tasks = getTasksForList(listId);
  if (listId === 'session') {
    return getSessionEditIndices().map((index) => tasks[index]);
  }
  return [...tasks];
}

function selectRange(task, listId) {
  if (!state.lastSelected || state.lastSelected.listId !== listId) {
    selectOnly(task, listId);
    return;
  }

  const visibleTasks = getVisibleTasksInList(listId);
  const anchorIndex = visibleTasks.indexOf(state.lastSelected.task);
  const clickIndex = visibleTasks.indexOf(task);

  if (anchorIndex === -1 || clickIndex === -1) {
    selectOnly(task, listId);
    return;
  }

  const start = Math.min(anchorIndex, clickIndex);
  const end = Math.max(anchorIndex, clickIndex);

  state.selectedTasks.clear();
  for (let i = start; i <= end; i++) {
    state.selectedTasks.add(visibleTasks[i]);
  }
  state.lastSelected = { task, listId };
  updateSelectionClasses();
}

function getSelectedTaskItems() {
  const items = [];
  getAllPlannedListIds().forEach((plannedListId) => {
    getTasksForList(plannedListId).forEach((task, index) => {
      if (state.selectedTasks.has(task)) items.push({ list: plannedListId, index, task });
    });
  });
  state.sessionTasks.forEach((task, index) => {
    if (state.selectedTasks.has(task)) items.push({ list: 'session', index, task });
  });
  return items;
}

function isTaskCompletable(listId, task) {
  if (!task || task.completed) return false;
  if (listId === 'session') return true;
  return isPlannedList(listId);
}

function getCompletableSelectedCount() {
  return getSelectedTaskItems().filter(({ list, task }) => isTaskCompletable(list, task)).length;
}

function isTaskUncompletable(listId, task) {
  if (!task || !task.completed || task.freeTime) return false;
  if (listId === 'session') return true;
  return isPlannedList(listId);
}

function getUncompletableSelectedCount() {
  return getSelectedTaskItems().filter(({ list, task }) => isTaskUncompletable(list, task)).length;
}

function updateSelectionClasses() {
  document.querySelectorAll('.task-item[data-list-id]').forEach((li) => {
    const listId = li.dataset.listId;
    const taskIndex = parseInt(li.dataset.taskIndex, 10);
    const task = getTasksForList(listId)[taskIndex];
    li.classList.toggle('selected', !!task && state.selectedTasks.has(task));
  });
}

function getDragItems(listId, taskIndex) {
  const task = getTasksForList(listId)[taskIndex];
  if (state.selectedTasks.size > 1 && state.selectedTasks.has(task)) {
    const items = [];
    getAllPlannedListIds().forEach((plannedListId) => {
      getTasksForList(plannedListId).forEach((t, index) => {
        if (state.selectedTasks.has(t)) items.push({ list: plannedListId, index });
      });
    });
    state.sessionTasks.forEach((t, index) => {
      if (state.selectedTasks.has(t)) items.push({ list: 'session', index });
    });
    return items;
  }
  return [{ list: listId, index: taskIndex }];
}

function encodeDragPayload(items) {
  if (items.length === 1) {
    return JSON.stringify({ list: items[0].list, index: items[0].index });
  }
  return JSON.stringify({ items });
}

function normalizeListId(listId) {
  if (listId === 'braindump') return listIdForSession(BRAINDUMP_SESSION_ID);
  return listId;
}

function decodeDragPayload(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.items) && parsed.items.length > 0) {
      const items = parsed.items.map((item) => ({
        list: normalizeListId(item.list),
        index: item.index,
      }));
      const valid = items.every(
        (item) => isValidListId(item.list) && Number.isInteger(item.index),
      );
      if (valid) return { items };
    }
    const listId = normalizeListId(parsed.list);
    if (isValidListId(listId) && Number.isInteger(parsed.index)) {
      return { items: [{ list: listId, index: parsed.index }] };
    }
  } catch {
    // ignore
  }
  return null;
}

let sessionReorderDragId = null;
let sessionDropIndicatorState = null;

function encodeSessionReorderPayload(sessionId) {
  return JSON.stringify({ type: 'session-reorder', sessionId });
}

function decodeSessionReorderPayload(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.type === 'session-reorder' && typeof parsed.sessionId === 'string') {
      return parsed.sessionId;
    }
  } catch {
    // ignore
  }
  return null;
}

function isSessionReorderDragActive() {
  return sessionReorderDragId != null;
}

function getPlannedSessionIndex(sessionId) {
  return state.plannedSessions.findIndex((session) => session.id === sessionId);
}

function movePlannedSession(sessionId, insertAt) {
  if (isReservedPlannedSession(sessionId)) return;
  const fromIndex = getPlannedSessionIndex(sessionId);
  if (fromIndex < 0) return;

  const session = state.plannedSessions[fromIndex];
  const isPinned = !!session.pinned;
  const groupStart = isPinned ? getFirstNonReservedPlannedIndex() : getFirstUnpinnedIndex();
  const groupEnd = isPinned ? getFirstUnpinnedIndex() : state.plannedSessions.length;

  let toIndex = Math.max(groupStart, Math.min(insertAt, groupEnd));
  if (fromIndex === toIndex) return;

  const [movedSession] = state.plannedSessions.splice(fromIndex, 1);
  if (fromIndex < toIndex) toIndex -= 1;
  state.plannedSessions.splice(toIndex, 0, movedSession);
  persist();
  renderEditView();
}

const MAX_UNDO_STACK = 50;
let undoStack = [];
let redoStack = [];
let lastUndoableSnapshot = null;
let isApplyingUndoRedo = false;
let deferredAttachmentDeletes = [];
let schedulerPlacementGesture = [];

function captureUndoSnapshot() {
  return {
    sessionTasks: structuredClone(state.sessionTasks),
    plannedSessions: structuredClone(plannedSessionsForSnapshot()),
    archivedPlannedSessions: structuredClone(state.archivedPlannedSessions),
    sessionHistory: structuredClone(state.sessionHistory),
    listTemplates: structuredClone(state.listTemplates),
    invoiceSettings: structuredClone(state.invoiceSettings),
    expandedSessionIds: expandedSessionIdsForSnapshot(),
    weekWindowStartMinutes: state.weekWindowStartMinutes,
    weekWindowEndMinutes: state.weekWindowEndMinutes,
    sideEvents: structuredClone((state.sideEvents || []).filter((event) => !event.subscriptionId)),
  };
}

function undoSnapshotsEqual(a, b) {
  if (!a || !b) return false;
  return JSON.stringify(a) === JSON.stringify(b);
}

function collectAttachmentIdsFromTask(task, ids) {
  normalizeTaskAttachments(task?.attachments).forEach((attachment) => {
    if (attachment?.id) ids.add(attachment.id);
  });
}

function collectAttachmentIdsFromSessions(sessions, ids) {
  (sessions || []).forEach((session) => {
    (session?.tasks || []).forEach((task) => collectAttachmentIdsFromTask(task, ids));
  });
}

function collectAttachmentIdsFromSnapshot(snapshot, ids) {
  if (!snapshot) return;
  (snapshot.sessionTasks || []).forEach((task) => collectAttachmentIdsFromTask(task, ids));
  collectAttachmentIdsFromSessions(snapshot.plannedSessions, ids);
  collectAttachmentIdsFromSessions(snapshot.archivedPlannedSessions, ids);
  (snapshot.listTemplates || []).forEach((template) => {
    (template?.tasks || []).forEach((task) => collectAttachmentIdsFromTask(task, ids));
  });
}

function collectReferencedAttachmentIds() {
  const ids = new Set();
  state.sessionTasks.forEach((task) => collectAttachmentIdsFromTask(task, ids));
  collectAttachmentIdsFromSessions(state.plannedSessions, ids);
  collectAttachmentIdsFromSessions(state.archivedPlannedSessions, ids);
  (state.listTemplates || []).forEach((template) => {
    (template?.tasks || []).forEach((task) => collectAttachmentIdsFromTask(task, ids));
  });
  collectAttachmentIdsFromSnapshot(lastUndoableSnapshot, ids);
  undoStack.forEach((snapshot) => collectAttachmentIdsFromSnapshot(snapshot, ids));
  redoStack.forEach((snapshot) => collectAttachmentIdsFromSnapshot(snapshot, ids));
  return ids;
}

function deferAttachmentCleanup(taskOrAttachments) {
  const attachments = Array.isArray(taskOrAttachments)
    ? taskOrAttachments
    : normalizeTaskAttachments(taskOrAttachments?.attachments);
  attachments.forEach((attachment) => {
    if (attachment?.id) deferredAttachmentDeletes.push(attachment);
  });
}

function purgeDeferredAttachments() {
  if (!deferredAttachmentDeletes.length) return;
  const referenced = collectReferencedAttachmentIds();
  const keep = [];
  const seen = new Set();
  deferredAttachmentDeletes.forEach((attachment) => {
    if (!attachment?.id || seen.has(attachment.id)) return;
    seen.add(attachment.id);
    if (referenced.has(attachment.id)) keep.push(attachment);
    else void window.slashIt?.removeTaskAttachmentFile?.(attachment);
  });
  deferredAttachmentDeletes = keep;
}

function resetUndoHistory() {
  undoStack = [];
  redoStack = [];
  lastUndoableSnapshot = captureUndoSnapshot();
  purgeDeferredAttachments();
}

function applyUndoSnapshot(snapshot) {
  state.sessionTasks = structuredClone(snapshot.sessionTasks);
  state.plannedSessions = structuredClone(snapshot.plannedSessions);
  state.archivedPlannedSessions = structuredClone(snapshot.archivedPlannedSessions || []);
  state.sessionHistory = structuredClone(snapshot.sessionHistory);
  state.listTemplates = structuredClone(snapshot.listTemplates);
  state.invoiceSettings = structuredClone(snapshot.invoiceSettings);
  state.expandedSessionIds = new Set(snapshot.expandedSessionIds);
  const weekWindow = normalizeSessionWindow({
    windowStartMinutes: snapshot.weekWindowStartMinutes,
    windowEndMinutes: snapshot.weekWindowEndMinutes,
  });
  state.weekWindowStartMinutes = weekWindow.windowStartMinutes;
  state.weekWindowEndMinutes = weekWindow.windowEndMinutes;
  const subscribed = (state.sideEvents || []).filter((event) => event.subscriptionId);
  state.sideEvents = [
    ...normalizeSideEvents(snapshot.sideEvents).filter((event) => !event.subscriptionId),
    ...subscribed,
  ];
  state.selectedTasks.clear();
  state.lastSelected = null;
  state.renamingSessionId = null;
  state.pendingNewSessionId = null;
  state.activeAddSessionIds.clear();
  state.addFocusSessionId = null;
  if (state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }
  if (state.focusTaskIndex >= state.sessionTasks.length || !state.sessionTasks[state.focusTaskIndex]) {
    state.focusTaskIndex = Math.max(0, getNextFocusTaskIndex());
  }
}

function findTaskDetailLocation(pending) {
  if (!pending) return null;
  const createdAt = pending.createdAt;
  const preferred = [];
  if (pending.listId) preferred.push(pending.listId);
  preferred.push('session', ...getAllPlannedListIds());
  const seen = new Set();
  for (const listId of preferred) {
    if (!listId || seen.has(listId)) continue;
    seen.add(listId);
    const tasks = getTasksForList(listId);
    if (!tasks) continue;
    if (typeof createdAt === 'number') {
      const taskIndex = tasks.findIndex((task) => task?.createdAt === createdAt);
      if (taskIndex >= 0) return { listId, taskIndex, task: tasks[taskIndex] };
    }
  }
  if (pending.listId != null && Number.isInteger(pending.taskIndex)) {
    const task = getTasksForList(pending.listId)?.[pending.taskIndex];
    if (task && (typeof createdAt !== 'number' || task.createdAt === createdAt)) {
      return { listId: pending.listId, taskIndex: pending.taskIndex, task };
    }
  }
  return null;
}

function fillTaskDetailModal(listId, taskIndex, { focus = false } = {}) {
  const task = getTasksForList(listId)?.[taskIndex];
  if (!task) return false;
  pendingTaskDetail = { listId, taskIndex, createdAt: task.createdAt };
  taskDetailSessionBadge.textContent = getTaskDetailSessionLabel(listId, task);
  taskDetailNameInput.value = task.text;
  taskDetailLimitInput.value = formatLimitField(task.limitMs);
  taskDetailNotesInput.value = task.notes || '';
  renderTaskDetailBillable(listId, task);
  renderTaskDetailSubtasks(task);
  renderTaskDetailAttachments(task);
  populateTaskDetailMoveSelect(listId);
  populateTaskDetailTemplateSelect();
  updateTaskDetailLinkPreviews(task.notes || '');
  if (focus) {
    requestAnimationFrame(() => {
      if (taskDetailModal.classList.contains('hidden')) return;
      taskDetailNameInput.focus();
    });
  }
  return true;
}

function syncTaskDetailAfterUndoRedo() {
  if (!isTaskDetailModalOpen() || !pendingTaskDetail) return;
  const found = findTaskDetailLocation(pendingTaskDetail);
  if (!found) {
    closeTaskDetailModal({ save: false });
    return;
  }
  fillTaskDetailModal(found.listId, found.taskIndex);
}

function refreshViewsAfterUndoRedo() {
  hideAllContextMenus();
  hideTemplateAutocomplete();
  if (state.mode === 'edit') {
    renderEditView();
  } else if (state.mode === 'focus') {
    renderFocusView();
  } else if (state.mode === 'done') {
    showDoneView();
  }
  if (historyModal && !historyModal.classList.contains('hidden')) {
    refreshHistoryModalPanels();
  }
  if (templatesModal && !templatesModal.classList.contains('hidden')) {
    renderTemplatesModal();
  }
  if (ganttTarget && ganttModal && !ganttModal.classList.contains('hidden')) {
    syncGanttTitle();
    syncGanttWindowControls();
    renderGanttChart();
  }
  syncTaskDetailAfterUndoRedo();
}

function undoLastAction() {
  if (undoStack.length === 0) return false;
  redoStack.push(captureUndoSnapshot());
  const previous = undoStack.pop();
  isApplyingUndoRedo = true;
  applyUndoSnapshot(previous);
  lastUndoableSnapshot = captureUndoSnapshot();
  isApplyingUndoRedo = false;
  persist({ skipUndoCheckpoint: true });
  refreshViewsAfterUndoRedo();
  return true;
}

function redoLastAction() {
  if (redoStack.length === 0) return false;
  undoStack.push(captureUndoSnapshot());
  const next = redoStack.pop();
  isApplyingUndoRedo = true;
  applyUndoSnapshot(next);
  lastUndoableSnapshot = captureUndoSnapshot();
  isApplyingUndoRedo = false;
  persist({ skipUndoCheckpoint: true });
  refreshViewsAfterUndoRedo();
  return true;
}

function isConfirmUndoBlocked() {
  if (!licenseModal.classList.contains('hidden') && !isAppLicensed()) return true;
  if (!clearSessionModal.classList.contains('hidden')) return true;
  if (!deleteSessionForeverModal.classList.contains('hidden')) return true;
  if (!archiveSessionModal.classList.contains('hidden')) return true;
  if (deleteHistoryModal && !deleteHistoryModal.classList.contains('hidden')) return true;
  if (deleteSessionFilterModal && !deleteSessionFilterModal.classList.contains('hidden')) return true;
  if (isOnboardingOpen()) return true;
  return false;
}

function isFormModalUndoBlocked() {
  if (!billableModal.classList.contains('hidden')) return true;
  if (!sessionWindowModal.classList.contains('hidden')) return true;
  if (!quickStartModal?.classList.contains('hidden')) return true;
  if (!completeTaskModal.classList.contains('hidden')) return true;
  if (!saveTemplateModal.classList.contains('hidden')) return true;
  if (!createSessionFilterModal?.classList.contains('hidden')) return true;
  return false;
}

function isUndoRedoShortcutBlocked() {
  if (isConfirmUndoBlocked() || isFormModalUndoBlocked()) return true;
  const ganttOpen = !!(ganttModal && !ganttModal.classList.contains('hidden'));
  if (state.mode !== 'edit' && !ganttOpen) return true;
  return false;
}

function focusedEditableElement() {
  const active = document.activeElement;
  if (!active) return null;
  if (active.isContentEditable) return active;
  if (active.matches?.('input, textarea')) return active;
  return null;
}

function addFormHasUncommittedText(active) {
  const form = active.closest?.('.session-add-task-form') || active.parentElement;
  const taskInput = form?.querySelector?.('.session-add-task-input');
  const limitInput = form?.querySelector?.('.session-add-limit-input');
  return !!(taskInput?.value.trim() || limitInput?.value.trim());
}

function ganttNamingFieldIsDirty(active) {
  if (ganttCreateDraft || sideEventDraft) return !!active.value.trim();
  if (ganttRenameTaskIndex != null) {
    const entry = ganttEntryByIndex(ganttRenameTaskIndex);
    return active.value.trim() !== String(entry?.task?.text || '').trim();
  }
  if (sideEventRenameId) {
    const event = sideEventById(sideEventRenameId);
    return active.value.trim() !== String(event?.text || '').trim();
  }
  return true;
}

function taskDetailFieldIsDirty(active) {
  const target = getTaskDetailTarget();
  if (!target) return !!String(active.value || '').trim();
  if (active === taskDetailNameInput) {
    return active.value.trim() !== String(target.task.text || '').trim();
  }
  if (active === taskDetailLimitInput) {
    return active.value.trim() !== formatLimitField(target.task.limitMs);
  }
  if (active === taskDetailBillableRateInput) {
    return active.value.trim() !== formatHourlyRateField(target.task.hourlyRate);
  }
  if (active === taskDetailNotesInput) {
    return active.value !== (target.task.notes || '');
  }
  if (active.matches?.('.task-detail-subtask-name')) {
    const id = active.closest('[data-subtask-id]')?.dataset.subtaskId;
    const item = target.task.subtasks?.find((subtask) => subtask?.id === id);
    return active.value.trim() !== String(item?.text || '').trim();
  }
  return true;
}

function focusedFieldHasUncommittedText() {
  const active = focusedEditableElement();
  if (!active) return false;
  if (active.isContentEditable) return true;
  if (active.matches?.('.session-add-task-input, .session-add-limit-input')) {
    return addFormHasUncommittedText(active);
  }
  if (active.matches?.('.gantt-create-input, .gantt-side-input')) {
    return ganttNamingFieldIsDirty(active);
  }
  if (isTaskDetailModalOpen() && active.closest?.('#task-detail-modal')) {
    return taskDetailFieldIsDirty(active);
  }
  if (active.matches?.('.task-text-input, .task-limit-input, .planned-session-name-input')) {
    return active.value !== (active.defaultValue ?? '');
  }
  return true;
}

function undoOpenSchedulerDrop() {
  if (!schedulerPlacementUndo.length) return false;
  restoreSchedulerPlacement(schedulerPlacementUndo.pop());
  if (ganttTarget) {
    syncGanttTitle();
    syncGanttWindowControls();
    renderGanttChart();
  }
  if (sprintSchedulerOpen && isDesignSprintFocus()) renderDesignSprintBar();
  else if (sprintSchedulerOpen && state.mode === 'focus') renderFocusView();
  persist({ skipUndoCheckpoint: true });
  return true;
}

function performAppUndo() {
  if (isShortcutRecording()) return false;
  if (focusedFieldHasUncommittedText()) {
    document.execCommand('undo');
    return false;
  }
  if (isUndoRedoShortcutBlocked()) return false;
  const ganttOpen = !!(ganttModal && !ganttModal.classList.contains('hidden'));
  if (ganttOpen && state.mode !== 'edit') return undoOpenSchedulerDrop();
  return undoLastAction();
}

function performAppRedo() {
  if (isShortcutRecording()) return false;
  if (focusedFieldHasUncommittedText()) {
    document.execCommand('redo');
    return false;
  }
  if (isUndoRedoShortcutBlocked()) return false;
  const ganttOpen = !!(ganttModal && !ganttModal.classList.contains('hidden'));
  if (ganttOpen && state.mode !== 'edit') return false;
  return redoLastAction();
}

function handleUndoRedoShortcuts(e) {
  if (isShortcutRecording()) return;
  const isUndo = matchesShortcut(e, 'undo');
  const isRedo = matchesShortcut(e, 'redo');
  if (!isUndo && !isRedo) return;
  if (focusedFieldHasUncommittedText()) return;
  if (isUndoRedoShortcutBlocked()) return;

  e.preventDefault();
  e.stopPropagation();
  if (isRedo) performAppRedo();
  else performAppUndo();
}

let lastPersistedLogo = null;
let lastTimerProgressSaveAt = 0;
let pomodoroWorkAnchorMs = null;
let pomodoroBreakAnchorMs = null;
const TIMER_PROGRESS_SAVE_MS = 10000;
let persistQueue = null;

function buildProgressPayload() {
  return {
    sessionTasks: state.sessionTasks,
    elapsedMs: state.elapsedMs,
    isRunning: state.isRunning,
    totalSessionMs: state.totalSessionMs,
    focusTaskIndex: state.focusTaskIndex,
    currentIndex: state.currentIndex,
    limitExpired: state.limitExpired,
    limitExpiredKind: state.limitExpiredKind,
    taskOvertimeMode: state.taskOvertimeMode,
    mode: state.mode,
    timerView: state.timerView,
    activeSessionRunId: state.activeSessionRunId,
    activeSessionStartedAt: state.activeSessionStartedAt,
    activeSessionName: state.activeSessionName,
    designSprintMode: !!state.designSprintMode,
    designSprintFullscreen: !!state.designSprintFullscreen,
    designSprintShowTime: !!state.designSprintShowTime,
    designSprintShowBigTimer: !!state.designSprintShowBigTimer,
    designSprintShowLeft: !!state.designSprintShowLeft,
    designSprintShowClock: !!state.designSprintShowClock,
    designSprintShowPomodoro: !!state.designSprintShowPomodoro,
    designSprintShowProgress: !!state.designSprintShowProgress,
    designSprintShowColors: !!state.designSprintShowColors,
    designSprintEdge: normalizeDesignSprintEdge(state.designSprintEdge),
    designSprintLabelsInline: !!state.designSprintLabelsInline,
    pomodoroWorkMs: state.pomodoroWorkMs,
    pomodoroOnBreak: !!state.pomodoroOnBreak,
    pomodoroBreakElapsedMs: state.pomodoroBreakElapsedMs,
  };
}

function invoiceSettingsForPersist() {
  const invoiceSettings = { ...state.invoiceSettings };
  const logo = typeof invoiceSettings.logoDataUrl === 'string' ? invoiceSettings.logoDataUrl : '';
  if (lastPersistedLogo !== null && logo === lastPersistedLogo) {
    delete invoiceSettings.logoDataUrl;
    return invoiceSettings;
  }
  lastPersistedLogo = logo;
  return invoiceSettings;
}

function buildPersistPayload() {
  return {
    sessionTasks: state.sessionTasks,
    plannedSessions: plannedSessionsForSnapshot(),
    archivedPlannedSessions: state.archivedPlannedSessions,
    expandedSessionIds: expandedSessionIdsForSnapshot(),
    activeSessionName: state.activeSessionName,
    totalSessionMs: state.totalSessionMs,
    timerView: state.timerView,
    limitExpiredKind: state.limitExpiredKind,
    taskOvertimeMode: state.taskOvertimeMode,
    currentIndex: state.currentIndex,
    focusTaskIndex: state.focusTaskIndex,
    elapsedMs: state.elapsedMs,
    isRunning: state.isRunning,
    limitExpired: state.limitExpired,
    mode: state.mode,
    designSprintMode: !!state.designSprintMode,
    designSprintEnabled: !!state.designSprintEnabled,
    designSprintFullscreen: !!state.designSprintFullscreen,
    designSprintShowTime: !!state.designSprintShowTime,
    designSprintShowBigTimer: !!state.designSprintShowBigTimer,
    designSprintShowLeft: !!state.designSprintShowLeft,
    designSprintShowClock: !!state.designSprintShowClock,
    designSprintShowPomodoro: !!state.designSprintShowPomodoro,
    designSprintShowProgress: !!state.designSprintShowProgress,
    designSprintShowColors: !!state.designSprintShowColors,
    designSprintEdge: normalizeDesignSprintEdge(state.designSprintEdge),
    designSprintLabelsInline: !!state.designSprintLabelsInline,
    designSprintShortcutHintDismissed: !!state.designSprintShortcutHintDismissed,
    pomodoro: normalizePomodoroSettings(state.pomodoro),
    pomodoroWorkMs: state.pomodoroWorkMs,
    pomodoroOnBreak: !!state.pomodoroOnBreak,
    pomodoroBreakElapsedMs: state.pomodoroBreakElapsedMs,
    timerBarSize: state.timerBarSize === 'hidden' ? 'hidden' : state.timerBarSize,
    timerBarSizeBeforeHide: state.timerBarSizeBeforeHide,
    timerBarSizeBeforeFullscreen: normalizeTimerBarSize(state.timerBarSizeBeforeFullscreen),
    focusPosition: state.focusPosition,
    focusPositionCustomized: state.focusPositionCustomized,
    sessionHistory: state.sessionHistory,
    activeSessionRunId: state.activeSessionRunId,
    activeSessionStartedAt: state.activeSessionStartedAt,
    listTemplates: state.listTemplates,
    soundEffectsEnabled: window.slashItSounds.isEnabled(),
    invoiceSettings: invoiceSettingsForPersist(),
    lastSeenWhatsNewVersion: state.lastSeenWhatsNewVersion,
    lastLaunchedAppVersion: state.lastLaunchedAppVersion,
    onboardingCompleted: !!state.onboardingCompleted,
    sessionListFilter: state.sessionListFilter,
    sessionListFilters: state.sessionListFilters,
    pinnedSessionListFilters: state.pinnedSessionListFilters,
    weekWindowStartMinutes: state.weekWindowStartMinutes,
    weekWindowEndMinutes: state.weekWindowEndMinutes,
    weekStartsOn: normalizeWeekStartsOn(state.weekStartsOn),
    hiddenWeekdays: normalizeHiddenWeekdays(state.hiddenWeekdays),
    scheduleDayCount: scheduleDayCount(),
    recentGanttColors: normalizeRecentGanttColors(state.recentGanttColors),
    sideEvents: normalizeSideEvents(state.sideEvents),
    labsFeatures: state.labsFeatures,
    scheduleApiUrl: typeof state.scheduleApiUrl === 'string' ? state.scheduleApiUrl.trim() : '',
    scheduleApiUnlocked: !!state.scheduleApiUnlocked,
    quickStartRateSettings: state.quickStartRateSettings,
  };
}

function commitPersist(options) {
  if (persistQueue) {
    const queue = persistQueue;
    persistQueue = null;
    const promise = commitPersist({
      skipBackupRotation: !!options.skipBackupRotation && queue.skipBackupRotation,
      progressOnly: !!options.progressOnly && queue.progressOnly,
    });
    promise.then(queue.resolve, queue.reject);
    return promise;
  }

  lastTimerProgressSaveAt = Date.now();
  const progressOnly = !!options.progressOnly;
  return window.slashIt.saveData(progressOnly ? buildProgressPayload() : buildPersistPayload(), {
    rotateBackups: !options.skipBackupRotation,
    progressOnly,
  });
}

function enqueuePersist(options = {}) {
  if (!persistQueue) {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    persistQueue = {
      progressOnly: true,
      skipBackupRotation: true,
      promise,
      resolve,
      reject,
    };
    queueMicrotask(() => {
      const queue = persistQueue;
      if (!queue) return;
      persistQueue = null;
      commitPersist({
        skipBackupRotation: queue.skipBackupRotation,
        progressOnly: queue.progressOnly,
      }).then(queue.resolve, queue.reject);
    });
  }

  if (!options.progressOnly) persistQueue.progressOnly = false;
  if (!options.skipBackupRotation) persistQueue.skipBackupRotation = false;
  return persistQueue.promise;
}

function persist(options = {}) {
  saveCurrentTaskProgress();
  const shouldCheckpoint = !options.skipUndoCheckpoint
    && !isApplyingUndoRedo
    && !isInitializing
    && state.mode === 'edit';
  if (shouldCheckpoint) {
    const currentUndoable = captureUndoSnapshot();
    if (lastUndoableSnapshot && !undoSnapshotsEqual(lastUndoableSnapshot, currentUndoable)) {
      if (options.schedulerDrop) lastUndoableSnapshot.schedulerDrop = true;
      undoStack.push(lastUndoableSnapshot);
      if (undoStack.length > MAX_UNDO_STACK) undoStack.shift();
      redoStack = [];
      purgeDeferredAttachments();
    }
    lastUndoableSnapshot = currentUndoable;
    return commitPersist({ ...options, progressOnly: false });
  }
  return enqueuePersist(options);
}

function maybePersistRunningTimer() {
  if (!state.isRunning || isInitializing) return;
  if (Date.now() - lastTimerProgressSaveAt < TIMER_PROGRESS_SAVE_MS) return;
  persist({ skipUndoCheckpoint: true, skipBackupRotation: true, progressOnly: true });
}

function normalizeInvoiceSettings(settings) {
  const source = settings && typeof settings === 'object' ? settings : {};
  return {
    name: typeof source.name === 'string' ? source.name.trim() : '',
    logoDataUrl: typeof source.logoDataUrl === 'string' && source.logoDataUrl.startsWith('data:image/')
      ? source.logoDataUrl
      : '',
    businessName: typeof source.businessName === 'string' ? source.businessName.trim() : '',
    email: typeof source.email === 'string' ? source.email.trim() : '',
    address: typeof source.address === 'string' ? source.address.trim() : '',
    defaultHourlyRate: parseHourlyRate(source.defaultHourlyRate),
    defaultBillableRoundMinutes: normalizeBillableRoundMinutes(source.defaultBillableRoundMinutes),
    defaultBillableRoundScope: normalizeBillableRoundScope(source.defaultBillableRoundScope),
  };
}

function getProfileBillableDefaults() {
  const settings = normalizeInvoiceSettings(state.invoiceSettings);
  return {
    rate: settings.defaultHourlyRate,
    roundMinutes: settings.defaultBillableRoundMinutes,
    roundScope: settings.defaultBillableRoundScope,
  };
}

function applyProfileBillableDefaults(target) {
  if (!target) return;
  const defaults = getProfileBillableDefaults();
  const hadRate = parseHourlyRate(target.hourlyRate) > 0;
  if (!hadRate && defaults.rate > 0) {
    target.hourlyRate = defaults.rate;
    target.billableRoundMinutes = defaults.roundMinutes;
    target.billableRoundScope = defaults.roundScope;
  }
}

function showView(mode) {
  if (state.mode === 'focus' && mode !== 'focus') {
    saveCurrentTaskProgress();
  }
  state.mode = mode;
  document.body.classList.toggle('mode-focus', mode === 'focus');
  document.body.classList.toggle('mode-edit', mode === 'edit');
  document.body.classList.toggle('mode-done', mode === 'done');
  editView.classList.toggle('hidden', mode !== 'edit');
  focusView.classList.toggle('hidden', mode !== 'focus');
  doneView.classList.toggle('hidden', mode !== 'done');

  if (mode !== 'focus') {
    if (sprintSchedulerOpen) {
      sprintSchedulerOpen = false;
      document.body.classList.remove('design-sprint-scheduler-open');
      if (ganttModal && !ganttModal.classList.contains('hidden')) {
        closeGanttChart({ skipSprintReturn: true, immediate: true });
      }
    }
    state.designSprintFullscreen = false;
    document.body.classList.remove('design-sprint-fullscreen');
    closeDesignSprintFullscreenOptions();
    cancelFocusDimensionsUpdate();
    clearTimerBarHideTimeout();
    dismissTimerBarHideNotice();
    setTimerBarHideShortcut(false);
    syncDesignSprintPauseBorder();
    if (state.timerBarSize === 'hidden') {
      state.timerBarSize = state.timerBarSizeBeforeHide || 'normal';
      window.slashIt.showFocusWindow();
    }
    applyTimerBarSizeClass();
    window.slashIt.setWindowMode(mode);
    closeSessionDrawer({ immediate: true });
    updateFullscreenTaskPanel();
    syncDesignSprintInteraction();
  } else {
    if (isDesignSprintFocus()) {
      clearTimerBarHideTimeout();
      dismissTimerBarHideNotice();
      setTimerBarHideShortcut(false);
      if (state.timerBarSize === 'hidden') {
        state.timerBarSize = state.timerBarSizeBeforeHide || 'normal';
      }
    }
    applyTimerBarSizeClass();
    applyDesignSprintPresentation();
    updateTimerBarControlLabels();
    window.slashIt.setWindowMode(mode, getFocusWindowModeOptions());
    if (isDesignSprintFocus()) {
      void window.slashIt.showFocusWindow();
    }
    if (!isDesignSprintFocus() && state.timerBarSize === 'hidden') {
      dismissTimerBarHideNotice();
      window.slashIt.hideFocusWindow();
      setTimerBarHideShortcut(true);
      clearTimerBarHideTimeout();
      timerBarHideTimeout = setTimeout(restoreTimerBarFromHide, TIMER_BAR_HIDE_DURATION_MS);
    } else {
      scheduleFocusDimensionsUpdate();
    }
  }
  if (!isInitializing) persist();
}

function getIncompleteTasks() {
  return state.sessionTasks.filter((t) => !t.completed);
}

function getSessionIncompleteIndices() {
  return state.sessionTasks.reduce((acc, task, index) => {
    if (!task.completed) acc.push(index);
    return acc;
  }, []);
}

function getSessionEditIndices() {
  const incomplete = [];
  const completed = [];
  state.sessionTasks.forEach((task, index) => {
    if (task.freeTime) return;
    if (task.completed) completed.push(index);
    else incomplete.push(index);
  });
  return [...incomplete, ...completed];
}

function getFirstCompletedIndex() {
  return state.sessionTasks.findIndex((task) => task.completed);
}

function getSessionActiveInsertIndex() {
  const firstCompleted = getFirstCompletedIndex();
  return firstCompleted === -1 ? state.sessionTasks.length : firstCompleted;
}

function getCompletedCount() {
  return state.sessionTasks.filter((t) => t.completed).length;
}

function getIncompleteCount() {
  return state.sessionTasks.filter((t) => !t.completed).length;
}

function clearAllSkippedFlags() {
  state.sessionTasks.forEach((task) => {
    task.skipped = false;
  });
}

function getNextFocusTaskIndex({ excludeIndex = -1 } = {}) {
  for (let i = 0; i < state.sessionTasks.length; i++) {
    const task = state.sessionTasks[i];
    if (!task.completed && !task.skipped && i !== excludeIndex) return i;
  }
  for (let i = 0; i < state.sessionTasks.length; i++) {
    const task = state.sessionTasks[i];
    if (!task.completed && task.skipped && i !== excludeIndex) return i;
  }
  return -1;
}

function getFocusTaskIndex() {
  const task = state.sessionTasks[state.focusTaskIndex];
  if (task && !task.completed) return state.focusTaskIndex;
  const next = getNextFocusTaskIndex();
  if (next >= 0) state.focusTaskIndex = next;
  return next;
}

function getCurrentTask() {
  const index = getFocusTaskIndex();
  return index >= 0 ? state.sessionTasks[index] : null;
}

function updateSkipButtonState() {
  if (!skipBtn) return;
  if (isPomodoroBreakActive()) {
    skipBtn.disabled = false;
    skipBtn.title = 'End break';
    skipBtn.setAttribute('aria-label', 'End break');
    return;
  }
  skipBtn.disabled = getIncompleteCount() <= 1;
  skipBtn.title = 'Skip task';
  skipBtn.setAttribute('aria-label', 'Skip task');
}

function getSessionElapsedMs() {
  return state.totalSessionMs + state.elapsedMs;
}

function isSessionInProgress() {
  if (getCompletedCount() > 0) return true;
  return state.sessionTasks.some((task) => !task.completed && task.elapsedMs > 0);
}

function isSessionReadyToComplete() {
  return getSessionIncompleteIndices().length === 0
    && getCompletedCount() > 0
    && isSessionInProgress();
}

function resetSessionProgressState() {
  state.totalSessionMs = 0;
  state.elapsedMs = 0;
  state.focusTaskIndex = 0;
  state.activeSessionName = null;
  state.activeSessionRunId = null;
  state.activeSessionStartedAt = null;
  resetPomodoroRuntime();
}

function ensureActiveSessionRun(forceNew = false) {
  if (forceNew || !state.activeSessionRunId) {
    state.activeSessionRunId = crypto.randomUUID();
    state.activeSessionStartedAt = Date.now();
  } else if (!state.activeSessionStartedAt) {
    state.activeSessionStartedAt = Date.now();
  }
}

function hasArchivableProgress() {
  if (isSessionInProgress()) return true;
  if (state.totalSessionMs > 0) return true;
  return state.sessionTasks.some((task) => task.completed);
}

function getTaskArchiveStatus(task) {
  if (task.completed) return 'completed';
  if (task.skipped) return 'skipped';
  return 'incomplete';
}

function getArchiveTotalMs() {
  saveCurrentTaskProgress();
  let total = state.totalSessionMs;
  state.sessionTasks.forEach((task) => {
    if (task.historyRecorded && task.durationMs) {
      total -= task.durationMs;
    }
    if (!task.completed && task.elapsedMs > 0) {
      total += task.elapsedMs;
    }
  });
  return Math.max(0, total);
}

function buildHistoryTaskEntry(task, durationMs) {
  const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
  const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(task, sessionId);
  const entry = {
    text: task.text,
    status: 'completed',
    durationMs: durationMs ?? null,
    limitMs: task.limitMs ?? null,
    sourceSessionId: sessionId,
  };
  if (task.sourceSessionName) {
    entry.sourceSessionName = task.sourceSessionName;
  }
  if (enabled && rate) {
    entry.hourlyRateEnabled = true;
    entry.hourlyRate = rate;
    entry.billableRoundMinutes = roundMinutes;
    entry.billableRoundScope = roundScope;
    if (roundScope === 'task' && durationMs) {
      entry.billableDurationMs = task.billableDurationMs
        ?? roundUpBillableMs(durationMs, roundMinutes);
      entry.earnings = calculateBillableEarningsFromMs(entry.billableDurationMs, rate);
    } else {
      entry.earnings = calculateBillableEarnings(durationMs, rate, roundMinutes);
    }
  }
  return entry;
}

function recordDashboardTaskToHistory(taskData) {
  const {
    text,
    limitMs,
    sourceSessionId,
    sourceSessionName,
    durationMs,
    billableDurationMs,
    hourlyRateEnabled,
    hourlyRate,
    billableRoundMinutes,
    billableRoundScope,
  } = taskData;
  const sessionId = sourceSessionId || BRAINDUMP_SESSION_ID;
  const taskForRates = {
    sourceSessionId: sessionId,
    hourlyRateEnabled,
    hourlyRate,
    billableRoundMinutes,
    billableRoundScope,
  };
  const { enabled, rate } = getTaskRateSettings(taskForRates, sessionId);
  if (!enabled || !rate) return null;

  const historyTask = buildHistoryTaskEntry(
    {
      text,
      limitMs,
      sourceSessionId: sessionId,
      sourceSessionName,
      billableDurationMs,
      hourlyRateEnabled,
      hourlyRate,
      billableRoundMinutes,
      billableRoundScope,
    },
    durationMs,
  );

  const session = getPlannedSession(sessionId);
  const entry = normalizeSessionHistoryEntry({
    id: crypto.randomUUID(),
    runId: crypto.randomUUID(),
    sourceSessionId: sessionId,
    name: session?.name || sourceSessionName || 'Braindump',
    startedAt: Date.now(),
    endedAt: Date.now(),
    status: 'completed',
    totalMs: durationMs || 0,
    completedCount: 1,
    totalCount: 1,
    billable: true,
    tasks: [historyTask],
  });

  state.sessionHistory.unshift(entry);
  if (state.sessionHistory.length > SESSION_HISTORY_MAX) {
    state.sessionHistory.length = SESSION_HISTORY_MAX;
  }
  return entry;
}

function scheduledWindowTiming(task) {
  const date = parseDateKey(task?.scheduledDate) || parseDateKey(todayDateKey());
  const startMinutes = Number.isFinite(task?.windowStartMinutes) ? task.windowStartMinutes : 0;
  const durationMs = task?.limitMs > 0 ? task.limitMs : 0;
  const startedAt = date.getTime() + startMinutes * 60000;
  return { startedAt, endedAt: startedAt + durationMs, durationMs };
}

function recordScheduledCompletionHistory(task, source = {}) {
  if (!task || task.historyRecorded || !taskIsScheduled(task)) return null;
  const sessionId = source.sessionId || task.sourceSessionId || BRAINDUMP_SESSION_ID;
  const session = getPlannedSession(sessionId);
  const sessionName = source.sessionName || task.sourceSessionName || session?.name || 'Session';
  const { startedAt, endedAt, durationMs } = scheduledWindowTiming(task);
  if (!(durationMs > 0)) return null;
  const historyTask = buildHistoryTaskEntry(
    {
      text: task.text,
      limitMs: task.limitMs,
      sourceSessionId: sessionId,
      sourceSessionName: sessionName,
      hourlyRateEnabled: task.hourlyRateEnabled,
      hourlyRate: task.hourlyRate,
      billableRoundMinutes: task.billableRoundMinutes,
      billableRoundScope: task.billableRoundScope,
      billableDurationMs: task.billableDurationMs,
    },
    durationMs,
  );
  const entry = normalizeSessionHistoryEntry({
    id: crypto.randomUUID(),
    runId: crypto.randomUUID(),
    sourceSessionId: sessionId,
    name: session?.name || sessionName,
    startedAt,
    endedAt,
    status: 'completed',
    totalMs: durationMs,
    completedCount: 1,
    totalCount: 1,
    billable: !!(historyTask.hourlyRateEnabled && historyTask.hourlyRate),
    tasks: [historyTask],
  });
  state.sessionHistory.unshift(entry);
  if (state.sessionHistory.length > SESSION_HISTORY_MAX) {
    state.sessionHistory.length = SESSION_HISTORY_MAX;
  }
  task.historyRecorded = true;
  if (!(task.durationMs > 0)) task.durationMs = durationMs;
  if (historyTask.billableDurationMs != null) task.billableDurationMs = historyTask.billableDurationMs;
  if (historyModal && !historyModal.classList.contains('hidden')) refreshHistoryModalPanels();
  return entry;
}

function applyCompleteTask(listId, taskIndex, durationMs) {
  if (listId === 'session') {
    const task = state.sessionTasks[taskIndex];
    if (!task || task.completed) return false;

    task.completed = true;
    task.durationMs = durationMs;
    task.elapsedMs = 0;
    task.taskOvertimeMode = false;
    task.skipped = false;

    const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(task);
    if (enabled && rate && roundScope === 'task' && roundMinutes && durationMs) {
      task.billableDurationMs = roundUpBillableMs(durationMs, roundMinutes);
    }

    if (isSessionInProgress()) {
      if (durationMs) {
        state.totalSessionMs += durationMs;
      }
      if (taskIndex === state.focusTaskIndex) {
        state.focusTaskIndex = getNextFocusTaskIndex();
      }
    }

    if (taskIsScheduled(task)) {
      recordScheduledCompletionHistory(task);
    } else if (enabled && rate) {
      recordDashboardTaskToHistory({
        text: task.text,
        limitMs: task.limitMs,
        sourceSessionId: task.sourceSessionId,
        sourceSessionName: task.sourceSessionName,
        durationMs,
        billableDurationMs: task.billableDurationMs,
        hourlyRateEnabled: task.hourlyRateEnabled,
        hourlyRate: task.hourlyRate,
        billableRoundMinutes: task.billableRoundMinutes,
        billableRoundScope: task.billableRoundScope,
      });
      task.historyRecorded = true;
    }

    return true;
  }

  if (isPlannedList(listId)) {
    const sessionId = getPlannedSessionIdFromListId(listId);
    const session = getPlannedSession(sessionId);
    if (!session) return false;

    const task = session.tasks[taskIndex];
    if (!task || task.completed) return false;

    if (taskIsScheduled(task)) {
      task.completed = true;
      task.durationMs = durationMs || task.limitMs;
      task.skipped = false;
      recordScheduledCompletionHistory(task, {
        sessionId,
        sessionName: session.name,
      });
      return true;
    }

    const taskData = {
      text: task.text,
      limitMs: task.limitMs,
      sourceSessionId: sessionId,
      sourceSessionName: session.name,
      durationMs,
      billableDurationMs: null,
      hourlyRateEnabled: task.hourlyRateEnabled,
      hourlyRate: task.hourlyRate,
      billableRoundMinutes: task.billableRoundMinutes,
      billableRoundScope: task.billableRoundScope,
    };

    const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(task, sessionId);
    if (enabled && rate && roundScope === 'task' && roundMinutes && durationMs) {
      taskData.billableDurationMs = roundUpBillableMs(durationMs, roundMinutes);
    }

    state.selectedTasks.delete(task);
    session.tasks.splice(taskIndex, 1);

    if (enabled && rate) {
      recordDashboardTaskToHistory(taskData);
    }

    return true;
  }

  return false;
}

function getAutoCompleteDurationMs(listId, task) {
  if (listId === 'session' && task.elapsedMs > 0) return task.elapsedMs;
  return null;
}

function completeSelectedTasks() {
  const items = getSelectedTaskItems().filter(({ list, task }) => isTaskCompletable(list, task));
  if (items.length === 0) return;

  const plannedItems = items.filter(({ list }) => isPlannedList(list));
  const sessionItems = items.filter(({ list }) => list === 'session');

  const indicesByList = {};
  plannedItems.forEach(({ list, index }) => {
    if (!indicesByList[list]) indicesByList[list] = [];
    indicesByList[list].push(index);
  });

  let completedCount = 0;
  Object.keys(indicesByList).forEach((listId) => {
    indicesByList[listId].sort((a, b) => b - a).forEach((index) => {
      const task = getTasksForList(listId)[index];
      if (applyCompleteTask(listId, index, getAutoCompleteDurationMs(listId, task))) {
        completedCount += 1;
      }
    });
  });

  sessionItems.forEach(({ list, index, task }) => {
    if (applyCompleteTask(list, index, getAutoCompleteDurationMs(list, task))) {
      completedCount += 1;
    }
  });

  if (completedCount === 0) return;

  clearSelection();
  persist();
  renderEditView();
  refreshDrawerIfOpen();
  playCompleteSound();
}

function completeTaskFromDashboard(listId, taskIndex, durationMs) {
  if (!applyCompleteTask(listId, taskIndex, durationMs)) return;

  persist();
  renderEditView();
  refreshDrawerIfOpen();
  playCompleteSound();
}

function applyUncompleteTask(listId, taskIndex) {
  const tasks = getTasksForList(listId);
  const task = tasks?.[taskIndex];
  if (!isTaskUncompletable(listId, task)) return false;

  if (listId === 'session' && isSessionInProgress() && task.durationMs) {
    state.totalSessionMs = Math.max(0, state.totalSessionMs - task.durationMs);
  }

  task.completed = false;
  task.elapsedMs = 0;
  task.skipped = false;
  task.taskOvertimeMode = false;
  delete task.durationMs;
  delete task.historyRecorded;
  delete task.billableDurationMs;
  return true;
}

function uncompleteSelectedTasks() {
  const items = getSelectedTaskItems().filter(({ list, task }) => isTaskUncompletable(list, task));
  if (!items.length) return;

  const indicesByList = {};
  items.forEach(({ list, index }) => {
    if (!indicesByList[list]) indicesByList[list] = [];
    indicesByList[list].push(index);
  });

  let changed = 0;
  Object.keys(indicesByList).forEach((listId) => {
    indicesByList[listId].sort((a, b) => b - a).forEach((index) => {
      if (applyUncompleteTask(listId, index)) changed += 1;
    });
  });
  if (!changed) return;

  clearSelection();
  persist();
  renderEditView();
  refreshDrawerIfOpen();
  if (ganttTarget && ganttModal && !ganttModal.classList.contains('hidden')) {
    renderGanttChart();
  }
}

function uncompleteTaskFromDashboard(listId, taskIndex) {
  if (!applyUncompleteTask(listId, taskIndex)) return;
  persist();
  renderEditView();
  refreshDrawerIfOpen();
  if (ganttTarget && ganttModal && !ganttModal.classList.contains('hidden')) {
    renderGanttChart();
  }
}

function getTaskDetailSessionLabel(listId, task) {
  if (listId === 'session') {
    return task.sourceSessionName ? `Session: ${task.sourceSessionName}` : 'Queue';
  }
  const sessionId = getPlannedSessionIdFromListId(listId);
  const session = getPlannedSession(sessionId);
  return `Session: ${session?.name || 'Session'}`;
}

const TASK_URL_REGEX = /\bhttps?:\/\/[^\s<>"']+/gi;

function matchTaskUrls(text) {
  if (!text) return [];
  const matches = text.match(TASK_URL_REGEX) || [];
  TASK_URL_REGEX.lastIndex = 0;
  return [...new Set(matches.map((url) => url.replace(/[),.!?;:]+$/, '')))];
}

function extractUrlsFromText(text) {
  return matchTaskUrls(text);
}

function formatTaskDetailSelectLabel(text) {
  return (text || '').toUpperCase();
}

function getTaskDetailMoveOptions(currentListId) {
  const options = state.plannedSessions.filter((session) => (
    !isSessionSavedForLater(session) || listIdForSession(session.id) === currentListId
  )).map((session) => ({
    value: listIdForSession(session.id),
    label: formatTaskDetailSelectLabel(session.name),
  }));
  options.push({ value: 'session', label: 'QUEUE' });
  taskDetailMoveListId = currentListId;
  return options;
}

function getTaskDetailTemplateOptions() {
  return state.listTemplates.map((template) => ({
    value: template.id,
    label: formatTaskDetailSelectLabel(template.name),
  }));
}

function renderTaskDetailSelectMenu(menuEl, options, selectedValue) {
  menuEl.innerHTML = options.map((item) => {
    const isSelected = selectedValue === item.value;
    return `
      <button
        type="button"
        class="task-detail-select-option${isSelected ? ' task-detail-select-option--selected' : ''}"
        role="option"
        aria-selected="${isSelected}"
        data-value="${escapeHtml(item.value)}"
      >
        <span class="task-detail-select-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="task-detail-select-option-label">${escapeHtml(item.label)}</span>
      </button>
    `;
  }).join('');
}

function getTaskDetailMoveLabel(listId) {
  if (listId === 'session') return 'QUEUE';
  const sessionId = getPlannedSessionIdFromListId(listId);
  const session = getPlannedSession(sessionId);
  return formatTaskDetailSelectLabel(session?.name || 'Session');
}

function updateTaskDetailMoveTriggerLabel() {
  taskDetailMoveValue.textContent = getTaskDetailMoveLabel(taskDetailMoveListId);
}

function updateTaskDetailTemplateTriggerLabel() {
  if (!taskDetailTemplateId) {
    taskDetailTemplateValue.textContent = state.listTemplates.length
      ? 'CHOOSE A TEMPLATE'
      : 'NO TEMPLATES YET';
    return;
  }
  const template = state.listTemplates.find((item) => item.id === taskDetailTemplateId);
  taskDetailTemplateValue.textContent = formatTaskDetailSelectLabel(template?.name || 'Template');
}

function resetTaskDetailSelectMenuStyles(menuEl) {
  if (!menuEl) return;
  menuEl.style.top = '';
  menuEl.style.left = '';
  menuEl.style.width = '';
  menuEl.style.maxHeight = '';
  menuEl.style.transform = '';
}

function positionTaskDetailSelectMenu(triggerEl, menuEl) {
  const gap = 4;
  const edgePadding = 8;
  const rect = triggerEl.getBoundingClientRect();
  const defaultMax = parseFloat(getComputedStyle(menuEl).maxHeight) || 220;

  menuEl.style.width = `${rect.width}px`;
  menuEl.style.left = `${rect.left}px`;
  menuEl.style.transform = '';

  const naturalHeight = menuEl.scrollHeight;
  const spaceBelow = window.innerHeight - rect.bottom - gap - edgePadding;
  const spaceAbove = rect.top - gap - edgePadding;

  let openAbove = false;
  let maxHeight = Math.min(defaultMax, spaceBelow);
  if (naturalHeight > spaceBelow && spaceAbove > spaceBelow) {
    openAbove = true;
    maxHeight = Math.min(defaultMax, spaceAbove);
  } else if (naturalHeight > spaceBelow) {
    maxHeight = spaceBelow;
  }

  menuEl.style.maxHeight = `${Math.max(maxHeight, 96)}px`;

  if (openAbove) {
    menuEl.style.top = `${rect.top - gap}px`;
    menuEl.style.transform = 'translateY(-100%)';
    return;
  }

  menuEl.style.top = `${rect.bottom + gap}px`;
}

function closeTaskDetailMoveMenu() {
  if (!taskDetailMoveMenu || !taskDetailMoveTrigger) return;
  taskDetailMoveMenu.classList.add('hidden');
  taskDetailMoveTrigger.setAttribute('aria-expanded', 'false');
  taskDetailMoveMenuOpen = false;
  resetTaskDetailSelectMenuStyles(taskDetailMoveMenu);
  document.removeEventListener('click', handleTaskDetailMoveOutsideClick, true);
}

function openTaskDetailMoveMenu() {
  if (!taskDetailMoveMenu || !taskDetailMoveTrigger || !pendingTaskDetail) return;
  closeTaskDetailTemplateMenu();
  closeTaskDetailOverflowMenu();
  const options = getTaskDetailMoveOptions(pendingTaskDetail.listId);
  renderTaskDetailSelectMenu(taskDetailMoveMenu, options, taskDetailMoveListId);
  taskDetailMoveMenu.classList.remove('hidden');
  positionTaskDetailSelectMenu(taskDetailMoveTrigger, taskDetailMoveMenu);
  taskDetailMoveTrigger.setAttribute('aria-expanded', 'true');
  taskDetailMoveMenuOpen = true;
  requestAnimationFrame(() => {
    document.addEventListener('click', handleTaskDetailMoveOutsideClick, true);
  });
}

function handleTaskDetailMoveOutsideClick(event) {
  if (taskDetailMoveSelectWrap?.contains(event.target)) return;
  if (taskDetailMoveMenu?.contains(event.target)) return;
  closeTaskDetailMoveMenu();
}

function handleTaskDetailMoveTriggerClick(event) {
  event.stopPropagation();
  if (taskDetailMoveMenuOpen) {
    closeTaskDetailMoveMenu();
    return;
  }
  openTaskDetailMoveMenu();
}

function handleTaskDetailMoveOptionClick(event) {
  const option = event.target.closest('.task-detail-select-option');
  if (!option) return;
  event.stopPropagation();
  taskDetailMoveListId = option.getAttribute('data-value') || '';
  closeTaskDetailMoveMenu();
  updateTaskDetailMoveTriggerLabel();
}

function closeTaskDetailTemplateMenu() {
  if (!taskDetailTemplateMenu || !taskDetailTemplateTrigger) return;
  taskDetailTemplateMenu.classList.add('hidden');
  taskDetailTemplateTrigger.setAttribute('aria-expanded', 'false');
  taskDetailTemplateMenuOpen = false;
  resetTaskDetailSelectMenuStyles(taskDetailTemplateMenu);
  document.removeEventListener('click', handleTaskDetailTemplateOutsideClick, true);
}

function openTaskDetailTemplateMenu() {
  if (!taskDetailTemplateMenu || !taskDetailTemplateTrigger) return;
  if (!state.listTemplates.length) return;
  closeTaskDetailMoveMenu();
  closeTaskDetailOverflowMenu();
  const options = getTaskDetailTemplateOptions();
  renderTaskDetailSelectMenu(taskDetailTemplateMenu, options, taskDetailTemplateId);
  taskDetailTemplateMenu.classList.remove('hidden');
  positionTaskDetailSelectMenu(taskDetailTemplateTrigger, taskDetailTemplateMenu);
  taskDetailTemplateTrigger.setAttribute('aria-expanded', 'true');
  taskDetailTemplateMenuOpen = true;
  requestAnimationFrame(() => {
    document.addEventListener('click', handleTaskDetailTemplateOutsideClick, true);
  });
}

function handleTaskDetailTemplateOutsideClick(event) {
  if (taskDetailTemplateSelectWrap?.contains(event.target)) return;
  if (taskDetailTemplateMenu?.contains(event.target)) return;
  closeTaskDetailTemplateMenu();
}

function handleTaskDetailTemplateTriggerClick(event) {
  event.stopPropagation();
  if (!state.listTemplates.length) return;
  if (taskDetailTemplateMenuOpen) {
    closeTaskDetailTemplateMenu();
    return;
  }
  openTaskDetailTemplateMenu();
}

function handleTaskDetailTemplateOptionClick(event) {
  const option = event.target.closest('.task-detail-select-option');
  if (!option) return;
  event.stopPropagation();
  taskDetailTemplateId = option.getAttribute('data-value') || '';
  closeTaskDetailTemplateMenu();
  updateTaskDetailTemplateTriggerLabel();
}

function closeTaskDetailOverflowMenu() {
  if (!taskDetailOverflowMenu || !taskDetailMenuBtn) return;
  taskDetailOverflowMenu.classList.add('hidden');
  taskDetailMenuBtn.setAttribute('aria-expanded', 'false');
  taskDetailOverflowMenuOpen = false;
  document.removeEventListener('click', handleTaskDetailOverflowOutsideClick, true);
}

function openTaskDetailOverflowMenu() {
  if (!taskDetailOverflowMenu || !taskDetailMenuBtn) return;
  closeTaskDetailMoveMenu();
  closeTaskDetailTemplateMenu();
  taskDetailOverflowMenu.classList.remove('hidden');
  taskDetailMenuBtn.setAttribute('aria-expanded', 'true');
  taskDetailOverflowMenuOpen = true;
  requestAnimationFrame(() => {
    document.addEventListener('click', handleTaskDetailOverflowOutsideClick, true);
  });
}

function handleTaskDetailOverflowOutsideClick(event) {
  if (taskDetailMenuBtn?.contains(event.target) || taskDetailOverflowMenu?.contains(event.target)) return;
  closeTaskDetailOverflowMenu();
}

function handleTaskDetailMenuBtnClick(event) {
  event.stopPropagation();
  if (taskDetailOverflowMenuOpen) {
    closeTaskDetailOverflowMenu();
    return;
  }
  openTaskDetailOverflowMenu();
}

function closeTaskDetailSubtaskMenus() {
  taskDetailSubtasksList?.querySelectorAll('.task-detail-subtask-menu').forEach((menu) => {
    menu.classList.add('hidden');
  });
  taskDetailSubtasksList?.querySelectorAll('.task-detail-subtask-more').forEach((button) => {
    button.setAttribute('aria-expanded', 'false');
  });
}

function taskDetailSubtaskMenuIsOpen() {
  return !!taskDetailSubtasksList?.querySelector('.task-detail-subtask-menu:not(.hidden)');
}

function closeAllTaskDetailMenus() {
  closeTaskDetailMoveMenu();
  closeTaskDetailTemplateMenu();
  closeTaskDetailOverflowMenu();
  closeTaskDetailSubtaskMenus();
}

function populateTaskDetailMoveSelect(listId) {
  taskDetailMoveListId = listId;
  updateTaskDetailMoveTriggerLabel();
  taskDetailMoveTrigger.disabled = false;
}

function populateTaskDetailTemplateSelect() {
  taskDetailTemplateId = '';
  updateTaskDetailTemplateTriggerLabel();
  const hasTemplates = state.listTemplates.length > 0;
  taskDetailAddTemplateBtn.disabled = !hasTemplates;
  taskDetailTemplateTrigger.disabled = !hasTemplates;
}

function getTaskDetailTarget() {
  if (!pendingTaskDetail) return null;
  const { listId, taskIndex } = pendingTaskDetail;
  const task = getTasksForList(listId)[taskIndex];
  if (!task) return null;
  return { listId, taskIndex, task };
}

function renderTaskDetailAttachments(task) {
  taskDetailAttachmentsList.innerHTML = '';
  const attachments = normalizeTaskAttachments(task.attachments);
  attachments.forEach((attachment) => {
    const li = document.createElement('li');
    li.className = 'task-detail-attachment-item';
    li.innerHTML = `
      <span class="task-detail-attachment-name" title="${escapeHtml(attachment.name)}">${escapeHtml(attachment.name)}</span>
      <button class="task-detail-attachment-btn task-detail-attachment-open-btn" type="button">Open</button>
      <button class="task-detail-attachment-btn task-detail-attachment-btn--danger task-detail-attachment-remove-btn" type="button">Remove</button>
    `;
    li.querySelector('.task-detail-attachment-open-btn').addEventListener('click', async () => {
      const result = await window.slashIt.openTaskAttachment(attachment);
      if (result?.error) showAppAlert(result.error, { title: 'Open failed' });
    });
    li.querySelector('.task-detail-attachment-remove-btn').addEventListener('click', async () => {
      await removeTaskAttachmentFromTask(task, attachment);
      renderTaskDetailAttachments(task);
    });
    taskDetailAttachmentsList.appendChild(li);
  });
}

async function removeTaskAttachmentFromTask(task, attachment) {
  if (!task.attachments?.length) return;
  task.attachments = task.attachments.filter((item) => item.id !== attachment.id);
  if (task.attachments.length === 0) delete task.attachments;
  deferAttachmentCleanup([attachment]);
  persist();
}

async function cleanupTaskAttachments(task) {
  const attachments = normalizeTaskAttachments(task?.attachments);
  if (!attachments.length) return;
  await Promise.all(attachments.map((attachment) => window.slashIt.removeTaskAttachmentFile(attachment)));
}

function renderTaskDetailLinkPreviewCard(preview) {
  if (preview.error) {
    const card = document.createElement('div');
    card.className = 'task-detail-link-preview task-detail-link-preview--error';
    card.innerHTML = `
      <div class="task-detail-link-preview-body">
        <div class="task-detail-link-preview-title">${escapeHtml(preview.url)}</div>
        <div class="task-detail-link-preview-description">Preview unavailable</div>
      </div>
    `;
    return card;
  }

  const card = document.createElement('a');
  card.className = 'task-detail-link-preview';
  card.href = preview.url;
  card.addEventListener('click', (e) => {
    e.preventDefault();
    window.slashIt.openExternalUrl(preview.url);
  });

  const imageHtml = preview.image
    ? `<img class="task-detail-link-preview-image" src="${escapeHtml(preview.image)}" alt="" />`
    : '';
  card.innerHTML = `
    ${imageHtml}
    <div class="task-detail-link-preview-body">
      <div class="task-detail-link-preview-title">${escapeHtml(preview.title || preview.url)}</div>
      ${preview.description ? `<div class="task-detail-link-preview-description">${escapeHtml(preview.description)}</div>` : ''}
      <div class="task-detail-link-preview-url">${escapeHtml(preview.url)}</div>
    </div>
  `;
  return card;
}

async function updateTaskDetailLinkPreviews(notes) {
  const urls = extractUrlsFromText(notes);
  const requestId = ++taskDetailLinkPreviewRequestId;
  taskDetailLinkPreviews.innerHTML = '';

  if (!urls.length) return;

  const previews = await Promise.all(urls.map((url) => window.slashIt.fetchLinkPreview(url)));
  if (requestId !== taskDetailLinkPreviewRequestId) return;

  previews.forEach((preview) => {
    taskDetailLinkPreviews.appendChild(renderTaskDetailLinkPreviewCard(preview));
  });
}

function insertTextAtCursor(el, text) {
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  el.value = `${el.value.slice(0, start)}${text}${el.value.slice(end)}`;
  const caret = start + text.length;
  if (typeof el.setSelectionRange === 'function') {
    el.setSelectionRange(caret, caret);
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function wireTaskDetailTextInput(el) {
  el.addEventListener('paste', (e) => {
    const text = e.clipboardData?.getData('text/plain');
    if (!text) return;
    e.preventDefault();
    insertTextAtCursor(el, text);
  });
}

function scheduleTaskDetailLinkPreviews() {
  if (taskDetailLinkPreviewTimer) clearTimeout(taskDetailLinkPreviewTimer);
  taskDetailLinkPreviewTimer = setTimeout(() => {
    taskDetailLinkPreviewTimer = null;
    updateTaskDetailLinkPreviews(taskDetailNotesInput.value);
  }, 500);
}

function applyTaskDetailModalChanges({ persistChanges = true } = {}) {
  const target = getTaskDetailTarget();
  if (!target) return;
  const { listId, taskIndex, task } = target;
  const title = taskDetailNameInput.value.trim();
  if (!title) return;

  const parsed = parseTaskInput(title, taskDetailLimitInput.value.trim());
  task.text = parsed.text;
  applyTaskEstimate(task, parsed.limitMs, sessionForTaskPlacement(listId, task));
  task.notes = taskDetailNotesInput.value;
  if (!task.notes) delete task.notes;
  pruneTaskSubtasks(task);
  applyTaskDetailBillableChanges(listId, task);

  if (!persistChanges) return;
  persist();
  renderEditView();
}

function pruneTaskSubtasks(task) {
  if (!task) return;
  const subtasks = normalizeSubtasks(task.subtasks);
  if (subtasks.length) task.subtasks = subtasks;
  else delete task.subtasks;
}

function commitTaskSubtasks(task) {
  pruneTaskSubtasks(task);
  persist();
  renderEditView();
  refreshGanttChartIfIdle();
}

function moveSubtaskForDoneState(task, item) {
  if (!task || !Array.isArray(task.subtasks) || !item) return;
  const index = task.subtasks.indexOf(item);
  if (index < 0) return;
  task.subtasks.splice(index, 1);
  if (item.done) {
    task.subtasks.push(item);
    return;
  }
  const firstDone = task.subtasks.findIndex((subtask) => subtask && subtask.done);
  const insertAt = firstDone < 0 ? task.subtasks.length : firstDone;
  task.subtasks.splice(insertAt, 0, item);
}

function taskDetailSubtaskRows(task) {
  if (!Array.isArray(task?.subtasks)) return [];
  return task.subtasks.filter((item) => item && typeof item === 'object' && item.id);
}

function renderTaskDetailSubtasks(task) {
  if (!taskDetailSubtasksList) return;
  const subtasks = taskDetailSubtaskRows(task);
  taskDetailSubtasksList.innerHTML = subtasks.map((item) => `
    <li class="task-detail-subtask${item.done ? ' task-detail-subtask--done' : ''}" data-subtask-id="${escapeHtml(item.id)}">
      <button type="button" class="task-detail-subtask-grip" draggable="true" aria-label="Reorder subtask" title="Drag to reorder">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/>
          <circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/>
          <circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>
        </svg>
      </button>
      <button type="button" class="task-detail-subtask-check" aria-pressed="${item.done ? 'true' : 'false'}" aria-label="${item.done ? 'Mark subtask not done' : 'Mark subtask done'}">${item.done ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>' : ''}</button>
      <input class="task-detail-subtask-name" type="text" value="${escapeHtml(item.text || '')}" placeholder="Subtask description" aria-label="Subtask name" />
      <button type="button" class="task-detail-subtask-more" aria-label="Subtask actions" aria-haspopup="menu" aria-expanded="false">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="5" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="12" cy="19" r="1.75"/>
        </svg>
      </button>
      <div class="task-context-menu task-detail-subtask-menu hidden" role="menu">
        <button type="button" class="task-context-menu-item task-context-menu-item--danger" data-subtask-delete role="menuitem">
          <svg class="context-menu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
          </svg>
          <span>Delete</span>
        </button>
      </div>
    </li>
  `).join('');
}

function focusTaskDetailSubtask(id) {
  const input = taskDetailSubtasksList?.querySelector(`[data-subtask-id="${CSS.escape(id)}"] .task-detail-subtask-name`);
  input?.focus();
  input?.select();
}

let subtaskEnterAdvance = false;

function insertTaskDetailSubtaskAfter(task, afterId) {
  if (!Array.isArray(task?.subtasks)) return;
  const index = task.subtasks.findIndex((item) => item?.id === afterId);
  if (index < 0) return;
  const id = crypto.randomUUID();
  task.subtasks.splice(index + 1, 0, { id, text: '', done: false });
  renderTaskDetailSubtasks(task);
  focusTaskDetailSubtask(id);
}

function openTaskDetailSubtaskMenu(button) {
  const menu = button?.parentElement?.querySelector('.task-detail-subtask-menu');
  const wasOpen = menu && !menu.classList.contains('hidden');
  closeAllTaskDetailMenus();
  if (!menu || wasOpen) return;
  menu.classList.remove('hidden');
  button.setAttribute('aria-expanded', 'true');
  const rect = button.getBoundingClientRect();
  const width = menu.offsetWidth;
  let left = rect.right - width;
  if (left < 8) left = 8;
  menu.style.top = `${rect.bottom + 4}px`;
  menu.style.left = `${left}px`;
}

function getTaskDetailSessionId(listId, task) {
  if (isPlannedList(listId)) return getPlannedSessionIdFromListId(listId);
  return getTaskOwningSessionId(task);
}

function renderTaskDetailBillable(listId, task) {
  if (!taskDetailBillableBtn) return;
  const sessionId = getTaskDetailSessionId(listId, task);
  const sessionActive = sessionBillableIsActive(sessionId);
  const taskActive = !!task?.hourlyRateEnabled;
  const active = sessionActive || taskActive;
  taskDetailBillableBtn.classList.toggle('session-billable-btn--active', active);
  taskDetailBillableBtn.title = sessionActive
    ? 'Billed through the session'
    : (taskActive ? 'Billable settings' : 'Make billable');
  taskDetailBillableBtn.setAttribute('aria-label', taskDetailBillableBtn.title);
  taskDetailBillableBtn.setAttribute('aria-pressed', active ? 'true' : 'false');

  const showOptions = !sessionActive && taskActive;
  taskDetailBillableOptions?.classList.toggle('hidden', !showOptions);
  if (!showOptions) return;

  if (taskDetailBillableRateInput) {
    taskDetailBillableRateInput.value = formatHourlyRateField(task.hourlyRate);
  }
  const roundMinutes = normalizeBillableRoundMinutes(task.billableRoundMinutes);
  taskDetailBillableRoundOptions?.querySelectorAll('.billable-round-option').forEach((btn) => {
    const value = btn.dataset.roundMinutes;
    const isSelected = value === ''
      ? roundMinutes == null
      : Number(value) === roundMinutes;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-option--selected', isSelected);
  });
  const showRoundScope = roundMinutes != null;
  taskDetailBillableRoundScopeRow?.classList.toggle('hidden', !showRoundScope);
  const roundScope = normalizeBillableRoundScope(task.billableRoundScope);
  taskDetailBillableRoundScopeOptions?.querySelectorAll('.billable-round-scope-option').forEach((btn) => {
    const isSelected = btn.dataset.roundScope === roundScope;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-scope-option--selected', isSelected);
  });
}

function applyTaskDetailBillableChanges(listId, task) {
  if (!task) return;
  const sessionId = getTaskDetailSessionId(listId, task);
  if (sessionBillableIsActive(sessionId) || !task.hourlyRateEnabled) return;
  if (taskDetailBillableRateInput) {
    task.hourlyRate = parseHourlyRate(taskDetailBillableRateInput.value);
  }
}

function taskDetailBillableReadyToClose() {
  const target = getTaskDetailTarget();
  if (!target) return true;
  const { listId, task } = target;
  const sessionId = getTaskDetailSessionId(listId, task);
  if (sessionBillableIsActive(sessionId) || !task.hourlyRateEnabled) return true;
  const rate = parseHourlyRate(taskDetailBillableRateInput?.value);
  if (rate > 0) return true;
  showAppAlert('Enter an hourly rate to track billable time.', { title: 'Hourly rate required' });
  requestAnimationFrame(() => {
    taskDetailBillableRateInput?.focus();
    taskDetailBillableRateInput?.select();
  });
  return false;
}

function seedTaskBillableDefaults(task) {
  applyProfileBillableDefaults(task);
  if (task.hourlyRate == null) {
    const fallback = parseHourlyRate(state.quickStartRateSettings?.hourlyRate);
    if (fallback) task.hourlyRate = fallback;
  }
  if (task.billableRoundMinutes == null && state.quickStartRateSettings?.billableRoundMinutes != null) {
    task.billableRoundMinutes = normalizeBillableRoundMinutes(state.quickStartRateSettings.billableRoundMinutes);
  }
  if (!task.billableRoundScope) {
    task.billableRoundScope = normalizeBillableRoundScope(state.quickStartRateSettings?.billableRoundScope);
  }
}

function handleTaskDetailBillableClick() {
  const target = getTaskDetailTarget();
  if (!target) return;
  const { listId, task } = target;
  const sessionId = getTaskDetailSessionId(listId, task);
  if (sessionBillableIsActive(sessionId)) {
    showAppAlert('This task is billed through the session.', { title: 'Billed through session' });
    return;
  }

  applyTaskDetailBillableChanges(listId, task);
  if (task.hourlyRateEnabled) {
    task.hourlyRateEnabled = false;
  } else {
    task.hourlyRateEnabled = true;
    seedTaskBillableDefaults(task);
  }
  persist();
  renderTaskDetailBillable(listId, task);
  refreshGanttChartIfIdle();
  if (task.hourlyRateEnabled) {
    requestAnimationFrame(() => {
      taskDetailBillableRateInput?.focus();
      taskDetailBillableRateInput?.select();
    });
  }
}

function setTaskDetailBillableRoundMinutes(roundMinutes) {
  const target = getTaskDetailTarget();
  if (!target?.task?.hourlyRateEnabled) return;
  applyTaskDetailBillableChanges(target.listId, target.task);
  target.task.billableRoundMinutes = normalizeBillableRoundMinutes(roundMinutes);
  persist();
  renderTaskDetailBillable(target.listId, target.task);
}

function setTaskDetailBillableRoundScope(roundScope) {
  const target = getTaskDetailTarget();
  if (!target?.task?.hourlyRateEnabled) return;
  applyTaskDetailBillableChanges(target.listId, target.task);
  target.task.billableRoundScope = normalizeBillableRoundScope(roundScope);
  persist();
  renderTaskDetailBillable(target.listId, target.task);
}

function openTaskDetailModal(listId, taskIndex) {
  const task = getTasksForList(listId)[taskIndex];
  if (!task) return;

  hideTaskContextMenu();
  hideTemplateAutocomplete();
  closeAllTaskDetailMenus();
  taskDetailModal.classList.remove('hidden');
  fillTaskDetailModal(listId, taskIndex, { focus: true });
}

function refreshGanttChartIfIdle() {
  if (!ganttTarget || !ganttChart || !ganttModal || ganttModal.classList.contains('hidden')) return;
  if (ganttScreenClosing || ganttDrag || ganttCreateDraft || ganttRenameTaskIndex != null || ganttSwapAnimating) return;
  renderGanttChart();
}

function closeTaskDetailModal({ save = true } = {}) {
  if (save && !taskDetailBillableReadyToClose()) return;
  if (taskDetailLinkPreviewTimer) {
    clearTimeout(taskDetailLinkPreviewTimer);
    taskDetailLinkPreviewTimer = null;
  }
  taskDetailLinkPreviewRequestId += 1;
  closeAllTaskDetailMenus();
  const openedOverScheduler = taskDetailModal.classList.contains('task-detail-modal--over-scheduler');
  if (save) applyTaskDetailModalChanges();
  taskDetailModal.classList.add('hidden');
  taskDetailModal.classList.remove('task-detail-modal--over-scheduler');
  pendingTaskDetail = null;
  taskDetailLinkPreviews.innerHTML = '';
  if (openedOverScheduler) setTimeout(refreshGanttChartIfIdle, 0);
}

async function addTaskDetailAttachments() {
  const target = getTaskDetailTarget();
  if (!target) return;
  const { task } = target;
  const result = await window.slashIt.pickTaskAttachments();
  if (result.canceled) return;
  if (result.error) {
    showAppAlert(result.error, { title: 'Attachment failed' });
    return;
  }
  if (!result.attachments?.length) return;
  if (!task.attachments) task.attachments = [];
  task.attachments.push(...result.attachments.map(normalizeTaskAttachment).filter(Boolean));
  persist();
  renderTaskDetailAttachments(task);
}

async function duplicateTaskWithAttachments(listId, taskIndex) {
  if (isTaskDetailModalOpen()) applyTaskDetailModalChanges({ persistChanges: false });
  const tasks = getTasksForList(listId);
  const task = tasks[taskIndex];
  if (!task) return;

  const copy = withoutCompletionFields(listId === 'session'
    ? normalizeSessionTask({ ...task, createdAt: Date.now(), ganttColor: null })
    : normalizeBraindumpTask({ ...task, createdAt: Date.now(), ganttColor: null }));

  if (copy.attachments?.length) {
    const result = await window.slashIt.copyTaskAttachments(copy.attachments);
    if (result.attachments?.length) copy.attachments = result.attachments;
    else delete copy.attachments;
  }

  tasks.splice(taskIndex + 1, 0, copy);
  persist();
  renderEditView();
  return taskIndex + 1;
}

async function removeTaskWithAttachments(listId, index) {
  const task = getTasksForList(listId)[index];
  if (task) {
    deferAttachmentCleanup(task);
    state.selectedTasks.delete(task);
  }
  getTasksForList(listId).splice(index, 1);
  if (listId === 'session' && state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }
  persist();
  renderEditView();
  refreshGanttChartIfIdle();
}

async function appendTaskToListTemplate(templateId, task) {
  const template = state.listTemplates.find((item) => item.id === templateId);
  if (!template) return false;

  applyTaskDetailModalChanges();
  const target = getTaskDetailTarget();
  const sourceTask = target?.task || task;
  const templateTask = withoutCompletionFields(normalizeBraindumpTask(sourceTask));

  if (templateTask.attachments?.length) {
    const result = await window.slashIt.copyAttachmentsForTemplate(templateTask.attachments);
    if (result.attachments?.length) templateTask.attachments = result.attachments;
    else delete templateTask.attachments;
  }

  template.tasks.push(templateTask);
  template.updatedAt = Date.now();
  persist();
  if (!templatesModal.classList.contains('hidden')) renderTemplatesModal();
  return true;
}

async function buildTemplateTasksFromPending(tasks) {
  return Promise.all(tasks.map(async (task) => {
    const normalized = withoutCompletionFields(normalizeBraindumpTask(task));
    if (!normalized.attachments?.length) return normalized;
    const result = await window.slashIt.copyAttachmentsForTemplate(normalized.attachments);
    if (result.attachments?.length) normalized.attachments = result.attachments;
    else delete normalized.attachments;
    return normalized;
  }));
}

function openCompleteTaskModal(listId, taskIndex) {
  const tasks = getTasksForList(listId);
  const task = tasks[taskIndex];
  if (!task || task.completed) return;

  pendingCompleteTask = { listId, taskIndex };
  completeTaskNameEl.textContent = task.text;
  completeTaskDurationInput.value = (listId === 'session' && task.elapsedMs > 0)
    ? formatLimitField(task.elapsedMs)
    : '';
  completeTaskModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    completeTaskDurationInput.focus();
    completeTaskDurationInput.select();
  });
}

function closeCompleteTaskModal() {
  completeTaskModal.classList.add('hidden');
  pendingCompleteTask = null;
  completeTaskDurationInput.value = '';
}

function confirmCompleteTaskModal() {
  if (!pendingCompleteTask) return;
  const { listId, taskIndex } = pendingCompleteTask;
  const durationMs = parseManualLimit(completeTaskDurationInput.value);
  closeCompleteTaskModal();
  completeTaskFromDashboard(listId, taskIndex, durationMs);
}

function buildHistoryTasks() {
  saveCurrentTaskProgress();
  return state.sessionTasks
    .filter((task) => !task.historyRecorded)
    .map((task) => {
      const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
      const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(task, sessionId);
      const durationMs = task.completed
        ? (task.durationMs ?? null)
        : (task.elapsedMs > 0 ? task.elapsedMs : null);
      const entry = {
        text: task.text,
        status: getTaskArchiveStatus(task),
        durationMs,
        limitMs: task.limitMs ?? null,
        sourceSessionId: sessionId,
      };
      if (task.sourceSessionName) {
        entry.sourceSessionName = task.sourceSessionName;
      }
      if (enabled && rate) {
        entry.hourlyRateEnabled = true;
        entry.hourlyRate = rate;
        entry.billableRoundMinutes = roundMinutes;
        entry.billableRoundScope = roundScope;
        if (roundScope === 'task' && durationMs) {
          entry.billableDurationMs = task.billableDurationMs
            ?? roundUpBillableMs(durationMs, roundMinutes);
          entry.earnings = calculateBillableEarningsFromMs(entry.billableDurationMs, rate);
        } else {
          entry.earnings = calculateBillableEarnings(durationMs, rate, roundMinutes);
        }
      }
      return entry;
    });
}

function normalizeSessionHistoryTask(task) {
  const normalized = {
    text: task.text || '',
    status: task.status === 'skipped' || task.status === 'incomplete' ? task.status : 'completed',
    durationMs: task.durationMs ?? null,
    limitMs: task.limitMs ?? null,
    sourceSessionId: task.sourceSessionId || null,
    ...(task.sourceSessionName ? { sourceSessionName: task.sourceSessionName } : {}),
  };

  if (task.hourlyRateEnabled) {
    normalized.hourlyRateEnabled = true;
    normalized.hourlyRate = parseHourlyRate(task.hourlyRate);
    normalized.billableRoundMinutes = normalizeBillableRoundMinutes(task.billableRoundMinutes);
    normalized.billableRoundScope = normalizeBillableRoundScope(task.billableRoundScope);
    if (task.billableDurationMs != null) {
      normalized.billableDurationMs = task.billableDurationMs;
    }
    normalized.earnings = getHistoryTaskEarnings(normalized);
  }

  return normalized;
}

function getHistoryTaskRateSettings(task) {
  if (task.hourlyRateEnabled) {
    return {
      enabled: true,
      rate: task.hourlyRate,
      roundMinutes: task.billableRoundMinutes ?? null,
      roundScope: normalizeBillableRoundScope(task.billableRoundScope),
    };
  }
  return getPlannedSessionRateSettings(task.sourceSessionId);
}

function getHistoryTaskEarnings(task) {
  const { enabled, rate } = getHistoryTaskRateSettings(task);
  if (!enabled || !rate) return 0;
  const billableMs = getHistoryTaskBillableDurationMs(task);
  if (!billableMs || billableMs <= 0) return 0;
  return calculateBillableEarningsFromMs(billableMs, rate);
}

function getHistoryEntryEarnings(entry) {
  if (!entryHasBillableTasks(entry)) return 0;
  return entry.tasks.reduce((sum, task) => sum + getHistoryTaskEarnings(task), 0);
}

function getHistoryEntryTotalMs(entry) {
  if (!entry?.tasks?.length) return entry?.totalMs || 0;

  let hasTaskDuration = false;
  const taskTotal = entry.tasks.reduce((sum, task) => {
    if (task.durationMs == null || task.durationMs <= 0) return sum;
    hasTaskDuration = true;
    return sum + task.durationMs;
  }, 0);

  if (hasTaskDuration) return taskTotal;
  return entry.totalMs || 0;
}

function getHistoryTaskBillableDurationMs(task) {
  const { enabled, rate, roundMinutes, roundScope } = getHistoryTaskRateSettings(task);
  if (!enabled || !rate || !task.durationMs || task.durationMs <= 0) return 0;
  if (roundScope === 'task') {
    if (task.billableDurationMs != null) return task.billableDurationMs;
    if (!roundMinutes) return task.durationMs;
    return roundUpBillableMs(task.durationMs, roundMinutes);
  }
  if (!roundMinutes) return task.durationMs;
  return roundUpBillableMs(task.durationMs, roundMinutes);
}

function getHistoryEntryBillableTotalMs(entry) {
  if (!entryHasBillableTasks(entry)) return getHistoryEntryTotalMs(entry);
  if (!entry?.tasks?.length) return entry?.totalMs || 0;

  let total = 0;
  let hasDuration = false;
  for (const task of entry.tasks) {
    const ms = getHistoryTaskBillableDurationMs(task);
    if (ms > 0) {
      total += ms;
      hasDuration = true;
    }
  }
  return hasDuration ? total : getHistoryEntryTotalMs(entry);
}

function getHistoryEntryDisplayHourlyRate(entry) {
  if (!entryHasBillableTasks(entry)) return null;
  if (sessionHasMixedRates(entry)) return null;
  const task = entry.tasks.find((t) => t.hourlyRateEnabled && t.hourlyRate);
  return task?.hourlyRate ?? null;
}

function formatReportHourlyRate(displayRate, hasMixedRates = false) {
  if (hasMixedRates) return 'Mixed';
  return formatHourlyRate(displayRate);
}

function getReportTotalsDisplayRate(billableSessions) {
  if (!billableSessions.length) return null;

  const rates = new Set();
  for (const session of billableSessions) {
    if (session.hasMixedRates) return null;
    if (session.displayRate != null) rates.add(session.displayRate);
  }

  if (rates.size === 0) return null;
  if (rates.size === 1) return [...rates][0];
  return null;
}

function sessionHasMixedRates(entry) {
  if (!entryHasBillableTasks(entry)) return false;
  const rates = new Set(
    entry.tasks
      .filter((task) => task.hourlyRateEnabled && task.hourlyRate)
      .map((task) => task.hourlyRate),
  );
  return rates.size > 1;
}

function filterSessionHistoryByRange(history, startMs, endMs) {
  return history.filter((entry) => {
    const endedAt = entry.endedAt;
    if (!endedAt) return false;
    return endedAt >= startMs && endedAt <= endMs;
  });
}

function getHistoryEntryName(entry) {
  return (entry.name || 'Session').trim() || 'Session';
}

function getHistoryEntrySourceSessionId(entry) {
  return entry.sourceSessionId || entry.tasks?.[0]?.sourceSessionId || BRAINDUMP_SESSION_ID;
}

function formatHistorySessionName(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) return 'SESSION';
  return trimmed.toUpperCase();
}

function getHistoryEntryDisplayName(entry) {
  const sessionId = getHistoryEntrySourceSessionId(entry);
  const planned = getPlannedSession(sessionId);
  const plannedName = (planned?.name || '').trim();
  if (plannedName) return formatHistorySessionName(plannedName);
  return formatHistorySessionName(getHistoryEntryName(entry));
}

function resolveArchiveSourceSessionId(tasks) {
  const counts = new Map();
  tasks.forEach((task) => {
    const id = task.sourceSessionId || BRAINDUMP_SESSION_ID;
    counts.set(id, (counts.get(id) || 0) + 1);
  });

  let bestId = null;
  let bestCount = 0;
  counts.forEach((count, id) => {
    if (id !== BRAINDUMP_SESSION_ID && count > bestCount) {
      bestCount = count;
      bestId = id;
    }
  });

  if (bestId) return bestId;
  return tasks[0]?.sourceSessionId || BRAINDUMP_SESSION_ID;
}

function getReportSessionOptions() {
  const byId = new Map();

  state.sessionHistory.forEach((entry) => {
    const id = getHistoryEntrySourceSessionId(entry);
    if (!byId.has(id)) {
      const label = id === QUICK_START_SESSION_ID
        ? formatHistorySessionName(QUICK_START_DEFAULT_NAME)
        : getHistoryEntryDisplayName(entry);
      byId.set(id, { id, label });
    }
  });

  state.plannedSessions.forEach((session) => {
    const id = session.id;
    const label = (session.name || '').trim() || (id === BRAINDUMP_SESSION_ID ? 'Braindump' : 'Session');
    byId.set(id, { id, label: formatHistorySessionName(label) });
  });

  return Array.from(byId.values()).sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
}

function resolveHistoryReportSessionFilterId(filterValue) {
  const trimmed = (filterValue || '').trim();
  if (!trimmed) return '';

  const options = getReportSessionOptions();
  if (options.some((option) => option.id === trimmed)) return trimmed;

  const normalized = trimmed.toLowerCase();
  const byName = options.filter((option) => option.label.toLowerCase() === normalized);
  if (byName.length === 1) return byName[0].id;

  const historyMatch = state.sessionHistory.find((entry) => getHistoryEntryName(entry).toLowerCase() === normalized);
  if (historyMatch) return getHistoryEntrySourceSessionId(historyMatch);

  const plannedMatch = state.plannedSessions.find((session) => (session.name || '').trim().toLowerCase() === normalized);
  if (plannedMatch) return plannedMatch.id;

  return '';
}

function filterSessionHistoryBySessionId(history, sessionId) {
  const trimmed = (sessionId || '').trim();
  if (!trimmed) return history;
  return history.filter((entry) => getHistoryEntrySourceSessionId(entry) === trimmed);
}

function populateHistoryReportSessionFilter() {
  historyReportSessionFilter = resolveHistoryReportSessionFilterId(historyReportSessionFilter);
  const options = getReportSessionOptions();
  if (historyReportSessionFilter && !options.some((option) => option.id === historyReportSessionFilter)) {
    historyReportSessionFilter = '';
  }
  renderHistoryReportSessionMenuOptions();
  updateHistoryReportSessionTriggerLabel();
}

function renderHistoryReportSessionMenuOptions() {
  if (!historyReportSessionMenu) return;

  const options = getReportSessionOptions();
  const selected = historyReportSessionFilter;
  const items = [{ value: '', label: 'All sessions' }, ...options.map((option) => ({ value: option.id, label: option.label }))];

  historyReportSessionMenu.innerHTML = items.map((item) => {
    const isSelected = selected === item.value;
    return `
      <button
        type="button"
        class="history-report-session-option${isSelected ? ' history-report-session-option--selected' : ''}"
        role="option"
        aria-selected="${isSelected}"
        data-session-filter="${escapeHtml(item.value)}"
      >
        <span class="history-report-session-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="history-report-session-option-label">${escapeHtml(item.label)}</span>
      </button>
    `;
  }).join('');
}

function updateHistoryReportSessionTriggerLabel() {
  if (!historyReportSessionValue) return;
  if (!historyReportSessionFilter) {
    historyReportSessionValue.textContent = 'All sessions';
    return;
  }
  const option = getReportSessionOptions().find((item) => item.id === historyReportSessionFilter);
  historyReportSessionValue.textContent = option?.label || 'All sessions';
}

function positionHistoryReportSessionMenu() {
  if (!historyReportSessionTrigger || !historyReportSessionMenu) return;

  const rect = historyReportSessionTrigger.getBoundingClientRect();
  historyReportSessionMenu.style.top = `${rect.bottom + 4}px`;
  historyReportSessionMenu.style.left = `${rect.left}px`;
  historyReportSessionMenu.style.width = `${rect.width}px`;
}

function openHistoryReportSessionMenu() {
  if (!historyReportSessionMenu || !historyReportSessionTrigger) return;

  positionHistoryReportSessionMenu();
  historyReportSessionMenu.classList.remove('hidden');
  historyReportSessionTrigger.setAttribute('aria-expanded', 'true');
  historyReportSessionMenuOpen = true;
  requestAnimationFrame(() => {
    document.addEventListener('click', handleHistoryReportSessionOutsideClick, true);
  });
}

function closeHistoryReportSessionMenu() {
  if (!historyReportSessionMenu || !historyReportSessionTrigger) return;

  historyReportSessionMenu.classList.add('hidden');
  historyReportSessionTrigger.setAttribute('aria-expanded', 'false');
  historyReportSessionMenuOpen = false;
  document.removeEventListener('click', handleHistoryReportSessionOutsideClick, true);
}

function handleHistoryReportSessionOutsideClick(event) {
  if (historyReportSessionSelectWrap?.contains(event.target)) return;
  closeHistoryReportSessionMenu();
}

function handleHistoryReportSessionTriggerClick(event) {
  event.stopPropagation();
  if (historyReportSessionMenuOpen) {
    closeHistoryReportSessionMenu();
    return;
  }

  populateHistoryReportSessionFilter();
  openHistoryReportSessionMenu();
}

function handleHistoryReportSessionOptionClick(event) {
  const option = event.target.closest('.history-report-session-option');
  if (!option) return;

  event.stopPropagation();
  historyReportSessionFilter = option.getAttribute('data-session-filter') ?? '';
  closeHistoryReportSessionMenu();
  updateHistoryReportSessionTriggerLabel();
  refreshHistoryModalPanels();
}

function renderPlannedSessionsFilterMenuOptions() {
  if (!plannedSessionsFilterMenu) return;

  const selected = state.sessionListFilter;
  const renderBuiltInOption = (filter) => {
    const isSelected = selected === filter;
    return `
      <button
        type="button"
        class="planned-sessions-filter-option${isSelected ? ' planned-sessions-filter-option--selected' : ''}"
        role="option"
        aria-selected="${isSelected}"
        data-session-list-filter="${filter}"
      >
        <span class="planned-sessions-filter-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="planned-sessions-filter-option-label">${escapeHtml(SESSION_LIST_FILTER_LABELS[filter])}</span>
      </button>
    `;
  };

  const allSessionsOption = renderBuiltInOption('all');
  const otherBuiltInOptions = SESSION_LIST_FILTERS
    .filter((filter) => filter !== 'all')
    .map((filter) => renderBuiltInOption(filter))
    .join('');

  const showPinControls = isLabsFeatureEnabled('pinnedFilters');
  const customOptions = state.sessionListFilters.map((filter) => {
    const isSelected = selected === filter.id;
    const isPinned = isSessionListFilterPinned(filter.id);
    const pinBtn = showPinControls ? `
        <button
          type="button"
          class="planned-sessions-filter-option-pin${isPinned ? ' planned-sessions-filter-option-pin--pinned' : ''}"
          data-session-filter-action="pin"
          data-session-filter-id="${escapeHtml(filter.id)}"
          aria-label="${isPinned ? 'Unpin filter' : 'Pin filter'}"
          title="${isPinned ? 'Unpin filter' : 'Pin filter'}"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="${isPinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3.76z"/>
          </svg>
        </button>
      ` : '';
    return `
      <div
        class="planned-sessions-filter-option planned-sessions-filter-option--custom${isSelected ? ' planned-sessions-filter-option--selected' : ''}"
        role="option"
        aria-selected="${isSelected}"
        data-session-list-filter="${escapeHtml(filter.id)}"
      >
        <span class="planned-sessions-filter-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="planned-sessions-filter-option-label">${escapeHtml(filter.name)}</span>
        ${pinBtn}
        <button
          type="button"
          class="planned-sessions-filter-option-edit"
          data-session-filter-action="edit"
          data-session-filter-id="${escapeHtml(filter.id)}"
        >Edit</button>
      </div>
    `;
  }).join('');

  plannedSessionsFilterMenu.innerHTML = `
    <div class="planned-sessions-filter-menu-fixed">
      ${allSessionsOption}
    </div>
    <div class="planned-sessions-filter-menu-scroll">
      ${otherBuiltInOptions}
      <div class="planned-sessions-filter-divider" role="separator"></div>
      <button
        type="button"
        class="planned-sessions-filter-option planned-sessions-filter-option--create"
        data-session-filter-action="create"
      >
        <span class="planned-sessions-filter-option-check" aria-hidden="true"></span>
        <span class="planned-sessions-filter-option-label">Create a new filter</span>
      </button>
      ${customOptions}
    </div>
  `;
}

function updatePlannedSessionsFilterButtonState() {
  const active = state.sessionListFilter !== 'all';
  [plannedSessionsFilterBtn, ganttUnscheduled?.querySelector('.gantt-week-rail-filter-btn')]
    .filter(Boolean)
    .forEach((button) => {
      button.classList.toggle('planned-sessions-filter-btn--active', active);
    });
}

function returnPlannedSessionsFilterMenuHome() {
  const home = plannedSessionsFilterBtn?.parentElement;
  if (home && plannedSessionsFilterMenu && plannedSessionsFilterMenu.parentElement !== home) {
    home.appendChild(plannedSessionsFilterMenu);
  }
}

function placePlannedSessionsFilterMenu(anchor) {
  if (!plannedSessionsFilterMenu) return;
  if (anchor?.closest?.('#gantt-unscheduled')) {
    if (plannedSessionsFilterMenu.parentElement !== document.body) {
      document.body.appendChild(plannedSessionsFilterMenu);
    }
    return;
  }
  returnPlannedSessionsFilterMenuHome();
}

function positionPlannedSessionsFilterMenu(anchor = plannedSessionsFilterAnchor || plannedSessionsFilterBtn) {
  if (!anchor || !plannedSessionsFilterMenu) return;

  const rect = anchor.getBoundingClientRect();
  const width = Math.max(rect.width, 180);
  const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
  plannedSessionsFilterMenu.style.top = `${rect.bottom + 4}px`;
  plannedSessionsFilterMenu.style.left = `${left}px`;
  plannedSessionsFilterMenu.style.width = `${width}px`;
}

function openPlannedSessionsFilterMenu(anchor = plannedSessionsFilterBtn) {
  if (!plannedSessionsFilterMenu || !anchor) return;

  plannedSessionsFilterAnchor = anchor;
  placePlannedSessionsFilterMenu(anchor);
  renderPlannedSessionsFilterMenuOptions();
  positionPlannedSessionsFilterMenu(anchor);
  plannedSessionsFilterMenu.classList.remove('hidden');
  plannedSessionsFilterBtn?.setAttribute('aria-expanded', anchor === plannedSessionsFilterBtn ? 'true' : 'false');
  ganttUnscheduled?.querySelector('.gantt-week-rail-filter-btn')?.setAttribute(
    'aria-expanded',
    anchor.classList.contains('gantt-week-rail-filter-btn') ? 'true' : 'false',
  );
  anchor.setAttribute('aria-expanded', 'true');
  plannedSessionsFilterMenuOpen = true;
  requestAnimationFrame(() => {
    document.addEventListener('click', handlePlannedSessionsFilterOutsideClick, true);
  });
}

function closePlannedSessionsFilterMenu() {
  if (!plannedSessionsFilterMenu) return;

  plannedSessionsFilterMenu.classList.add('hidden');
  plannedSessionsFilterBtn?.setAttribute('aria-expanded', 'false');
  ganttUnscheduled?.querySelector('.gantt-week-rail-filter-btn')?.setAttribute('aria-expanded', 'false');
  plannedSessionsFilterAnchor = null;
  plannedSessionsFilterMenuOpen = false;
  document.removeEventListener('click', handlePlannedSessionsFilterOutsideClick, true);
  returnPlannedSessionsFilterMenuHome();
}

function handlePlannedSessionsFilterOutsideClick(event) {
  if (plannedSessionsFilterBtn?.contains(event.target)
    || event.target.closest?.('.gantt-week-rail-filter-btn')
    || plannedSessionsFilterMenu?.contains(event.target)) {
    return;
  }
  closePlannedSessionsFilterMenu();
}

function handlePlannedSessionsFilterTriggerClick(event) {
  event.stopPropagation();
  const anchor = event.currentTarget || plannedSessionsFilterBtn;
  if (plannedSessionsFilterMenuOpen && plannedSessionsFilterAnchor === anchor) {
    closePlannedSessionsFilterMenu();
    return;
  }
  if (plannedSessionsFilterMenuOpen) closePlannedSessionsFilterMenu();
  openPlannedSessionsFilterMenu(anchor);
}

function handlePlannedSessionsFilterOptionClick(event) {
  const createBtn = event.target.closest('[data-session-filter-action="create"]');
  if (createBtn) {
    event.stopPropagation();
    closePlannedSessionsFilterMenu();
    openCreateSessionFilterModal();
    return;
  }

  const pinBtn = event.target.closest('[data-session-filter-action="pin"]');
  if (pinBtn) {
    event.stopPropagation();
    const filterId = pinBtn.getAttribute('data-session-filter-id');
    if (!filterId) return;
    togglePinnedSessionListFilter(filterId);
    return;
  }

  const editBtn = event.target.closest('[data-session-filter-action="edit"]');
  if (editBtn) {
    event.stopPropagation();
    const filterId = editBtn.getAttribute('data-session-filter-id');
    if (!filterId) return;
    closePlannedSessionsFilterMenu();
    openEditSessionFilterModal(filterId);
    return;
  }

  const option = event.target.closest('.planned-sessions-filter-option');
  if (!option || option.classList.contains('planned-sessions-filter-option--create')) return;
  if (event.target.closest('.planned-sessions-filter-option-edit')) return;
  if (event.target.closest('.planned-sessions-filter-option-pin')) return;

  event.stopPropagation();
  const filterValue = option.getAttribute('data-session-list-filter');
  if (!filterValue) return;
  applySessionListFilter(filterValue);
}

function renderCreateSessionFilterSessionList() {
  if (!createSessionFilterSessionList) return;

  createSessionFilterSessionList.innerHTML = withoutSavedForLater(state.plannedSessions).map((session) => {
    const isSelected = createSessionFilterSelectedIds.has(session.id);
    return `
      <button
        type="button"
        class="session-filter-session-option${isSelected ? ' session-filter-session-option--selected' : ''}"
        data-session-id="${escapeHtml(session.id)}"
      >
        <span class="session-filter-session-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="session-filter-session-option-label">${escapeHtml(session.name)}</span>
      </button>
    `;
  }).join('');
}

function updateCreateSessionFilterTypeUi() {
  const isMembership = isMembershipSessionFilterType(createSessionFilterType);
  createSessionFilterTypeOptions?.querySelectorAll('[data-filter-type]').forEach((btn) => {
    const selected = btn.getAttribute('data-filter-type') === createSessionFilterType;
    btn.classList.toggle('session-filter-type-option--selected', selected);
    btn.setAttribute('aria-checked', selected ? 'true' : 'false');
  });

  createSessionFilterMembershipFields?.classList.toggle('hidden', !isMembership);
  createSessionFilterPhraseFields?.classList.toggle('hidden', isMembership);

  if (createSessionFilterSessionsLabel) {
    createSessionFilterSessionsLabel.textContent = createSessionFilterType === 'exclude'
      ? 'Sessions to exclude'
      : 'Sessions in this filter';
  }

  if (createSessionFilterPhraseLabel) {
    if (createSessionFilterType === 'contains') {
      createSessionFilterPhraseLabel.textContent = 'If session contains';
    } else if (createSessionFilterType === 'notContains') {
      createSessionFilterPhraseLabel.textContent = 'If session does not contain';
    } else {
      createSessionFilterPhraseLabel.textContent = 'If session matches exactly';
    }
  }
}

function setCreateSessionFilterType(type) {
  createSessionFilterType = normalizeCustomSessionFilterType(type);
  updateCreateSessionFilterTypeUi();
}

function resetSessionFilterModalForm() {
  editingSessionFilterId = null;
  createSessionFilterSelectedIds = new Set();
  createSessionFilterType = 'include';
  if (createSessionFilterNameInput) createSessionFilterNameInput.value = '';
  if (createSessionFilterPhraseInput) createSessionFilterPhraseInput.value = '';
  if (createSessionFilterTitle) createSessionFilterTitle.textContent = 'Create a new filter';
  if (createSessionFilterDeleteBtn) createSessionFilterDeleteBtn.classList.add('hidden');
  if (createSessionFilterError) {
    createSessionFilterError.classList.add('hidden');
    createSessionFilterError.textContent = '';
  }
  updateCreateSessionFilterTypeUi();
}

function openCreateSessionFilterModal() {
  if (!createSessionFilterModal) return;

  resetSessionFilterModalForm();
  renderCreateSessionFilterSessionList();
  createSessionFilterModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    createSessionFilterNameInput?.focus();
  });
}

function openEditSessionFilterModal(filterId) {
  if (!createSessionFilterModal) return;

  const filter = getCustomSessionFilter(filterId);
  if (!filter) return;

  resetSessionFilterModalForm();
  editingSessionFilterId = filterId;
  createSessionFilterType = normalizeCustomSessionFilterType(filter.type);
  createSessionFilterSelectedIds = new Set(filter.sessionIds);
  if (createSessionFilterNameInput) createSessionFilterNameInput.value = filter.name;
  if (createSessionFilterPhraseInput) createSessionFilterPhraseInput.value = filter.phrase || '';
  if (createSessionFilterTitle) createSessionFilterTitle.textContent = 'Edit filter';
  if (createSessionFilterDeleteBtn) createSessionFilterDeleteBtn.classList.remove('hidden');
  updateCreateSessionFilterTypeUi();
  renderCreateSessionFilterSessionList();
  createSessionFilterModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    createSessionFilterNameInput?.focus();
    createSessionFilterNameInput?.select();
  });
}

function closeCreateSessionFilterModal() {
  if (!createSessionFilterModal) return;

  closeDeleteSessionFilterModal();
  createSessionFilterModal.classList.add('hidden');
  resetSessionFilterModalForm();
}

function openDeleteSessionFilterModal() {
  if (!editingSessionFilterId || !deleteSessionFilterModal) return;
  deleteSessionFilterModal.classList.remove('hidden');
}

function closeDeleteSessionFilterModal() {
  deleteSessionFilterModal?.classList.add('hidden');
}

function confirmDeleteSessionFilterModal() {
  if (!editingSessionFilterId) return;
  const filterId = editingSessionFilterId;
  const index = state.sessionListFilters.findIndex((filter) => filter.id === filterId);
  if (index === -1) {
    closeDeleteSessionFilterModal();
    closeCreateSessionFilterModal();
    return;
  }

  state.sessionListFilters.splice(index, 1);
  removePinnedSessionListFilter(filterId);
  if (state.sessionListFilter === filterId) {
    state.sessionListFilter = 'all';
  }

  closeDeleteSessionFilterModal();
  closeCreateSessionFilterModal();
  persist();
  renderEditView();
}

function confirmCreateSessionFilterModal() {
  const name = normalizeTemplateName(createSessionFilterNameInput?.value);
  if (!name) {
    createSessionFilterError.textContent = 'Enter a filter name.';
    createSessionFilterError.classList.remove('hidden');
    return;
  }
  if (isCustomSessionFilterNameTaken(name, editingSessionFilterId)) {
    createSessionFilterError.textContent = 'A filter with that name already exists.';
    createSessionFilterError.classList.remove('hidden');
    return;
  }

  const type = normalizeCustomSessionFilterType(createSessionFilterType);
  const isMembership = isMembershipSessionFilterType(type);
  const phrase = normalizeCustomSessionFilterPhrase(createSessionFilterPhraseInput?.value);

  if (isMembership && createSessionFilterSelectedIds.size === 0) {
    createSessionFilterError.textContent = 'Select at least one session.';
    createSessionFilterError.classList.remove('hidden');
    return;
  }
  if (!isMembership && !phrase) {
    createSessionFilterError.textContent = 'Enter a word or phrase.';
    createSessionFilterError.classList.remove('hidden');
    return;
  }

  const payload = {
    name,
    type,
    sessionIds: isMembership ? [...createSessionFilterSelectedIds] : [],
    phrase: isMembership ? '' : phrase,
  };

  if (editingSessionFilterId) {
    const existing = getCustomSessionFilter(editingSessionFilterId);
    if (!existing) {
      closeCreateSessionFilterModal();
      return;
    }
    const updated = normalizeCustomSessionFilter({
      ...existing,
      ...payload,
      updatedAt: Date.now(),
    });
    Object.assign(existing, updated);
  } else {
    const now = Date.now();
    const filter = normalizeCustomSessionFilter({
      id: crypto.randomUUID(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    });
    state.sessionListFilters.push(filter);
    state.sessionListFilter = filter.id;
  }

  closeCreateSessionFilterModal();
  persist();
  renderEditView();
}

function handleCreateSessionFilterSessionListClick(event) {
  const option = event.target.closest('.session-filter-session-option');
  if (!option) return;

  const sessionId = option.getAttribute('data-session-id');
  if (!sessionId) return;

  if (createSessionFilterSelectedIds.has(sessionId)) {
    createSessionFilterSelectedIds.delete(sessionId);
  } else {
    createSessionFilterSelectedIds.add(sessionId);
  }
  renderCreateSessionFilterSessionList();
}

function handleCreateSessionFilterTypeClick(event) {
  const option = event.target.closest('[data-filter-type]');
  if (!option) return;
  setCreateSessionFilterType(option.getAttribute('data-filter-type'));
}

function getVisiblePlannedSessionIds() {
  return getPlannedSessionsRenderPlan().sections.flatMap((section) => (
    (section.sessions || []).map((session) => session.id)
  ));
}

function schedulerRailListsExpanded() {
  return inQueueRailExpanded || templateRailExpanded;
}

function setCollapseAllButtonState(button, anyExpanded) {
  if (!button) return;
  const label = anyExpanded ? 'Collapse all sessions' : 'Expand all sessions';
  const iconMarkup = anyExpanded
    ? '<polyline points="7 11 12 6 17 11"/><polyline points="7 18 12 13 17 18"/>'
    : '<polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/>';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.classList.toggle('planned-sessions-collapse-all-btn--expanded', anyExpanded);
  const icon = button.querySelector('.planned-sessions-collapse-all-icon');
  if (icon) icon.innerHTML = iconMarkup;
}

function updateCollapseAllSessionsButton() {
  const visibleIds = getVisiblePlannedSessionIds();
  setCollapseAllButtonState(
    plannedSessionsCollapseAllBtn,
    visibleIds.some((id) => state.expandedSessionIds.has(id)),
  );
  setCollapseAllButtonState(
    ganttUnscheduled?.querySelector('.gantt-week-rail-collapse-btn'),
    visibleIds.some((id) => state.expandedSessionIds.has(id)) || schedulerRailListsExpanded(),
  );
}

function toggleCollapseExpandAllSessions(target = 'dashboard') {
  const visibleIds = getVisiblePlannedSessionIds();
  if (target === 'rail') {
    const anyExpanded = visibleIds.some((id) => state.expandedSessionIds.has(id))
      || schedulerRailListsExpanded();
    if (anyExpanded) {
      visibleIds.forEach((id) => state.expandedSessionIds.delete(id));
      inQueueRailExpanded = false;
      templateRailExpanded = false;
    } else {
      visibleIds.forEach((id) => {
        if (getPlannedSession(id)) state.expandedSessionIds.add(id);
      });
      inQueueRailExpanded = true;
      templateRailExpanded = true;
    }
    persist();
    renderEditView();
    return;
  }

  if (visibleIds.length === 0) return;
  const anyExpanded = visibleIds.some((id) => state.expandedSessionIds.has(id));
  if (anyExpanded) {
    visibleIds.forEach((id) => state.expandedSessionIds.delete(id));
  } else {
    visibleIds.forEach((id) => {
      if (getPlannedSession(id)) state.expandedSessionIds.add(id);
    });
  }
  persist();
  renderEditView();
}

function sanitizeFileNamePart(value) {
  return (value || '').replace(/[/\\?%*:|"<>]/g, '-').trim();
}

function formatInvoiceNumberDate(ms) {
  const date = new Date(ms);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${month}${day}${year}`;
}

function sessionNameToInvoicePrefix(name) {
  const prefix = (name || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return prefix || 'SESSION';
}

function generateInvoiceNumber(sessionName, invoiceDateMs) {
  const datePart = formatInvoiceNumberDate(invoiceDateMs);
  const trimmed = (sessionName || '').trim();
  if (!trimmed) return datePart;
  return `${sessionNameToInvoicePrefix(trimmed)}-${datePart}`;
}

function formatInvoiceHours(durationMs) {
  if (!durationMs || durationMs <= 0) return '0.00';
  return (durationMs / 3600000).toFixed(2);
}

function formatBillableHours(durationMs) {
  return formatInvoiceHours(durationMs);
}

function formatBillableDurationDisplay(trackedMs, billedMs) {
  if (!billedMs || billedMs <= 0) return formatTime(trackedMs || 0);
  const billedHours = formatBillableHours(billedMs);
  if (!trackedMs || trackedMs <= 0 || Math.abs(trackedMs - billedMs) < 1000) {
    return `${billedHours} hr`;
  }
  return `${formatLimitField(trackedMs)} → ${billedHours} hr`;
}

function buildInvoiceLineItems(report) {
  const { entries } = getFilteredReportEntries();
  const tasksWithMeta = [];

  for (const entry of entries) {
    const dateKey = getLocalDateKey(entry.endedAt);
    const name = getHistoryEntryDisplayName(entry);
    for (const task of entry.tasks) {
      if (!task.hourlyRateEnabled || !task.hourlyRate || !task.durationMs || task.durationMs <= 0) continue;
      if (task.status !== 'completed') continue;
      tasksWithMeta.push({ task, dateKey, dateMs: entry.endedAt, name });
    }
  }

  const groups = new Map();
  for (const item of tasksWithMeta) {
    const rate = item.task.hourlyRate;
    const key = `${item.dateKey}|${item.name}|${rate}`;
    if (!groups.has(key)) {
      groups.set(key, {
        dateKey: item.dateKey,
        dateMs: item.dateMs,
        name: item.name,
        rate,
        tasks: [],
      });
    }
    groups.get(key).tasks.push(item.task);
  }

  return Array.from(groups.values())
    .map((group) => {
      let billedMs = 0;
      let earnings = 0;
      for (const task of group.tasks) {
        billedMs += getHistoryTaskBillableDurationMs(task);
        earnings += getHistoryTaskEarnings(task);
      }

      const trackedMs = group.tasks.reduce((sum, task) => sum + task.durationMs, 0);

      return {
        date: group.dateMs,
        dateKey: group.dateKey,
        name: group.name,
        description: `${group.name} (${group.tasks.length} task${group.tasks.length === 1 ? '' : 's'})`,
        durationMs: billedMs,
        trackedMs,
        displayRate: group.rate,
        hasMixedRates: false,
        earnings,
        taskCount: group.tasks.length,
      };
    })
    .filter((line) => (line.earnings || 0) > 0)
    .sort((a, b) => a.date - b.date);
}

function getInvoiceBillableLines(report) {
  return buildInvoiceLineItems(report);
}

function getInvoiceBillableTotal(report) {
  return getInvoiceBillableLines(report).reduce((sum, line) => sum + (line.earnings || 0), 0);
}

function groupEarningsByDay(entries) {
  const buckets = new Map();

  for (const entry of entries) {
    const dateKey = getLocalDateKey(entry.endedAt);
    const earnings = entryHasBillableTasks(entry) ? getHistoryEntryEarnings(entry) : 0;
    const existing = buckets.get(dateKey) || {
      dateKey,
      dateMs: parseDateInputToStartMs(dateKey),
      earnings: 0,
      totalMs: 0,
      sessionCount: 0,
    };

    existing.earnings += earnings;
    existing.totalMs += getHistoryEntryTotalMs(entry);
    existing.sessionCount += 1;
    buckets.set(dateKey, existing);
  }

  return Array.from(buckets.values()).sort((a, b) => a.dateMs - b.dateMs);
}

function buildEarningsReportData(entries, range) {
  const sessions = entries.map((entry) => {
    const billable = entryHasBillableTasks(entry);
    const trackedMs = getHistoryEntryTotalMs(entry);
    const billedMs = billable ? getHistoryEntryBillableTotalMs(entry) : trackedMs;
    return {
      id: entry.id,
      date: entry.endedAt,
      name: getHistoryEntryDisplayName(entry),
      durationMs: billedMs,
      trackedMs,
      earnings: billable ? getHistoryEntryEarnings(entry) : null,
      displayRate: getHistoryEntryDisplayHourlyRate(entry),
      hasMixedRates: sessionHasMixedRates(entry),
      status: entry.status === 'abandoned' ? 'Abandoned' : 'Completed',
      billable,
    };
  });

  const dailyBars = groupEarningsByDay(entries).map((day) => ({
    label: formatReportDay(day.dateMs),
    dateKey: day.dateKey,
    value: day.earnings,
    sessionCount: day.sessionCount,
  }));

  const sessionBars = sessions
    .filter((session) => session.billable)
    .map((session) => ({
      label: `${session.name} · ${formatReportDay(session.date)}`,
      value: session.earnings || 0,
    }));

  const billableSessions = sessions.filter((session) => session.billable);
  const totalEarnings = billableSessions.reduce((sum, session) => sum + (session.earnings || 0), 0);
  const totalMs = sessions.reduce((sum, session) => sum + (session.durationMs || 0), 0);
  const reportDisplayRate = getReportTotalsDisplayRate(billableSessions);
  const hasMixedReportRates = billableSessions.some((session) => session.hasMixedRates)
    || (billableSessions.length > 0 && reportDisplayRate == null && totalEarnings > 0);

  return {
    range,
    totals: {
      sessionCount: entries.length,
      totalMs,
      totalEarnings,
      reportDisplayRate,
      hasMixedReportRates,
      billableSessionCount: billableSessions.length,
    },
    dailyBars,
    sessionBars,
    sessions,
    hasMixedRatesNote: sessions.some((session) => session.hasMixedRates),
  };
}

function getReportRangePreset(preset) {
  const now = new Date();
  const endMs = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999,
  ).getTime();
  let startMs;

  if (preset === 'week') {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay());
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  } else if (preset === 'month') {
    startMs = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0).getTime();
  } else {
    const start = new Date(now);
    start.setDate(now.getDate() - 29);
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  }

  return { startMs, endMs };
}

function getCurrentReportRange() {
  const startMs = parseDateInputToStartMs(historyReportStartInput?.value);
  const endMs = parseDateInputToEndMs(historyReportEndInput?.value);
  if (startMs == null || endMs == null || startMs > endMs) return null;
  return {
    startMs,
    endMs,
    startLabel: formatReportDate(startMs),
    endLabel: formatReportDate(endMs),
  };
}

function getFilteredSessionHistoryEntries() {
  const range = getCurrentReportRange();
  if (!range) return [];
  let entries = filterSessionHistoryByRange(state.sessionHistory, range.startMs, range.endMs);
  entries = filterSessionHistoryBySessionId(entries, historyReportSessionFilter?.trim() || '');
  return entries;
}

function getFilteredReportEntries() {
  const range = getCurrentReportRange();
  if (!range) return { range: null, entries: [], report: null };

  const sessionId = historyReportSessionFilter?.trim() || '';
  let entries = filterSessionHistoryByRange(state.sessionHistory, range.startMs, range.endMs);
  entries = filterSessionHistoryBySessionId(entries, sessionId);

  const sessionLabel = sessionId
    ? getReportSessionOptions().find((option) => option.id === sessionId)?.label || ''
    : '';
  const reportRange = sessionLabel ? { ...range, sessionName: sessionLabel } : range;

  return {
    range: reportRange,
    entries,
    report: buildEarningsReportData(entries, reportRange),
  };
}

function recalculateHistoryEntryBillable(entry) {
  entry.billable = entry.tasks.some((task) => task.hourlyRateEnabled && task.hourlyRate);

  if (!entry.billable) {
    entry.tasks.forEach((task) => {
      delete task.billableDurationMs;
      delete task.earnings;
    });
    entry.totalEarnings = null;
    entry.totalMs = getHistoryEntryTotalMs(entry);
    return;
  }

  entry.totalEarnings = entry.tasks.reduce((sum, task) => {
    if (task.hourlyRateEnabled && task.hourlyRate) {
      const roundScope = normalizeBillableRoundScope(task.billableRoundScope);
      if (roundScope === 'task' && task.durationMs && task.billableRoundMinutes) {
        task.billableDurationMs = roundUpBillableMs(task.durationMs, task.billableRoundMinutes);
      } else {
        delete task.billableDurationMs;
      }
      task.earnings = getHistoryTaskEarnings(task);
      return sum + (task.earnings || 0);
    }
    return sum;
  }, 0);
  entry.totalMs = getHistoryEntryTotalMs(entry);
}

function normalizeSessionHistoryEntry(entry) {
  const tasks = (entry.tasks || []).map(normalizeSessionHistoryTask);
  const billable = entry.billable ?? tasks.some((task) => task.hourlyRateEnabled && task.hourlyRate);
  const sourceSessionId = entry.sourceSessionId || tasks[0]?.sourceSessionId || BRAINDUMP_SESSION_ID;
  const normalized = {
    id: entry.id || crypto.randomUUID(),
    runId: entry.runId || crypto.randomUUID(),
    sourceSessionId,
    name: entry.name || 'Braindump',
    startedAt: entry.startedAt || entry.endedAt || Date.now(),
    endedAt: entry.endedAt || Date.now(),
    status: entry.status === 'abandoned' ? 'abandoned' : 'completed',
    totalMs: entry.totalMs || 0,
    completedCount: entry.completedCount ?? 0,
    totalCount: entry.totalCount ?? (entry.tasks?.length || 0),
    billable: !!billable,
    tasks,
  };

  normalized.totalEarnings = billable ? getHistoryEntryEarnings(normalized) : null;
  normalized.totalMs = getHistoryEntryTotalMs(normalized);

  return normalized;
}

function updateHistoryTaskDuration(entryId, taskIndex, durationMs) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry || !entry.tasks[taskIndex]) return;

  const task = entry.tasks[taskIndex];
  task.durationMs = durationMs;
  recalculateHistoryEntryBillable(entry);
  persist();
  refreshHistoryModalPanels();
}

function applyBillableSettingsToHistoryTask(task, settings) {
  task.hourlyRateEnabled = true;
  task.hourlyRate = settings.rate;
  task.billableRoundMinutes = settings.roundMinutes;
  task.billableRoundScope = settings.roundScope;
}

function clearBillableSettingsFromHistoryTask(task) {
  delete task.hourlyRateEnabled;
  delete task.hourlyRate;
  delete task.billableRoundMinutes;
  delete task.billableRoundScope;
  delete task.billableDurationMs;
  delete task.earnings;
}

function canToggleHistoryTaskBillable(task) {
  return task.status === 'completed' && task.durationMs > 0;
}

function toggleHistoryTaskBillable(entryId, taskIndex, enabled) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry || !entry.tasks[taskIndex]) return;

  const task = entry.tasks[taskIndex];
  if (!canToggleHistoryTaskBillable(task)) return;

  if (enabled) {
    const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
    const settings = getPlannedSessionRateSettings(sessionId);
    const profileDefaults = getProfileBillableDefaults();
    const canApplyQuickStart = sessionId === QUICK_START_SESSION_ID && !!settings.rate;
    const canApplyProfile = profileDefaults.rate > 0;
    if ((!settings.enabled || !settings.rate) && !canApplyQuickStart && !canApplyProfile) {
      const session = getPlannedSession(sessionId);
      const name = session?.name
        || task.sourceSessionName
        || (sessionId === QUICK_START_SESSION_ID ? QUICK_START_DEFAULT_NAME : 'this session');
      const hint = sessionId === QUICK_START_SESSION_ID
        ? 'Set an hourly rate in Quick Start (use the $ button) first.'
        : `Set an hourly rate on ${name} first (use the $ button on the session).`;
      showAppAlert(hint, { title: 'Hourly rate required' });
      return;
    }
    const rate = (settings.enabled && settings.rate) || canApplyQuickStart
      ? settings.rate
      : profileDefaults.rate;
    applyBillableSettingsToHistoryTask(task, {
      enabled: true,
      rate,
      roundMinutes: (settings.enabled && settings.rate) || canApplyQuickStart
        ? settings.roundMinutes
        : profileDefaults.roundMinutes,
      roundScope: (settings.enabled && settings.rate) || canApplyQuickStart
        ? settings.roundScope
        : profileDefaults.roundScope,
    });
  } else {
    clearBillableSettingsFromHistoryTask(task);
  }

  recalculateHistoryEntryBillable(entry);
  persist();
  refreshHistoryModalPanels();
}

function applyDateToTimestamp(timestamp, dateStr) {
  const dayStart = parseDateInputToStartMs(dateStr);
  if (dayStart == null || !timestamp) return null;
  const old = new Date(timestamp);
  const next = new Date(dayStart);
  next.setHours(old.getHours(), old.getMinutes(), old.getSeconds(), old.getMilliseconds());
  return next.getTime();
}

function updateHistoryEntryDate(entryId, dateStr) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry || !dateStr) return;

  const nextEndedAt = applyDateToTimestamp(entry.endedAt, dateStr);
  if (nextEndedAt == null || nextEndedAt === entry.endedAt) return;

  const delta = nextEndedAt - entry.endedAt;
  entry.endedAt = nextEndedAt;
  entry.startedAt = (entry.startedAt ?? entry.endedAt) + delta;

  persist();
  ensureHistoryRangeIncludesEntry(entry);
  refreshHistoryModalPanels();
}

function historyTaskToPlannedTask(task) {
  return normalizeBraindumpTask({
    text: task.text,
    limitMs: task.limitMs,
    notes: task.notes,
    attachments: task.attachments,
    createdAt: Date.now(),
  });
}

function restoreHistoryEntryToList(entryId) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry?.tasks?.length) return;

  ensureBraindumpSession();
  const tasksBySessionId = new Map();

  entry.tasks.forEach((task) => {
    const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
    const targetSession = getPlannedSession(sessionId) || getBraindumpSession();
    const targetId = targetSession.id;
    if (!tasksBySessionId.has(targetId)) tasksBySessionId.set(targetId, []);
    tasksBySessionId.get(targetId).push(historyTaskToPlannedTask(task));
  });

  tasksBySessionId.forEach((tasks, sessionId) => {
    const session = getPlannedSession(sessionId);
    if (!session) return;
    session.tasks.push(...tasks);
    state.expandedSessionIds.add(sessionId);
  });

  persist();
  if (state.mode === 'edit') renderEditView();
  refreshDrawerIfOpen();
}

function archiveCurrentSession(status) {
  if (!hasArchivableProgress()) return null;
  ensureActiveSessionRun(false);
  const runId = state.activeSessionRunId;
  if (!runId) return null;
  if (state.sessionHistory.some((entry) => entry.runId === runId)) return null;

  const tasks = buildHistoryTasks();
  if (tasks.length === 0) return null;
  const billable = entryHasBillableTasks({ tasks });
  const totalEarnings = billable
    ? tasks.reduce((sum, task) => sum + (task.earnings || 0), 0)
    : null;

  const sourceSessionId = resolveArchiveSourceSessionId(tasks);
  const entry = {
    id: crypto.randomUUID(),
    runId,
    sourceSessionId,
    name: state.activeSessionName || state.sessionTasks[0]?.sourceSessionName || 'Braindump',
    startedAt: state.activeSessionStartedAt || Date.now(),
    endedAt: Date.now(),
    status,
    totalMs: getArchiveTotalMs(),
    completedCount: tasks.filter((task) => task.status === 'completed').length,
    totalCount: tasks.length,
    billable,
    totalEarnings,
    tasks,
  };

  state.sessionHistory.unshift(entry);
  if (state.sessionHistory.length > SESSION_HISTORY_MAX) {
    state.sessionHistory.length = SESSION_HISTORY_MAX;
  }
  persist();
  return entry;
}

function getEditTaskLimitInputHtml(task, session) {
  const limitValue = escapeHtml(formatLimitField(task.limitMs));
  const range = taskWindowLabel(task, session);
  const title = range || 'Time estimate';
  return `<input class="task-limit-input" type="text" value="${limitValue}" placeholder="20m" title="${escapeHtml(title)}" autocomplete="off" />`;
}

function getEditTaskTimeHtml(task, isCompleted, session) {
  if (isCompleted) {
    return task.durationMs != null
      ? `<span class="task-duration-badge">${formatTime(task.durationMs)}</span>`
      : '';
  }
  return getEditTaskLimitInputHtml(task, session);
}

function wireTaskLimitInput(li, listId, taskIndex) {
  const limitInput = li.querySelector('.task-limit-input');
  if (!limitInput) return;

  const saveLimit = () => {
    const task = getTasksForList(listId)[taskIndex];
    if (!task) return;
    applyTaskEstimate(task, parseManualLimit(limitInput.value), sessionForTaskPlacement(listId, task));
    persist();
    renderEditView();
  };

  limitInput.addEventListener('mousedown', (e) => e.stopPropagation());
  limitInput.addEventListener('click', (e) => e.stopPropagation());
  limitInput.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    limitInput.focus();
    limitInput.select();
  });
  limitInput.addEventListener('blur', saveLimit);
  limitInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') limitInput.blur();
    if (e.key === 'Escape') {
      limitInput.value = formatLimitField(getTasksForList(listId)[taskIndex].limitMs);
      limitInput.blur();
    }
  });
}

function isTaskOvertimeActive() {
  return state.taskOvertimeMode || (state.limitExpired && state.limitExpiredKind === 'task');
}

function getTaskDisplayMs(task) {
  if (!task) return state.elapsedMs;
  const displayMs = getTaskDisplayMsForElapsed(task, state.elapsedMs, isTaskOvertimeActive());
  if (isTaskOvertimeActive() || !task.limitMs) return displayMs;
  const untilEnd = msUntilScheduledEnd(task);
  if (untilEnd == null) return displayMs;
  return Math.min(displayMs, Math.max(0, untilEnd));
}

function getTaskDisplayMsForElapsed(task, elapsedMs, overtimeActive) {
  if (task.limitMs && overtimeActive) {
    return Math.max(0, elapsedMs - task.limitMs);
  }
  if (task.limitMs) {
    return Math.max(0, task.limitMs - elapsedMs);
  }
  return elapsedMs;
}

function saveCurrentTaskProgress() {
  if (state.mode !== 'focus') return;
  const taskIndex = state.focusTaskIndex;
  if (taskIndex < 0) return;
  const task = state.sessionTasks[taskIndex];
  if (!task || task.completed) return;
  task.elapsedMs = state.elapsedMs;
  task.taskOvertimeMode = state.taskOvertimeMode;
}

function getSessionDisplayMs() {
  return getSessionElapsedMs();
}

function isTimerDisplayExpired() {
  if (state.timerView === 'earnings') return false;
  return state.limitExpired && state.limitExpiredKind === state.timerView;
}

function updateTimerDisplay() {
  alignSprintToScheduleClock();
  if (state.timerView === 'earnings' && !canShowEarningsView()) {
    state.timerView = 'session';
  }

  if (isPomodoroBreakActive() && pomodoroBreakPausesTask()) {
    renderPomodoroBreakDisplay();
    timerBar.classList.toggle('is-running', state.isRunning);
    pauseBtn.classList.toggle('is-paused', !state.isRunning);
    pauseBtn.title = state.isRunning ? 'Pause' : 'Resume';
    pauseBtn.setAttribute('aria-label', state.isRunning ? 'Pause' : 'Resume');
    if (completeBtn) completeBtn.disabled = true;
    updateSkipButtonState();
    updateTimerBarControlLabels();
    syncOpenSessionDrawer();
    updateDesignSprintBarProgress();
    updateDesignSprintFullscreenClock();
    syncDesignSprintApproachGlow();
    return;
  }

  if (completeBtn) completeBtn.disabled = false;
  const consumingBreak = isPomodoroBreakActive();
  document.body.classList.toggle('pomodoro-break', consumingBreak);
  const current = getCurrentTask();
  if (consumingBreak && currentTaskEl && current) {
    currentTaskEl.textContent = `${getPomodoroBreakTitle().toUpperCase()} (${formatTime(getPomodoroBreakRemainingMs())})`;
  }
  const showEarningsRounding = state.timerView === 'earnings' && shouldShowEarningsRoundingDisplay();
  const roundMinutes = showEarningsRounding ? getCurrentTaskRoundMinutes() : null;

  if (timerModeLabel) {
    if (state.timerView === 'task') {
      timerModeLabel.textContent = 'TASK';
    } else if (state.timerView === 'session') {
      timerModeLabel.textContent = 'SESSION';
    } else if (showEarningsRounding && roundMinutes) {
      const roundScope = getCurrentTaskRoundScope();
      const scopeLabel = roundScope === 'task' ? ' · TASK' : '';
      timerModeLabel.textContent = `EARNINGS · ${formatBillableRoundLabel(roundMinutes)}${scopeLabel}`;
    } else {
      timerModeLabel.textContent = 'EARNINGS';
    }
    timerModeLabel.classList.toggle('timer-mode-label--session', state.timerView === 'session');
    timerModeLabel.classList.toggle('timer-mode-label--earnings', state.timerView === 'earnings');
    if (consumingBreak && state.timerView === 'task') {
      timerModeLabel.textContent = getPomodoroBreakTitle().toUpperCase();
    }
  }

  if (state.timerView === 'earnings') {
    timerBar.classList.toggle('timer-bar--earnings-split', showEarningsRounding);
    timerDisplay.classList.toggle('timer-display--earnings-split', showEarningsRounding);

    if (showEarningsRounding) {
      const live = getSessionEarningsLive();
      const billed = getSessionEarnings();
      const displayText = formatEarningsSplitDisplay(live, billed);
      renderEarningsSplitDisplay(live, billed);
      timerDisplay.title = `Live meter: ${formatCurrency(live)}. Billed if you stop now: ${formatCurrency(billed)}.`;
      syncEarningsSplitBarWidth(displayText);
    } else {
      if (lastEarningsSplitDisplayText !== '') {
        lastEarningsSplitDisplayText = '';
        invalidateFocusBarWidthCache();
        scheduleFocusDimensionsUpdate();
      }
      timerDisplay.textContent = formatCurrency(getSessionEarnings());
      timerDisplay.title = 'Switch between task, session, and earnings';
    }
    timerDisplay.classList.remove('paused', 'expired');
  } else {
    if (lastEarningsSplitDisplayText !== '') {
      lastEarningsSplitDisplayText = '';
      invalidateFocusBarWidthCache();
      scheduleFocusDimensionsUpdate();
    }
    timerBar.classList.remove('timer-bar--earnings-split');
    timerDisplay.classList.remove('timer-display--earnings-split');
    timerDisplay.title = 'Switch between task, session, and earnings';
    const displayMs = state.timerView === 'session'
      ? getSessionDisplayMs()
      : getTaskDisplayMs(current);
    timerDisplay.textContent = formatTime(displayMs);
    timerDisplay.classList.toggle('paused', !state.isRunning && !state.limitExpired);
    timerDisplay.classList.toggle('expired', isTimerDisplayExpired());
  }
  timerBar.classList.toggle('is-running', state.isRunning);
  pauseBtn.classList.toggle('is-paused', !state.isRunning);
  pauseBtn.title = `${state.isRunning ? 'Pause' : 'Resume'} (${shortcutLabel('sprintPause')})`;
  pauseBtn.setAttribute('aria-label', state.isRunning ? 'Pause' : 'Resume');
  updateSkipButtonState();
  updateTimerBarControlLabels();
  syncOpenSessionDrawer();
  updateDesignSprintBarProgress();
  updateDesignSprintFullscreenClock();
  syncDesignSprintApproachGlow();
}

function setExpiredUI(active) {
  state.limitExpired = active;
  backToEditBtn.classList.toggle('hidden', active);
  if (focusStack) {
    focusStack.classList.toggle(
      'focus-stack--design-sprint-expire',
      active && isDesignSprintFocus(),
    );
  }
  window.slashIt.setScreenOverlay(active);
  if (!active) {
    expiredActions.classList.add('hidden');
    extendPanel.classList.add('hidden');
  } else if (extendPanel.classList.contains('hidden')) {
    expiredActions.classList.remove('hidden');
  }
  updateTimerBarExpandedLayout();
  invalidateFocusBarWidthCache();
  updateTimerDisplay();
  scheduleFocusDimensionsUpdate();
}

function showExtendPanel() {
  expiredActions.classList.add('hidden');
  extendPanel.classList.remove('hidden');
  extendInput.value = '5m';
  extendInput.focus();
  extendInput.select();
  invalidateFocusBarWidthCache();
  scheduleFocusDimensionsUpdate();
}

function hideExtendPanel() {
  extendPanel.classList.add('hidden');
  if (state.limitExpired) {
    expiredActions.classList.remove('hidden');
  }
  invalidateFocusBarWidthCache();
  scheduleFocusDimensionsUpdate();
}

function resetTaskTimerState() {
  state.elapsedMs = 0;
  state.taskOvertimeMode = false;
  clearTaskAlertAndOvertimeState();
}

function clearTaskAlertAndOvertimeState() {
  state.taskOvertimeMode = false;
  if (state.limitExpiredKind !== 'task') return;
  state.limitExpired = false;
  state.limitExpiredKind = null;
  setExpiredUI(false);
}

function startNextTaskFresh(task) {
  task.elapsedMs = 0;
  task.taskOvertimeMode = false;
  task.skipped = false;
  state.elapsedMs = 0;
  state.taskOvertimeMode = false;
  state.sessionStartMs = null;
  if (state.limitExpiredKind === 'task') {
    state.limitExpired = false;
    state.limitExpiredKind = null;
    setExpiredUI(false);
  }
}

function restoreTaskTimerFromTask(task) {
  state.elapsedMs = task.elapsedMs || 0;
  state.taskOvertimeMode = !!task.taskOvertimeMode;

  const taskAtLimit = task.limitMs && !state.taskOvertimeMode && state.elapsedMs >= task.limitMs;

  if (taskAtLimit) {
    if (isDesignSprintFocus()) {
      handleLimitExpired();
      return;
    }
    state.limitExpired = true;
    state.limitExpiredKind = 'task';
    setExpiredUI(true);
  } else {
    clearTaskAlertAndOvertimeState();
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getSourceMetaFromSession(session) {
  if (!session) return null;
  return {
    sourceSessionId: session.id,
    sourceSessionName: session.name,
  };
}

function getSourceMetaFromListId(listId) {
  if (!isPlannedList(listId)) return null;
  return getSourceMetaFromSession(getPlannedSession(getPlannedSessionIdFromListId(listId)));
}

function toSessionTaskFromBraindump(task, sourceMeta = null) {
  const payload = {
    text: task.text,
    completed: !!task.completed,
    limitMs: task.limitMs ?? null,
    windowStartMinutes: task.windowStartMinutes ?? null,
    scheduledDate: isDateKey(task.scheduledDate) ? task.scheduledDate : null,
    durationMs: task.completed ? (task.durationMs ?? null) : null,
    elapsedMs: 0,
    taskOvertimeMode: false,
    skipped: false,
    notes: task.notes,
    attachments: task.attachments,
    subtasks: task.subtasks,
    ganttColor: task.ganttColor,
    ganttColorCustom: !!task.ganttColorCustom,
    hourlyRateEnabled: !!task.hourlyRateEnabled,
    hourlyRate: task.hourlyRate,
    billableRoundMinutes: task.billableRoundMinutes,
    billableRoundScope: task.billableRoundScope,
  };
  if (task.historyRecorded) payload.historyRecorded = true;
  if (task.billableDurationMs != null) payload.billableDurationMs = task.billableDurationMs;
  if (typeof task?.createdAt === 'number') payload.createdAt = task.createdAt;
  const sessionTask = normalizeSessionTask(payload);
  if (sourceMeta) {
    sessionTask.sourceSessionId = sourceMeta.sourceSessionId;
    sessionTask.sourceSessionName = sourceMeta.sourceSessionName;
  }
  return sessionTask;
}

function toBraindumpTaskFromSession(task) {
  const payload = {
    text: task.text,
    limitMs: task.limitMs ?? null,
    windowStartMinutes: task.windowStartMinutes ?? null,
    scheduledDate: isDateKey(task.scheduledDate) ? task.scheduledDate : null,
    notes: task.notes,
    attachments: task.attachments,
    subtasks: task.subtasks,
    ganttColor: task.ganttColor,
    ganttColorCustom: !!task.ganttColorCustom,
    hourlyRateEnabled: !!task.hourlyRateEnabled,
    hourlyRate: task.hourlyRate,
    billableRoundMinutes: task.billableRoundMinutes,
    billableRoundScope: task.billableRoundScope,
  };
  if (task.completed) {
    payload.completed = true;
    payload.durationMs = task.durationMs ?? null;
  }
  if (task.historyRecorded) payload.historyRecorded = true;
  if (task.billableDurationMs != null) payload.billableDurationMs = task.billableDurationMs;
  if (typeof task?.createdAt === 'number') payload.createdAt = task.createdAt;
  return normalizeBraindumpTask(payload);
}

function convertTaskForMove(task, fromList, toList) {
  if (fromList === toList) return task;
  if (toList === 'session') {
    const sourceMeta = isPlannedList(fromList) ? getSourceMetaFromListId(fromList) : null;
    return toSessionTaskFromBraindump(task, sourceMeta);
  }
  if (fromList === 'session') return toBraindumpTaskFromSession(task);
  return task;
}

function moveTasks(items, toList, toIndex) {
  const resolved = items
    .map(({ list, index }) => ({
      fromList: list,
      fromIndex: index,
      task: getTasksForList(list)[index],
    }))
    .filter((entry) => entry.task);

  if (resolved.length === 0) return;

  const moved = resolved.map(({ fromList, task }) => {
    const converted = convertTaskForMove(task, fromList, toList);
    if (
      fromList === 'session'
      && toList !== 'session'
      && isLabsFeatureEnabled('scheduler')
      && taskScheduledOnDate(task, todayDateKey())
    ) {
      clearTaskSchedule(converted);
    }
    return converted;
  });

  const targetBefore = getTasksForList(toList);
  let insertAt = Math.max(0, Math.min(toIndex, targetBefore.length));
  const removedBeforeInsert = resolved.filter(
    ({ fromList, fromIndex }) => fromList === toList && fromIndex < toIndex,
  ).length;
  insertAt = Math.max(0, insertAt - removedBeforeInsert);

  const indicesByList = {};
  resolved.forEach(({ fromList, fromIndex }) => {
    if (!indicesByList[fromList]) indicesByList[fromList] = [];
    indicesByList[fromList].push(fromIndex);
  });

  Object.keys(indicesByList).forEach((listId) => {
    const uniqueIndices = [...new Set(indicesByList[listId])].sort((a, b) => b - a);
    const source = getTasksForList(listId);
    uniqueIndices.forEach((index) => {
      if (index >= 0 && index < source.length) source.splice(index, 1);
    });
  });

  const target = getTasksForList(toList);
  target.splice(Math.min(insertAt, target.length), 0, ...moved);
  clearSelection();
  persist();
  renderEditView();
}

function moveTask(fromList, fromIndex, toList, toIndex) {
  moveTasks([{ list: fromList, index: fromIndex }], toList, toIndex);
}

function moveSelectedTasksToSources(items) {
  const resolved = items
    .map(({ list, index }) => ({
      fromList: list,
      fromIndex: index,
      task: getTasksForList(list)[index],
    }))
    .filter((entry) => entry.task && entry.fromList === 'session');

  if (resolved.length === 0) return;

  const byTarget = {};
  resolved.forEach(({ fromIndex, task }) => {
    const targetListId = getSourceListIdForTask(task);
    if (!byTarget[targetListId]) byTarget[targetListId] = [];
    byTarget[targetListId].push({ fromIndex, task });
  });

  const uniqueIndices = [...new Set(resolved.map((entry) => entry.fromIndex))].sort((a, b) => b - a);
  uniqueIndices.forEach((index) => {
    const task = state.sessionTasks[index];
    if (task) state.selectedTasks.delete(task);
    if (index >= 0 && index < state.sessionTasks.length) {
      state.sessionTasks.splice(index, 1);
    }
  });

  Object.keys(byTarget).forEach((targetListId) => {
    const target = getTasksForList(targetListId);
    byTarget[targetListId].forEach(({ task }) => {
      target.push(braindumpTaskFromQueueReturn(task));
    });
  });

  if (state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }

  clearSelection();
  persist();
  renderEditView();
}

const DROP_LINE_GAP_PX = 5;
const DROP_LINE_HEIGHT_PX = 1;
const DROP_LINE_SLOT_PX = DROP_LINE_GAP_PX * 2 + DROP_LINE_HEIGHT_PX;
const DROP_HYSTERESIS_PX = 12;

let dropIndicatorState = null;

function clearDropIndicators() {
  document.querySelectorAll('.task-drop-indicator').forEach((el) => el.remove());
  document.querySelectorAll('.session-drop-indicator').forEach((el) => el.remove());
  dropIndicatorState = null;
  sessionDropIndicatorState = null;
}

function getInsertAtForTaskPosition(listId, taskIndex, task, insertBefore) {
  const isSession = listId === 'session';
  const isCompleted = isSession && task.completed;
  if (isSession && isCompleted) {
    if (insertBefore) return getSessionActiveInsertIndex();
    return taskIndex + 1;
  }
  return insertBefore ? taskIndex : taskIndex + 1;
}

function showDropIndicatorAbsolute(listEl, top, insertAt) {
  let indicator = listEl.querySelector('.task-drop-indicator');
  if (!indicator) {
    indicator = document.createElement('li');
    indicator.className = 'task-drop-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    listEl.appendChild(indicator);
  }
  const topPx = `${top}px`;
  if (indicator.dataset.insertAt === String(insertAt) && indicator.style.top === topPx) return;
  indicator.dataset.insertAt = String(insertAt);
  indicator.style.top = topPx;
}

function getInsertIndexFromIndicator(listEl, listId) {
  const indicator = listEl.querySelector('.task-drop-indicator');
  if (indicator?.dataset.insertAt != null) {
    return Number(indicator.dataset.insertAt);
  }
  return getListEndInsertIndex(listEl, listId);
}

function makeDropGap(insertAt, gapStart, gapEnd, centerY) {
  const gapSize = Math.max(0, gapEnd - gapStart);
  const top = gapStart + (gapSize - DROP_LINE_SLOT_PX) / 2;
  return { insertAt, centerY, top };
}

function buildDropGaps(listEl, listId) {
  const taskItems = [...listEl.querySelectorAll(':scope > .task-item')];
  if (taskItems.length === 0) {
    const listRect = listEl.getBoundingClientRect();
    return [{ insertAt: 0, centerY: listRect.top, top: 0 }];
  }

  const gaps = [];
  const first = taskItems[0];
  const firstIndex = Number(first.dataset.taskIndex);
  const firstTask = getTasksForList(listId)[firstIndex];
  const firstRect = first.getBoundingClientRect();
  const beforeFirstEnd = first.offsetTop;
  const beforeFirstStart = Math.max(0, beforeFirstEnd - DROP_LINE_SLOT_PX);
  gaps.push(makeDropGap(
    getInsertAtForTaskPosition(listId, firstIndex, firstTask, true),
    beforeFirstStart,
    beforeFirstEnd,
    firstRect.top - DROP_LINE_SLOT_PX / 2,
  ));

  for (let i = 0; i < taskItems.length - 1; i += 1) {
    const curr = taskItems[i];
    const next = taskItems[i + 1];
    const nextIndex = Number(next.dataset.taskIndex);
    const nextTask = getTasksForList(listId)[nextIndex];
    const currRect = curr.getBoundingClientRect();
    const nextRect = next.getBoundingClientRect();
    const gapStart = curr.offsetTop + curr.offsetHeight;
    const gapEnd = next.offsetTop;
    gaps.push(makeDropGap(
      getInsertAtForTaskPosition(listId, nextIndex, nextTask, true),
      gapStart,
      gapEnd,
      (currRect.bottom + nextRect.top) / 2,
    ));
  }

  const last = taskItems[taskItems.length - 1];
  const lastRect = last.getBoundingClientRect();
  const afterLastStart = last.offsetTop + last.offsetHeight;
  const afterLastEnd = afterLastStart + DROP_LINE_SLOT_PX;
  gaps.push(makeDropGap(
    getListEndInsertIndex(listEl, listId),
    afterLastStart,
    afterLastEnd,
    lastRect.bottom + DROP_LINE_SLOT_PX / 2,
  ));

  return gaps;
}

function showSessionDropIndicator(listEl, top, insertAt) {
  let indicator = listEl.querySelector('.session-drop-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'session-drop-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    listEl.appendChild(indicator);
  }
  const topPx = `${top}px`;
  if (indicator.dataset.insertAt === String(insertAt) && indicator.style.top === topPx) return;
  indicator.dataset.insertAt = String(insertAt);
  indicator.style.top = topPx;
}

function reorderableSessionBlocks(listEl) {
  return [...listEl.querySelectorAll(':scope > .planned-session:not(.planned-session--in-queue):not(.planned-session--templates)')];
}

function buildSessionDropGaps(listEl) {
  const blocks = reorderableSessionBlocks(listEl);
  if (blocks.length <= 1) return [];

  const gaps = [];
  for (let i = 0; i < blocks.length - 1; i += 1) {
    const curr = blocks[i];
    const next = blocks[i + 1];
    const currRect = curr.getBoundingClientRect();
    const nextRect = next.getBoundingClientRect();
    const gapStart = curr.offsetTop + curr.offsetHeight;
    const gapEnd = next.offsetTop;
    gaps.push(makeDropGap(
      i + 1,
      gapStart,
      gapEnd,
      (currRect.bottom + nextRect.top) / 2,
    ));
  }

  const last = blocks[blocks.length - 1];
  const lastRect = last.getBoundingClientRect();
  const afterLastStart = last.offsetTop + last.offsetHeight;
  const afterLastEnd = afterLastStart + DROP_LINE_SLOT_PX;
  gaps.push(makeDropGap(
    blocks.length,
    afterLastStart,
    afterLastEnd,
    lastRect.bottom + DROP_LINE_SLOT_PX / 2,
  ));

  return gaps;
}

function pickSessionDropGap(gaps, clientY, listEl) {
  let closest = gaps[0];
  let closestDist = Math.abs(clientY - closest.centerY);
  for (let i = 1; i < gaps.length; i += 1) {
    const dist = Math.abs(clientY - gaps[i].centerY);
    if (dist < closestDist) {
      closest = gaps[i];
      closestDist = dist;
    }
  }

  if (sessionDropIndicatorState?.listEl === listEl) {
    const currentDist = Math.abs(clientY - sessionDropIndicatorState.centerY);
    if (closest.insertAt !== sessionDropIndicatorState.insertAt
      && closestDist + DROP_HYSTERESIS_PX >= currentDist) {
      return sessionDropIndicatorState;
    }
  }

  return closest;
}

function updateSessionDropIndicator(listEl, clientY) {
  const gaps = buildSessionDropGaps(listEl);
  if (gaps.length === 0) return;
  const chosen = pickSessionDropGap(gaps, clientY, listEl);
  sessionDropIndicatorState = {
    listEl,
    insertAt: chosen.insertAt,
    top: chosen.top,
    centerY: chosen.centerY,
  };
  showSessionDropIndicator(listEl, chosen.top, chosen.insertAt);
}

function getSessionInsertIndexFromDrop(listEl) {
  const blocks = reorderableSessionBlocks(listEl);
  const indicator = listEl.querySelector('.session-drop-indicator');
  const domInsertAt = indicator?.dataset.insertAt != null
    ? Number(indicator.dataset.insertAt)
    : blocks.length;

  if (blocks.length === 0) return getFirstNonReservedPlannedIndex();

  if (domInsertAt >= blocks.length) {
    const lastId = blocks[blocks.length - 1].dataset.sessionId;
    return getPlannedSessionIndex(lastId) + 1;
  }

  const targetId = blocks[domInsertAt].dataset.sessionId;
  return getPlannedSessionIndex(targetId);
}

function setupPlannedSessionsReorder(listEl = plannedSessionsList) {
  if (!listEl || listEl.dataset.reorderSetup) return;
  listEl.dataset.reorderSetup = 'true';

  listEl.addEventListener('dragover', (e) => {
    if (!isSessionReorderDragActive()) return;
    e.preventDefault();
    updateSessionDropIndicator(listEl, e.clientY);
  });

  listEl.addEventListener('dragleave', (e) => {
    if (!listEl.contains(e.relatedTarget)) {
      document.querySelectorAll('.session-drop-indicator').forEach((el) => el.remove());
      sessionDropIndicatorState = null;
    }
  });

  listEl.addEventListener('drop', (e) => {
    if (!isSessionReorderDragActive()) return;
    e.preventDefault();
    const sessionId = decodeSessionReorderPayload(e.dataTransfer.getData('text/plain'));
    if (!sessionId) {
      clearDropIndicators();
      sessionReorderDragId = null;
      return;
    }
    const insertAt = getSessionInsertIndexFromDrop(listEl);
    clearDropIndicators();
    sessionReorderDragId = null;
    movePlannedSession(sessionId, insertAt);
  });
}

function pickDropGap(gaps, clientY, listEl) {
  let closest = gaps[0];
  let closestDist = Math.abs(clientY - closest.centerY);
  for (let i = 1; i < gaps.length; i += 1) {
    const dist = Math.abs(clientY - gaps[i].centerY);
    if (dist < closestDist) {
      closest = gaps[i];
      closestDist = dist;
    }
  }

  if (dropIndicatorState?.listEl === listEl) {
    const currentDist = Math.abs(clientY - dropIndicatorState.centerY);
    if (closest.insertAt !== dropIndicatorState.insertAt
      && closestDist + DROP_HYSTERESIS_PX >= currentDist) {
      return dropIndicatorState;
    }
  }

  return closest;
}

function updateListDropIndicator(listEl, listId, clientY) {
  const chosen = pickDropGap(buildDropGaps(listEl, listId), clientY, listEl);
  dropIndicatorState = {
    listEl,
    insertAt: chosen.insertAt,
    top: chosen.top,
    centerY: chosen.centerY,
  };
  showDropIndicatorAbsolute(listEl, chosen.top, chosen.insertAt);
}

function getListEndInsertIndex(listEl, listId) {
  if (listId !== 'session') return getTasksForList(listId).length;
  const taskItems = [...listEl.querySelectorAll(':scope > .task-item')];
  const lastItem = taskItems[taskItems.length - 1];
  if (lastItem?.classList.contains('task-item--completed')) {
    return getTasksForList(listId).length;
  }
  return getSessionActiveInsertIndex();
}

function getInsertIndexFromListDrop(listEl, listId) {
  return getInsertIndexFromIndicator(listEl, listId);
}

function setupListDropZone(listEl, listId) {
  listEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    updateListDropIndicator(listEl, listId, e.clientY);
  });
  listEl.addEventListener('dragleave', (e) => {
    if (!listEl.contains(e.relatedTarget)) {
      clearDropIndicators();
    }
  });
  listEl.addEventListener('drop', (e) => {
    e.preventDefault();
    if (decodeSessionReorderPayload(e.dataTransfer.getData('text/plain'))) {
      clearDropIndicators();
      return;
    }
    const payload = decodeDragPayload(e.dataTransfer.getData('text/plain'));
    if (!payload) {
      clearDropIndicators();
      return;
    }
    const insertAt = getInsertIndexFromListDrop(listEl, listId);
    clearDropIndicators();
    moveTasks(payload.items, listId, insertAt);
  });
}

function setupListSelectionClear(listEl) {
  listEl.addEventListener('click', (e) => {
    if (e.target.closest('.task-item')) return;
    clearSelection();
  });
}

function clearSessionExpandTimer() {
  if (sessionExpandTimer) {
    clearTimeout(sessionExpandTimer);
    sessionExpandTimer = null;
  }
}

function setupSessionHeaderDropZone(sessionBlock, listId, sessionId, isExpanded) {
  const header = sessionBlock.querySelector('.planned-session-header');
  if (!header) return;

  header.addEventListener('dragover', (e) => {
    if (isSessionReorderDragActive()) return;
    e.preventDefault();
    e.stopPropagation();
    header.classList.add('drag-over-session');
    if (!isExpanded) {
      clearSessionExpandTimer();
      sessionExpandTimer = setTimeout(() => {
        sessionExpandTimer = null;
        expandSession(sessionId);
      }, SESSION_EXPAND_DELAY_MS);
    }
  });

  header.addEventListener('dragleave', (e) => {
    if (!header.contains(e.relatedTarget)) {
      header.classList.remove('drag-over-session');
      clearSessionExpandTimer();
    }
  });

  header.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    header.classList.remove('drag-over-session');
    clearSessionExpandTimer();
    if (decodeSessionReorderPayload(e.dataTransfer.getData('text/plain'))) return;
    const payload = decodeDragPayload(e.dataTransfer.getData('text/plain'));
    if (!payload) return;
    moveTasks(payload.items, listId, getTasksForList(listId).length);
  });
}

function hideTaskContextMenu() {
  taskContextMenu.classList.add('hidden');
  taskContextMenu.style.visibility = '';
  taskContextMenuTarget = null;
}

function hideSessionContextMenu() {
  sessionContextMenu.classList.add('hidden');
  sessionContextMenu.style.visibility = '';
  sessionContextMenuTarget = null;
}

function hideAllContextMenus() {
  hideTaskContextMenu();
  hideSessionContextMenu();
}

function positionContextMenu(menuEl, clientX, clientY) {
  menuEl.classList.remove('hidden');
  menuEl.style.visibility = 'hidden';
  menuEl.style.left = '0px';
  menuEl.style.top = '0px';

  const menuRect = menuEl.getBoundingClientRect();
  const padding = 8;
  let x = clientX;
  let y = clientY;

  if (x + menuRect.width > window.innerWidth - padding) {
    x = window.innerWidth - menuRect.width - padding;
  }
  if (y + menuRect.height > window.innerHeight - padding) {
    y = window.innerHeight - menuRect.height - padding;
  }

  menuEl.style.left = `${Math.max(padding, x)}px`;
  menuEl.style.top = `${Math.max(padding, y)}px`;
  menuEl.style.visibility = 'visible';
}

function showTaskContextMenu(e, listId, taskIndex) {
  e.preventDefault();
  e.stopPropagation();
  hideSessionContextMenu();
  hideTemplateAutocomplete();
  const tasks = getTasksForList(listId);
  const task = tasks[taskIndex];
  if (!task) return;

  if (!state.selectedTasks.has(task)) {
    selectOnly(task, listId);
  }

  taskContextMenuTarget = { listId, taskIndex };
  const selectionCount = state.selectedTasks.size;
  const completableCount = getCompletableSelectedCount();
  const uncompletableCount = getUncompletableSelectedCount();
  const showComplete = completableCount > 0;
  const showIncomplete = uncompletableCount > 0;

  taskContextCompleteBtn.classList.toggle('hidden', !showComplete);
  taskContextCompleteBtn.querySelector('span').textContent = completableCount > 1
    ? `Complete ${completableCount} tasks`
    : 'Complete task';
  if (taskContextIncompleteBtn) {
    taskContextIncompleteBtn.classList.toggle('hidden', !showIncomplete);
    taskContextIncompleteBtn.querySelector('span').textContent = uncompletableCount > 1
      ? `Mark ${uncompletableCount} tasks incomplete`
      : 'Mark incomplete';
  }
  taskContextEditDetailsBtn.classList.toggle('hidden', selectionCount > 1);
  taskContextConvertSessionBtn.classList.toggle('hidden', selectionCount > 1);
  taskContextDeleteBtn.querySelector('span').textContent = selectionCount > 1
    ? `Delete ${selectionCount} tasks`
    : 'Delete';
  positionContextMenu(taskContextMenu, e.clientX, e.clientY);
}

function showSessionContextMenu(e, sessionId) {
  e.preventDefault();
  e.stopPropagation();
  hideTaskContextMenu();
  hideTemplateAutocomplete();
  closePlannedSessionsFilterMenu();
  sessionContextMenuTarget = { sessionId };

  const session = getPlannedSession(sessionId);
  const isBraindump = isReservedPlannedSession(sessionId);
  if (sessionContextFocusBtn) {
    sessionContextFocusBtn.querySelector('span').textContent = sessionFocusId === sessionId
      ? 'Exit session focus'
      : 'Session focus';
  }
  if (sessionContextPinBtn) {
    sessionContextPinBtn.classList.toggle('hidden', isBraindump);
    if (!isBraindump) {
      sessionContextPinBtn.querySelector('span').textContent = session?.pinned
        ? 'Unpin session'
        : 'Pin session';
    }
  }
  if (sessionContextSaveLaterBtn) {
    sessionContextSaveLaterBtn.classList.toggle('hidden', isBraindump);
    if (!isBraindump) {
      sessionContextSaveLaterBtn.querySelector('span').textContent = isSessionSavedForLater(session)
        ? 'Move back to sessions'
        : 'Save for later';
    }
  }

  positionContextMenu(sessionContextMenu, e.clientX, e.clientY);
}

function addAllFromSession(sessionId) {
  const session = getPlannedSession(sessionId);
  const queued = sessionTasksForQueue(session);
  if (!session || queued.length === 0) return;

  const sourceMeta = getSourceMetaFromSession(session);
  const insertAt = getSessionActiveInsertIndex();
  const queuedSet = new Set(queued);
  state.sessionTasks.splice(
    insertAt,
    0,
    ...queued.map((task) => toSessionTaskFromBraindump(task, sourceMeta)),
  );
  session.tasks = session.tasks.filter((task) => !queuedSet.has(task));
  persist();
  renderEditView();
}

function renderQueueSessionWindowBadge(sessionId) {
  const session = getSessionWithWindow(sessionId);
  if (!session || session.windowStartMinutes == null || session.windowEndMinutes == null) return '';
  const range = `${formatClockMinutes(session.windowStartMinutes)}–${formatClockMinutes(session.windowEndMinutes)}`;
  const totalMs = getQueueSessionEstimateTotalMs(sessionId);
  const windowMs = getSessionWindowDurationMs(session);
  const over = !!(totalMs && windowMs && totalMs > windowMs);
  const title = over
    ? sessionWindowFitText(totalMs, windowMs)
    : `Session window ${range}`;
  const overClass = over ? ' session-window-badge--over' : '';
  const editable = !!getPlannedSession(sessionId);
  if (!editable) {
    return `<span class="session-window-badge${overClass}" title="${escapeHtml(title)}">${escapeHtml(range)}</span>`;
  }
  return `
    <button
      type="button"
      class="session-window-badge${overClass}"
      data-session-id="${escapeHtml(sessionId)}"
      title="${escapeHtml(title)}"
      aria-label="${escapeHtml(title)}"
    >${escapeHtml(range)}</button>
  `;
}

function queueGroupActionIcon(kind) {
  if (kind === 'back') {
    return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
  }
  return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="M6 6l12 12"/></svg>';
}

function appendQueueGroupHeader(listEl, task) {
  const li = document.createElement('li');
  const sessionId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
  const sessionName = task.sourceSessionName || 'Session';
  li.className = 'queue-session-group-header';
  li.innerHTML = `
    <span class="queue-session-group-name">${escapeHtml(sessionName)}</span>
    <div class="queue-session-group-actions">
      <button type="button" class="section-action-btn" data-queue-back="${escapeHtml(sessionId)}" data-tutorial="move-back" aria-label="Move ${escapeHtml(sessionName)} back">
        ${queueGroupActionIcon('back')}
        <span>Back</span>
      </button>
      <button type="button" class="section-action-btn" data-queue-clear="${escapeHtml(sessionId)}" data-tutorial="clear-tasks" aria-label="Clear ${escapeHtml(sessionName)}">
        ${queueGroupActionIcon('clear')}
        <span>Clear</span>
      </button>
    </div>
  `;
  listEl.appendChild(li);
}

function renderTaskList(listEl, listId, options = {}) {
  listEl.innerHTML = '';
  const isSession = listId === 'session';
  const isPlanned = isPlannedList(listId);
  const tasks = getTasksForList(listId);
  const indices = isSession
    ? getSessionEditIndices()
    : tasks.map((_, index) => index);
  const incompleteCount = isSession ? getSessionIncompleteIndices().length : 0;
  const hidePastScheduleTasks = isPlanned && getPlannedSessionIdFromListId(listId) === BRAINDUMP_SESSION_ID;
  let previousSourceSessionId;

  indices.forEach((taskIndex, displayIndex) => {
    const task = tasks[taskIndex];
    if (!task || (hidePastScheduleTasks && scheduleTaskHiddenFromList(task))) return;
    if (isSession) {
      const sourceId = task.sourceSessionId || BRAINDUMP_SESSION_ID;
      if (sourceId !== previousSourceSessionId) {
        appendQueueGroupHeader(listEl, {
          sourceSessionId: sourceId,
          sourceSessionName: task.sourceSessionName || (sourceId === BRAINDUMP_SESSION_ID ? 'Braindump' : 'Session'),
        });
        previousSourceSessionId = sourceId;
      }
    }

    const isCompleted = !!task.completed;
    const li = document.createElement('li');
    li.className = `task-item task-item--${isSession ? 'session' : 'planned'}`;
    if (isCompleted) li.classList.add('task-item--completed');
    if (isCompleted && displayIndex === incompleteCount && incompleteCount > 0) {
      li.classList.add('task-item--completed-first');
    }
    li.draggable = !isCompleted;
    li.dataset.listId = listId;
    li.dataset.taskIndex = String(taskIndex);
    if (state.selectedTasks.has(task)) {
      li.classList.add('selected');
    }

    const placementSession = sessionForTaskPlacement(listId, task);
    const limitFieldHtml = isSession
      ? getEditTaskTimeHtml(task, isCompleted, placementSession)
      : getEditTaskLimitInputHtml(task, placementSession);
    const scheduleOntoChart = !!options.scheduleOntoChart && !isCompleted && !taskIsScheduled(task);
    const alreadyOnTodaySchedule = isLabsFeatureEnabled('scheduler') && taskScheduledForToday(task);
    const moveToSessionHtml = isSession || (options.omitMoveToQueue && !scheduleOntoChart) || alreadyOnTodaySchedule
      ? ''
      : `<button class="task-move-to-session" type="button" title="${scheduleOntoChart ? 'Add to today' : 'Move to queue'}" aria-label="${scheduleOntoChart ? 'Add to today' : 'Move to queue'}">
          <span class="task-arrow"></span>
        </button>`;
    const leadControlHtml = isSession
      ? `<button class="task-move-to-braindump" type="button" title="Move to planned session" aria-label="Move to planned session">
          <span class="task-arrow task-arrow--back"></span>
        </button>`
      : '';

    const notesIndicatorHtml = taskHasNotes(task)
      ? '<span class="task-notes-indicator" aria-hidden="true"></span>'
      : '';
    const pillColor = isDateKey(task.scheduledDate) ? weekdayColorValue(task.scheduledDate) : null;
    const overdue = hidePastScheduleTasks && scheduleTaskOverdue(task);
    const pillLabel = overdue ? 'Overdue' : formatCalendarDatePill(task.scheduledDate);
    const pillTitle = overdue
      ? `Overdue. Open the week of ${formatCalendarDatePill(task.scheduledDate)}`
      : 'Open this week';
    const datePill = (isPlanned || isSession) && pillColor
      ? `<button type="button" class="task-date-pill${overdue ? ' task-date-pill--overdue' : ''}" data-scheduled-date="${escapeHtml(task.scheduledDate)}" style="--pill-color:${overdue ? 'var(--danger)' : pillColor}" title="${escapeHtml(pillTitle)}" aria-label="${escapeHtml(pillTitle)}">${escapeHtml(pillLabel)}</button>`
      : '';
    const taskNameHtml = `<span class="task-text">${escapeHtml(task.text)}</span>${taskSubtaskBadgeHtml(task)}`;
    const taskTextHtml = datePill
      ? `<span class="task-text-line">${datePill}${taskNameHtml}</span>`
      : `<span class="task-text-line">${taskNameHtml}</span>`;

    li.innerHTML = `
      ${leadControlHtml}
      <span class="task-text-cell">
        ${notesIndicatorHtml}
        ${taskTextHtml}
      </span>
      ${limitFieldHtml}
      ${moveToSessionHtml}
    `;

    li.querySelector('.task-text').addEventListener('dblclick', (e) => {
      e.stopPropagation();
      openTaskDetailModal(listId, taskIndex);
    });
    const datePillBtn = li.querySelector('.task-date-pill');
    if (datePillBtn) {
      const releaseRowDrag = () => {
        if (!isCompleted) li.draggable = true;
      };
      const openWeekFromPill = () => {
        const date = datePillBtn.getAttribute('data-scheduled-date');
        ganttSuppressBackdropClick = true;
        const pillSessionId = isPlanned
          ? getPlannedSessionIdFromListId(listId)
          : (getPlannedSession(task.sourceSessionId) ? task.sourceSessionId : BRAINDUMP_SESSION_ID);
        openGanttChart('planned', pillSessionId, { view: 'week', date });
        setTimeout(() => {
          ganttSuppressBackdropClick = false;
        }, 0);
      };
      datePillBtn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        li.draggable = false;
      });
      datePillBtn.addEventListener('pointerup', (e) => {
        if (e.button !== 0) return;
        releaseRowDrag();
        const rect = datePillBtn.getBoundingClientRect();
        const inside = e.clientX >= rect.left && e.clientX <= rect.right
          && e.clientY >= rect.top && e.clientY <= rect.bottom;
        if (!inside) return;
        e.preventDefault();
        e.stopPropagation();
        openWeekFromPill();
      });
      datePillBtn.addEventListener('pointercancel', releaseRowDrag);
      datePillBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        releaseRowDrag();
        if (!ganttModal.classList.contains('hidden') && isGanttWeekView()) return;
        openWeekFromPill();
      });
    }
    li.addEventListener('contextmenu', (e) => {
      showTaskContextMenu(e, listId, taskIndex);
    });
    li.addEventListener('click', (e) => {
      if (e.target.closest('button, input, .task-limit-input')) return;
      playClickSound();
      if (e.shiftKey) {
        selectRange(task, listId);
      } else if (e.metaKey || e.ctrlKey) {
        toggleSelection(task, listId);
      } else {
        selectOnly(task, listId);
      }
    });

    if (isPlanned) {
      const moveBtn = li.querySelector('.task-move-to-session');
      if (moveBtn) {
        moveBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
        moveBtn.addEventListener('mousedown', (e) => e.stopPropagation());
        moveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const items = getDragItems(listId, taskIndex);
          if (options.scheduleOntoChart) scheduleTasksAtNow(items);
          else moveTasks(items, 'session', getSessionActiveInsertIndex());
        });
      }
      wireTaskLimitInput(li, listId, taskIndex);
    }

    if (isSession) {
      const moveBackBtn = li.querySelector('.task-move-to-braindump');
      moveBackBtn.addEventListener('mousedown', (e) => e.stopPropagation());
      moveBackBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        moveSelectedTasksToSources(getDragItems(listId, taskIndex));
      });

      if (!isCompleted) wireTaskLimitInput(li, listId, taskIndex);
    }

    li.addEventListener('dragstart', (e) => {
      if (isCompleted || e.target.closest('button, input')) {
        e.preventDefault();
        return;
      }
      const dragItems = getDragItems(listId, taskIndex);
      li.classList.add('dragging');
      if (dragItems.length > 1) {
        document.querySelectorAll('.task-item.selected').forEach((el) => el.classList.add('dragging'));
      }
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', encodeDragPayload(dragItems));
    });
    li.addEventListener('dragend', () => {
      document.querySelectorAll('.task-item.dragging').forEach((el) => el.classList.remove('dragging'));
      clearSessionExpandTimer();
      clearDropIndicators();
      document.querySelectorAll('.planned-session-header.drag-over-session').forEach((el) => {
        el.classList.remove('drag-over-session');
      });
    });

    listEl.appendChild(li);
  });
}

function renderPlannedSessionName(session, isExpanded) {
  const isRenaming = state.renamingSessionId === session.id && !isReservedPlannedSession(session.id);
  if (isRenaming) {
    return `<input
      class="planned-session-name-input"
      type="text"
      value="${escapeHtml(session.name)}"
      data-session-id="${escapeHtml(session.id)}"
      aria-label="Session name"
    />`;
  }
  return `<span class="planned-session-name">${escapeHtml(session.name)}</span>`;
}

function renderPlannedSessionArchiveButton(session) {
  if (isReservedPlannedSession(session.id)) return '';
  const quickDelete = metaKeyHeld;
  const label = quickDelete ? 'Delete session' : 'Archive session';
  const title = quickDelete ? 'Delete session forever' : 'Archive session';
  const icon = quickDelete ? '×' : '✓';
  const quickDeleteClass = quickDelete ? ' planned-session-archive-btn--quick-delete' : '';
  return `<button class="planned-session-archive-btn${quickDeleteClass}" type="button" aria-label="${label}" title="${title}">${icon}</button>`;
}

function updatePlannedSessionArchiveButtons() {
  document.querySelectorAll('.planned-session-archive-btn').forEach((btn) => {
    const quickDelete = metaKeyHeld;
    btn.textContent = quickDelete ? '×' : '✓';
    btn.classList.toggle('planned-session-archive-btn--quick-delete', quickDelete);
    btn.setAttribute('aria-label', quickDelete ? 'Delete session' : 'Archive session');
    btn.setAttribute('title', quickDelete ? 'Delete session forever' : 'Archive session');
  });
}

function setMetaKeyHeld(held) {
  if (metaKeyHeld === held) return;
  metaKeyHeld = held;
  updatePlannedSessionArchiveButtons();
}

function renderSessionAddTask(session) {
  const isOpen = state.activeAddSessionIds.has(session.id);
  const tutorialAttr = session.id === BRAINDUMP_SESSION_ID ? ' data-tutorial="new-task"' : '';
  if (!isOpen) {
    return `
      <button type="button" class="session-add-task-trigger" data-session-id="${escapeHtml(session.id)}"${tutorialAttr}>
        <span class="session-add-task-trigger-icon" aria-hidden="true">+</span>
        <span>NEW TASK</span>
      </button>
    `;
  }

  return `
    <form class="session-add-task-form" data-session-id="${escapeHtml(session.id)}"${tutorialAttr}>
      <input
        type="text"
        class="session-add-task-input"
        placeholder="New task"
        autocomplete="off"
        spellcheck="true"
      />
      <input
        type="text"
        class="session-add-limit-input limit-input"
        placeholder="20m"
        title="Optional time limit"
        autocomplete="off"
      />
    </form>
  `;
}

function setupSessionAddTask(block, session) {
  const trigger = block.querySelector('.session-add-task-trigger');
  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openSessionAddForm(session.id);
      state.addFocusSessionId = session.id;
      renderEditView();
    });
    return;
  }

  const form = block.querySelector('.session-add-task-form');
  if (!form) return;

  const textInput = form.querySelector('.session-add-task-input');
  const limitInput = form.querySelector('.session-add-limit-input');

  form.addEventListener('submit', (e) => e.preventDefault());

  form.addEventListener('keydown', (e) => {
    if (matchesShortcut(e, 'sendAllToQueue') || matchesShortcut(e, 'startSession')) return;

    const toQueue = matchesShortcut(e, 'addToQueue');
    const add = matchesShortcut(e, 'addTask');
    if (!toQueue && !add) return;

    e.preventDefault();
    e.stopPropagation();

    if (isSlashInput(textInput.value)) {
      applyTemplateFromInput(textInput, session.id, { toQueue });
      return;
    }

    if (toQueue) {
      submitPlannedTaskToQueue(session.id, textInput.value, limitInput.value);
      return;
    }

    submitPlannedSessionTask(session.id, textInput.value, limitInput.value);
  });

  textInput.addEventListener('input', () => {
    updateTemplateAutocomplete(textInput, session.id);
  });

  textInput.addEventListener('keydown', (e) => {
    if (templateAutocompleteState?.inputEl === textInput && !templateAutocomplete.classList.contains('hidden')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        moveTemplateAutocompleteHighlight(1);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        moveTemplateAutocompleteHighlight(-1);
        return;
      }
      if (e.key === 'Enter' || e.code === 'NumpadEnter' || matchesShortcut(e, 'addTask') || matchesShortcut(e, 'addToQueue')) {
        e.preventDefault();
        e.stopPropagation();
        applyTemplateFromInput(textInput, session.id, { toQueue: matchesShortcut(e, 'addToQueue') });
        return;
      }
    }

    if (e.key === 'Escape') {
      if (templateAutocompleteState?.inputEl === textInput && !templateAutocomplete.classList.contains('hidden')) {
        e.preventDefault();
        e.stopPropagation();
        hideTemplateAutocomplete();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      closeSessionAddForm(session.id);
      renderEditView();
    }
  });

  limitInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeSessionAddForm(session.id);
      renderEditView();
    }
  });
}

function renderPlannedSessionBlock(session, options = {}) {
  const onRail = !!options.omitSchedulerButton;
  const isExpanded = isSessionExpanded(session.id);
  const listId = listIdForSession(session.id);
  const block = document.createElement('div');
  block.className = `planned-session ${isExpanded ? 'planned-session--expanded' : 'planned-session--collapsed'}`;
  block.dataset.sessionId = session.id;
  const sendLabel = `Send all tasks from ${session.name} to Queue`;
  const queueableCount = sessionTasksForQueue(session).length;
  const isBraindump = session.id === BRAINDUMP_SESSION_ID;
  const isReserved = isReservedPlannedSession(session.id);
  const sendTutorialAttr = isBraindump ? ' data-tutorial="send-all-queue"' : '';
  const allowReorder = canReorderPlannedSessions();

  block.innerHTML = `
    <div class="planned-session-header">
      <button class="planned-session-toggle" type="button" aria-expanded="${isExpanded}" aria-label="${isExpanded ? 'Collapse' : 'Expand'} ${escapeHtml(session.name)}">
        <span class="planned-session-toggle-icon" aria-hidden="true"></span>
      </button>
      <div class="planned-session-title">
        ${renderPlannedSessionName(session, isExpanded)}
      </div>
      <div class="planned-session-header-actions">
        ${renderSessionEarningsBadge(session)}
        ${renderPlannedSessionArchiveButton(session)}
        <div class="planned-session-billable-group">
          ${renderSessionEstimateBadge(session)}
          ${renderSessionBillableButton(session, isBraindump ? 'billable' : null)}
        </div>
        <button
          type="button"
          class="session-send-to-queue-btn"
          data-session-id="${escapeHtml(session.id)}"
          ${sendTutorialAttr}
          ${queueableCount === 0 ? 'disabled' : ''}
          title="${escapeHtml(sendLabel)}"
          aria-label="${escapeHtml(sendLabel)}"
        ><span class="task-arrow" aria-hidden="true"></span></button>
      </div>
    </div>
    <div class="planned-session-body">
      <ul class="task-list" data-list="${escapeHtml(listId)}"></ul>
      <div class="planned-session-footer">
        <div class="session-add-task">
          ${renderSessionAddTask(session)}
        </div>
      </div>
    </div>
  `;

  const toggleBtn = block.querySelector('.planned-session-toggle');
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSession(session.id);
  });

  const header = block.querySelector('.planned-session-header');
  if (!isReserved && allowReorder) {
    header.setAttribute('draggable', 'true');
    header.addEventListener('dragstart', (e) => {
      if (e.target.closest('button, input, .planned-session-name-input')) {
        e.preventDefault();
        return;
      }
      sessionReorderDragId = session.id;
      block.classList.add('dragging-session');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', encodeSessionReorderPayload(session.id));
    });
  }

  block.addEventListener('dragend', () => {
    block.classList.remove('dragging-session');
    sessionReorderDragId = null;
    clearDropIndicators();
    document.querySelectorAll('.planned-session-header.drag-over-session').forEach((el) => {
      el.classList.remove('drag-over-session');
    });
  });

  header.addEventListener('click', (e) => {
    if (e.target.closest('.planned-session-name-input, .planned-session-toggle, .planned-session-archive-btn, .session-billable-btn, .session-window-btn, .session-window-badge, .session-send-to-queue-btn, .session-estimate-badge, .session-earnings-badge')) return;
    if (!isExpanded) expandSession(session.id);
  });
  header.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.planned-session-name-input, .planned-session-toggle, .planned-session-archive-btn, .session-billable-btn, .session-window-btn, .session-window-badge, .session-send-to-queue-btn, .session-estimate-badge, .session-earnings-badge')) return;
    showSessionContextMenu(e, session.id);
  });

  const archiveBtn = block.querySelector('.planned-session-archive-btn');
  if (archiveBtn) {
    archiveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.metaKey || metaKeyHeld) {
        deletePlannedSessionForever(session.id);
      } else {
        openArchiveSessionModal(session.id);
      }
    });
  }

  const sendBtn = block.querySelector('.session-send-to-queue-btn');
  if (sendBtn) {
    sendBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      addAllFromSession(session.id);
    });
  }

  const billableBtn = block.querySelector('.session-billable-btn');
  if (billableBtn) {
    billableBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openBillableModal(session.id);
    });
  }

  const windowBtn = block.querySelector('.session-window-btn, .session-window-badge');
  if (windowBtn) {
    windowBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openSessionWindowModal(session.id);
    });
  }

  const nameInput = block.querySelector('.planned-session-name-input');
  if (nameInput) {
    const saveName = () => {
      if (nameInput.dataset.discard === '1') return;
      savePlannedSessionName(session.id, nameInput.value);
    };
    nameInput.addEventListener('blur', saveName);
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        nameInput.blur();
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        nameInput.dataset.discard = '1';
        if (state.pendingNewSessionId === session.id) {
          cancelNewPlannedSession(session.id);
          return;
        }
        state.renamingSessionId = null;
        renderEditView();
      }
    });
    requestAnimationFrame(() => {
      if (!nameInput.isConnected) return;
      const inRail = !!nameInput.closest('#gantt-unscheduled');
      if (schedulerWeekRailOpen() !== inRail) return;
      nameInput.focus();
      nameInput.select();
    });
  } else if (!isReserved) {
    const nameEl = block.querySelector('.planned-session-name');
    nameEl.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      state.renamingSessionId = session.id;
      renderEditView();
    });
  }

  const listEl = block.querySelector('.task-list');
  setupSessionHeaderDropZone(block, listId, session.id, isExpanded);
  if (isExpanded) {
    renderTaskList(listEl, listId, {
      omitMoveToQueue: !!options.omitSchedulerButton,
      scheduleOntoChart: !!options.omitSchedulerButton,
    });
    setupListDropZone(listEl, listId);
    setupListSelectionClear(listEl);
    setupSessionAddTask(block, session);
  }

  return block;
}

function weekRailQueueItems() {
  return state.sessionTasks
    .map((task, index) => ({ task, index }))
    .filter(({ task }) => task && !task.freeTime && !task.completed);
}

function renderInQueueRailTask(task, taskIndex) {
  const li = document.createElement('li');
  li.className = 'task-item task-item--planned';
  li.draggable = true;
  li.dataset.listId = 'session';
  li.dataset.taskIndex = String(taskIndex);
  if (state.selectedTasks.has(task)) li.classList.add('selected');

  const placementSession = sessionForTaskPlacement('session', task);
  const notesIndicatorHtml = taskHasNotes(task)
    ? '<span class="task-notes-indicator" aria-hidden="true"></span>'
    : '';
  const pillColor = isDateKey(task.scheduledDate) ? weekdayColorValue(task.scheduledDate) : null;
  const datePill = pillColor
    ? `<span class="task-date-pill" style="--pill-color:${pillColor}">${escapeHtml(formatCalendarDatePill(task.scheduledDate))}</span>`
    : '';
  const taskNameHtml = `<span class="task-text">${escapeHtml(task.text)}</span>${taskSubtaskBadgeHtml(task)}`;
  const taskTextHtml = `<span class="task-text-line">${datePill}${taskNameHtml}</span>`;
  const scheduleBtn = taskIsScheduled(task)
    ? ''
    : `<button class="task-move-to-session" type="button" title="Add to today" aria-label="Add to today">
        <span class="task-arrow"></span>
      </button>`;

  li.innerHTML = `
    <span class="task-text-cell">
      ${notesIndicatorHtml}
      ${taskTextHtml}
    </span>
    ${getEditTaskLimitInputHtml(task, placementSession)}
    ${scheduleBtn}
  `;

  li.querySelector('.task-text')?.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    openTaskDetailModal('session', taskIndex);
  });
  const scheduleArrow = li.querySelector('.task-move-to-session');
  if (scheduleArrow) {
    scheduleArrow.addEventListener('pointerdown', (e) => e.stopPropagation());
    scheduleArrow.addEventListener('mousedown', (e) => e.stopPropagation());
    scheduleArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      scheduleTasksAtNow(getDragItems('session', taskIndex));
    });
  }
  li.addEventListener('contextmenu', (e) => {
    showTaskContextMenu(e, 'session', taskIndex);
  });
  li.addEventListener('click', (e) => {
    if (e.target.closest('button, input, .task-limit-input')) return;
    playClickSound();
    if (e.shiftKey) {
      selectRange(task, 'session');
    } else if (e.metaKey || e.ctrlKey) {
      toggleSelection(task, 'session');
    } else {
      selectOnly(task, 'session');
    }
  });
  li.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });
  wireTaskLimitInput(li, 'session', taskIndex);
  return li;
}

function renderInQueueRailBlock() {
  const isExpanded = inQueueRailExpanded;
  const items = weekRailQueueItems();
  const block = document.createElement('div');
  block.className = `planned-session planned-session--in-queue ${isExpanded ? 'planned-session--expanded' : 'planned-session--collapsed'}`;
  block.innerHTML = `
    <div class="planned-session-header">
      <button class="planned-session-toggle" type="button" aria-expanded="${isExpanded}" aria-label="${isExpanded ? 'Collapse' : 'Expand'} In Queue">
        <span class="planned-session-toggle-icon" aria-hidden="true"></span>
      </button>
      <div class="planned-session-title">
        <span class="planned-session-name">In Queue</span>
      </div>
    </div>
    <div class="planned-session-body">
      <ul class="task-list" data-list="session"></ul>
    </div>
  `;

  const toggle = () => {
    inQueueRailExpanded = !inQueueRailExpanded;
    renderEditView();
  };
  block.querySelector('.planned-session-toggle').addEventListener('click', (e) => {
    e.stopPropagation();
    toggle();
  });
  const header = block.querySelector('.planned-session-header');
  header.addEventListener('click', (e) => {
    if (e.target.closest('.planned-session-toggle')) return;
    if (!inQueueRailExpanded) toggle();
  });
  header.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  if (isExpanded) {
    const body = block.querySelector('.planned-session-body');
    if (!items.length) {
      body.innerHTML = '<p class="queue-rail-empty">Queue empty</p>';
    } else {
      const listEl = body.querySelector('.task-list');
      items.forEach(({ task, index }) => {
        listEl.appendChild(renderInQueueRailTask(task, index));
      });
    }
  }
  return block;
}

function renderTemplateRailTask(templateId, task, taskIndex) {
  const li = document.createElement('li');
  li.className = 'task-item task-item--planned task-item--template';
  li.draggable = true;
  li.dataset.templateId = templateId;
  li.dataset.templateTaskIndex = String(taskIndex);

  const notesIndicatorHtml = taskHasNotes(task)
    ? '<span class="task-notes-indicator" aria-hidden="true"></span>'
    : '';
  const taskNameHtml = `<span class="task-text">${escapeHtml(task.text)}</span>${taskSubtaskBadgeHtml(task)}`;
  const limitValue = formatLimitField(task.limitMs);

  li.innerHTML = `
    <span class="task-text-cell">
      ${notesIndicatorHtml}
      <span class="task-text-line">${taskNameHtml}</span>
    </span>
    <span class="task-limit-badge template-rail-time">${escapeHtml(limitValue)}</span>
    <button class="task-move-to-session" type="button" title="Add to today" aria-label="Add to today">
      <span class="task-arrow"></span>
    </button>
  `;

  const scheduleArrow = li.querySelector('.task-move-to-session');
  scheduleArrow.addEventListener('pointerdown', (e) => e.stopPropagation());
  scheduleArrow.addEventListener('mousedown', (e) => e.stopPropagation());
  scheduleArrow.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    void placeTemplateTaskAtNow(templateId, taskIndex);
  });
  li.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });
  li.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  li.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    e.stopPropagation();
  });
  return li;
}

function renderTemplateRailBlock() {
  const isExpanded = templateRailExpanded;
  const groups = templateRailGroups();
  const block = document.createElement('div');
  block.className = `planned-session planned-session--templates ${isExpanded ? 'planned-session--expanded' : 'planned-session--collapsed'}`;
  block.innerHTML = `
    <div class="planned-session-header">
      <button class="planned-session-toggle" type="button" aria-expanded="${isExpanded}" aria-label="${isExpanded ? 'Collapse' : 'Expand'} Templates">
        <span class="planned-session-toggle-icon" aria-hidden="true"></span>
      </button>
      <div class="planned-session-title">
        <span class="planned-session-name">Templates</span>
      </div>
    </div>
    <div class="planned-session-body"></div>
  `;

  const toggle = () => {
    templateRailExpanded = !templateRailExpanded;
    renderEditView();
  };
  block.querySelector('.planned-session-toggle').addEventListener('click', (e) => {
    e.stopPropagation();
    toggle();
  });
  const header = block.querySelector('.planned-session-header');
  header.addEventListener('click', (e) => {
    if (e.target.closest('.planned-session-toggle')) return;
    if (!templateRailExpanded) toggle();
  });
  header.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  if (!isExpanded) return block;

  const body = block.querySelector('.planned-session-body');
  if (!groups.length) {
    body.innerHTML = `
      <p class="template-rail-empty">No saved templates.</p>
      <button type="button" class="template-rail-open">Open templates</button>
    `;
    body.querySelector('.template-rail-open').addEventListener('click', (e) => {
      e.stopPropagation();
      openTemplatesModal();
    });
    return block;
  }

  groups.forEach((group) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'template-rail-group';
    groupEl.innerHTML = `<div class="template-rail-group-name">${escapeHtml(group.name)}</div><ul class="task-list"></ul>`;
    const listEl = groupEl.querySelector('.task-list');
    group.tasks.forEach(({ task, index }) => {
      listEl.appendChild(renderTemplateRailTask(group.id, task, index));
    });
    body.appendChild(groupEl);
  });
  return block;
}

function schedulerRailSections(sections) {
  const braindump = [];
  const rest = [];
  (sections || []).forEach((section) => {
    const lead = [];
    const tail = [];
    (section.sessions || []).forEach((session) => {
      if (session.id === BRAINDUMP_SESSION_ID) lead.push(session);
      else tail.push(session);
    });
    if (lead.length) {
      braindump.push({
        ...section,
        label: null,
        sessions: lead,
        showDividerBefore: false,
        showDividerAfter: false,
      });
    }
    if (tail.length) rest.push({ ...section, sessions: tail });
  });
  return [...braindump, ...rest];
}

function appendSchedulerRailLead(container) {
  if (!container || savedForLaterView) return;
  const onWeekRail = container.classList.contains('gantt-week-rail-list')
    || !!container.closest('#gantt-unscheduled, .gantt-week-rail');
  if (!onWeekRail) return;
  container.appendChild(renderInQueueRailBlock());
  container.appendChild(renderTemplateRailBlock());
  const divider = document.createElement('div');
  divider.className = 'planned-sessions-group-divider';
  divider.setAttribute('aria-hidden', 'true');
  container.appendChild(divider);
}

function fillPlannedSessionsList(container) {
  if (!container) return false;
  const omitSchedulerButton = container.classList.contains('gantt-week-rail-list')
    || !!container.closest('#gantt-unscheduled, .gantt-week-rail');
  container.innerHTML = '';
  const plan = getPlannedSessionsRenderPlan();
  if (!savedForLaterView) appendPlannedSessionsFilterHeading(container);
  appendPlannedSessionsFocusBar(container);

  const hasSessionContent = !!plan.emptyMessage || plan.sections.some((section) => (
    (section.sessions || []).length > 0
  ));
  if (!savedForLaterView) appendPinnedSessionListFiltersSection(container, hasSessionContent);

  if (plan.emptyMessage) {
    if (omitSchedulerButton) appendSchedulerRailLead(container);
    container.insertAdjacentHTML(
      'beforeend',
      `<p class="planned-sessions-empty">${escapeHtml(plan.emptyMessage)}</p>`,
    );
    return false;
  }

  if (omitSchedulerButton) appendSchedulerRailLead(container);

  const sections = omitSchedulerButton
    ? schedulerRailSections(plan.sections)
    : plan.sections;
  sections.forEach((section) => {
    const sessions = section.sessions;
    if (sessions.length === 0) return;

    if (section.showDividerBefore) {
      const topDivider = document.createElement('div');
      topDivider.className = 'planned-sessions-group-divider';
      topDivider.setAttribute('aria-hidden', 'true');
      container.appendChild(topDivider);
    }

    if (section.label) {
      const label = document.createElement('div');
      label.className = 'planned-sessions-group-label';
      label.textContent = section.label;
      container.appendChild(label);
    }

    sessions.forEach((session) => {
      container.appendChild(renderPlannedSessionBlock(session, { omitSchedulerButton }));
    });

    if (section.showDividerAfter) {
      const divider = document.createElement('div');
      divider.className = 'planned-sessions-group-divider';
      divider.setAttribute('aria-hidden', 'true');
      container.appendChild(divider);
    }
  });

  return true;
}

function renderPlannedSessions() {
  updatePlannedSessionsFilterButtonState();
  updateCollapseAllSessionsButton();
  syncSavedForLaterChrome();
  if (fillPlannedSessionsList(plannedSessionsList)) setupPlannedSessionsReorder(plannedSessionsList);
}

function restoreSessionAddFocus() {
  if (!state.addFocusSessionId || state.renamingSessionId) return;
  const sessionId = state.addFocusSessionId;
  state.addFocusSessionId = null;
  requestAnimationFrame(() => {
    const selector = `.session-add-task-form[data-session-id="${sessionId}"] .session-add-task-input`;
    const railInput = schedulerWeekRailOpen()
      ? ganttUnscheduled?.querySelector(selector)
      : null;
    const input = railInput || plannedSessionsList?.querySelector(selector);
    input?.focus();
  });
}

function isSettingsUiOpen() {
  return !settingsMenu.classList.contains('hidden')
    || !shortcutsModal.classList.contains('hidden')
    || !dataModal.classList.contains('hidden')
    || !invoiceSettingsModal.classList.contains('hidden')
    || !historyModal.classList.contains('hidden')
    || !templatesModal.classList.contains('hidden')
    || !labsModal?.classList.contains('hidden')
    || !saveTemplateModal.classList.contains('hidden')
    || !createSessionFilterModal?.classList.contains('hidden')
    || !billableModal.classList.contains('hidden')
    || !sessionWindowModal.classList.contains('hidden')
    || !ganttModal.classList.contains('hidden')
    || !quickStartModal?.classList.contains('hidden')
    || !whatsNewModal.classList.contains('hidden')
    || isOnboardingOpen();
}

function formatRelativeBackupTime(timestamp) {
  if (!timestamp) return 'Not yet backed up';
  const diffMs = Date.now() - timestamp;
  if (diffMs < 60000) return 'Just now';
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

async function refreshDataModalStatus() {
  if (!dataModalStatus) return;
  const info = await window.slashIt.getDataInfo();
  dataModalStatus.textContent = `Last backed up: ${formatRelativeBackupTime(info.lastDocumentsBackupAt)}`;
}

function openDataModal() {
  hideSettingsMenu();
  dataModal.classList.remove('hidden');
  liftSchedulerOverlay(dataModal);
  void refreshDataModalStatus();
}

function closeDataModal() {
  dataModal.classList.add('hidden');
}

function populateInvoiceSettingsForm() {
  invoiceSettingsFormLogoDataUrl = state.invoiceSettings.logoDataUrl || '';
  updateInvoiceSettingsAvatarPreview(invoiceSettingsFormLogoDataUrl);
  if (invoiceSettingsNameInput) {
    invoiceSettingsNameInput.value = state.invoiceSettings.name || '';
  }
  if (invoiceSettingsBusinessNameInput) {
    invoiceSettingsBusinessNameInput.value = state.invoiceSettings.businessName || '';
  }
  if (invoiceSettingsEmailInput) {
    invoiceSettingsEmailInput.value = state.invoiceSettings.email || '';
  }
  if (invoiceSettingsAddressInput) {
    invoiceSettingsAddressInput.value = state.invoiceSettings.address || '';
  }
  if (invoiceSettingsHourlyRateInput) {
    invoiceSettingsHourlyRateInput.value = formatHourlyRateField(state.invoiceSettings.defaultHourlyRate);
  }
  invoiceSettingsFormRoundMinutes = normalizeBillableRoundMinutes(state.invoiceSettings.defaultBillableRoundMinutes);
  invoiceSettingsFormRoundScope = normalizeBillableRoundScope(state.invoiceSettings.defaultBillableRoundScope);
  updateInvoiceSettingsRoundingUI();
}

function updateInvoiceSettingsRoundingUI() {
  invoiceSettingsRoundOptions?.querySelectorAll('.billable-round-option').forEach((btn) => {
    const value = btn.dataset.roundMinutes;
    const isSelected = value === ''
      ? invoiceSettingsFormRoundMinutes == null
      : Number(value) === invoiceSettingsFormRoundMinutes;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-option--selected', isSelected);
  });
  const showRoundScope = invoiceSettingsFormRoundMinutes != null;
  invoiceSettingsRoundScopeRow?.classList.toggle('hidden', !showRoundScope);
  invoiceSettingsRoundScopeOptions?.querySelectorAll('.billable-round-scope-option').forEach((btn) => {
    const isSelected = btn.dataset.roundScope === invoiceSettingsFormRoundScope;
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.classList.toggle('billable-round-scope-option--selected', isSelected);
  });
}

function updateInvoiceSettingsAvatarPreview(logoDataUrl) {
  const hasLogo = !!logoDataUrl;
  if (invoiceSettingsAvatarPreview) {
    if (hasLogo) {
      invoiceSettingsAvatarPreview.src = logoDataUrl;
      invoiceSettingsAvatarPreview.classList.remove('hidden');
    } else {
      invoiceSettingsAvatarPreview.removeAttribute('src');
      invoiceSettingsAvatarPreview.classList.add('hidden');
    }
  }
  invoiceSettingsAvatarPlaceholder?.classList.toggle('hidden', hasLogo);
  invoiceSettingsAvatarRemoveBtn?.classList.toggle('hidden', !hasLogo);
}

const INVOICE_LOGO_MAX_FILE_BYTES = 10 * 1024 * 1024;
const INVOICE_LOGO_OUTPUT_SIZE = 1024;
const INVOICE_LOGO_ACCEPTED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function isAcceptedInvoiceLogoFile(file) {
  if (!file) return false;
  if (INVOICE_LOGO_ACCEPTED_TYPES.has(file.type)) return true;
  return /\.(png|jpe?g|webp)$/i.test(file.name || '');
}

async function loadInvoiceLogoSource(file) {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new Error('Could not load the selected image.');
  }
}

async function processInvoiceLogoFile(file) {
  if (!isAcceptedInvoiceLogoFile(file)) {
    throw new Error('Please choose a PNG, JPEG, or WebP image.');
  }
  if (file.size > INVOICE_LOGO_MAX_FILE_BYTES) {
    throw new Error('That image is too large. Please choose a file under 10 MB.');
  }

  const source = await loadInvoiceLogoSource(file);
  const canvas = document.createElement('canvas');
  canvas.width = INVOICE_LOGO_OUTPUT_SIZE;
  canvas.height = INVOICE_LOGO_OUTPUT_SIZE;
  const context = canvas.getContext('2d');
  if (!context) {
    source.close?.();
    throw new Error('Could not process the selected image.');
  }

  const scale = Math.max(
    INVOICE_LOGO_OUTPUT_SIZE / source.width,
    INVOICE_LOGO_OUTPUT_SIZE / source.height,
  );
  const drawWidth = source.width * scale;
  const drawHeight = source.height * scale;
  const offsetX = (INVOICE_LOGO_OUTPUT_SIZE - drawWidth) / 2;
  const offsetY = (INVOICE_LOGO_OUTPUT_SIZE - drawHeight) / 2;
  context.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);
  source.close?.();

  return canvas.toDataURL('image/png');
}

async function handleInvoiceSettingsAvatarChange() {
  const file = invoiceSettingsAvatarInput?.files?.[0];
  if (!file) return;

  try {
    invoiceSettingsFormLogoDataUrl = await processInvoiceLogoFile(file);
    updateInvoiceSettingsAvatarPreview(invoiceSettingsFormLogoDataUrl);
  } catch (err) {
    showAppAlert(err?.message || 'Could not use that image.', { title: 'Profile photo' });
  } finally {
    if (invoiceSettingsAvatarInput) {
      invoiceSettingsAvatarInput.value = '';
    }
  }
}

function handleInvoiceSettingsAvatarRemove() {
  invoiceSettingsFormLogoDataUrl = '';
  updateInvoiceSettingsAvatarPreview('');
  if (invoiceSettingsAvatarInput) {
    invoiceSettingsAvatarInput.value = '';
  }
}

function openInvoiceSettingsModal() {
  hideSettingsMenu();
  populateInvoiceSettingsForm();
  invoiceSettingsModal.classList.remove('hidden');
  liftSchedulerOverlay(invoiceSettingsModal);
  invoiceSettingsNameInput?.focus();
}

function closeInvoiceSettingsModal() {
  invoiceSettingsModal.classList.add('hidden');
}

function saveInvoiceSettingsModal() {
  state.invoiceSettings = normalizeInvoiceSettings({
    name: invoiceSettingsNameInput?.value || '',
    logoDataUrl: invoiceSettingsFormLogoDataUrl,
    businessName: invoiceSettingsBusinessNameInput?.value || '',
    email: invoiceSettingsEmailInput?.value || '',
    address: invoiceSettingsAddressInput?.value || '',
    defaultHourlyRate: invoiceSettingsHourlyRateInput?.value || '',
    defaultBillableRoundMinutes: invoiceSettingsFormRoundMinutes,
    defaultBillableRoundScope: invoiceSettingsFormRoundScope,
  });
  persist();
  closeInvoiceSettingsModal();
}

async function handleBackupNow() {
  dataBackupNowBtn.disabled = true;
  try {
    const result = await window.slashIt.backupDataNow();
    dataModalStatus.textContent = `Last backed up: ${formatRelativeBackupTime(result.lastDocumentsBackupAt)}`;
  } finally {
    dataBackupNowBtn.disabled = false;
  }
}

async function handleRestoreFromBackup() {
  const result = await window.slashIt.restoreDataFromFile();
  if (result.canceled) return;
  if (result.error) {
    showAppAlert(result.error, { title: 'Restore backup' });
    return;
  }
  closeDataModal();
  await applyRestoredData(result.data);
}

async function handleOpenBackupFolder() {
  await window.slashIt.openDocumentsDataFolder();
}

let settingsMenuAnchor = null;

function settingsMenuAnchors() {
  return [settingsBtn, ganttSettingsBtn].filter(Boolean);
}

function liftSchedulerOverlay(el) {
  if (!el || !document.body.classList.contains('scheduler-open')) return;
  if (!editView?.contains(el)) return;
  document.body.appendChild(el);
}

function positionSettingsMenu() {
  const anchor = settingsMenuAnchor || settingsBtn;
  if (!anchor || !settingsMenu) return;
  const btnRect = anchor.getBoundingClientRect();
  const menuRect = settingsMenu.getBoundingClientRect();
  const padding = 8;
  let left = btnRect.right - menuRect.width;
  let top = btnRect.bottom + 6;

  if (left < padding) left = padding;
  if (left + menuRect.width > window.innerWidth - padding) {
    left = window.innerWidth - menuRect.width - padding;
  }
  if (top + menuRect.height > window.innerHeight - padding) {
    top = btnRect.top - menuRect.height - 6;
  }

  settingsMenu.style.left = `${left}px`;
  settingsMenu.style.top = `${top}px`;
}

function updateSettingsSoundEffectsMenuItem() {
  const enabled = window.slashItSounds.isEnabled();
  settingsSoundEffectsBtn.setAttribute('aria-checked', enabled ? 'true' : 'false');
  settingsSoundEffectsStatus.textContent = enabled ? 'On' : 'Off';
  settingsSoundEffectsStatus.classList.toggle('settings-menu-item-note--on', enabled);
}

function toggleSoundEffects() {
  window.slashItSounds.setEnabled(!window.slashItSounds.isEnabled());
  updateSettingsSoundEffectsMenuItem();
  persist();
}

function showSettingsMenu(anchor = settingsBtn) {
  settingsMenuAnchor = anchor || settingsBtn;
  if (settingsMenu.parentElement !== document.body) {
    document.body.appendChild(settingsMenu);
  }
  settingsMenu.classList.toggle(
    'settings-menu--above-scheduler',
    document.body.classList.contains('scheduler-open')
  );
  updateSettingsSoundEffectsMenuItem();
  settingsMenu.classList.remove('hidden');
  settingsMenuAnchors().forEach((btn) => {
    btn.setAttribute('aria-expanded', btn === settingsMenuAnchor ? 'true' : 'false');
  });
  positionSettingsMenu();
}

function hideSettingsMenu() {
  settingsMenu.classList.add('hidden');
  settingsMenu.classList.remove('settings-menu--above-scheduler');
  settingsMenuAnchors().forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  closeSettingsMenuGroups();
}

function closeSettingsMenuGroups() {
  settingsMenu?.querySelectorAll('.settings-menu-category').forEach((button) => {
    setSettingsMenuGroupOpen(button, false);
  });
}

function setSettingsMenuGroupOpen(button, open) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  panel?.classList.toggle('hidden', !open);
}

function toggleSettingsMenu(anchor = settingsBtn) {
  const open = !settingsMenu.classList.contains('hidden');
  if (open && settingsMenuAnchor === anchor) {
    hideSettingsMenu();
    return;
  }
  hideAllContextMenus();
  hideTemplateAutocomplete();
  showSettingsMenu(anchor);
}

const TUTORIAL_STEPS = [
  {
    id: 'create-session',
    selector: '[data-tutorial="create-session"]',
    title: 'Spin up a new session!',
    body: 'Got a client project? A side hustle? A "finally organize the garage" vibe? Hit the plus and give your chaos a name. Future-you will send a thank-you note.',
  },
  {
    id: 'settings-menu',
    selector: '[data-tutorial="settings-menu"]',
    arrowPlacement: 'above-heading',
    title: 'Your command center',
    body: 'Tap the <strong>menu</strong> anytime for the good stuff: <strong>Templates</strong> for reusable task lists, <strong>Session history</strong> for past work and invoices, <strong>Personal Profile</strong> for your business info, <strong>Keyboard shortcuts</strong> for speed, <strong>Sound effects</strong> on/off, and <strong>Data &amp; backup</strong> to protect your progress. Replay this tour anytime from <strong>Tutorial</strong> under Help.',
  },
  {
    id: 'sessions-panel',
    selector: '[data-tutorial="sessions-panel"]',
    arrowPlacement: 'above-heading',
    title: 'Your idea parking lot',
    body: 'This is <strong>Sessions</strong> — Braindump lives here by default. Dump every task, thought, and "I should probably…" without overthinking order. Collect now, curate later!',
  },
  {
    id: 'new-task',
    selector: '[data-tutorial="new-task"]',
    title: 'Capture tasks FAST',
    body: () => `Click <strong>+ NEW TASK</strong>, type what you need to do, optionally add a time cap like <strong>20m</strong> — or use natural language right in the task name, like <strong>Write proposal for 45 minutes</strong>. Then smash <strong>${escapeHtml(shortcutLabel('addTask'))}</strong>. Pro move: type <strong>${escapeHtml(shortcutLabel('templateTrigger'))}</strong> for templates, or <strong>${escapeHtml(shortcutLabel('addToQueue'))}</strong> to send the task straight into the Queue!`,
  },
  {
    id: 'send-all-queue',
    selector: '[data-tutorial="send-all-queue"]',
    title: 'Bulk or cherry-pick — your call!',
    body: () => `Ready to load up the Queue? Hit the <strong>→</strong> on a session header to move <strong>ALL</strong> its tasks at once (<strong>${escapeHtml(shortcutLabel('sendAllToQueue'))}</strong> works too!). Only want one? Click the <strong>→</strong> on any individual task instead. Bulk blast or surgical strike — you pick.`,
  },
  {
    id: 'billable',
    selector: '[data-tutorial="billable"]',
    title: 'Billable = get paid vibes',
    body: 'Freelancer mode: activate! Tap the <strong>$</strong> on any session to turn on billable tracking, set your <strong>hourly rate</strong>, and pick how to <strong>round up</strong> task time (10m, 15m, 30m — your call). Choose <strong>Per session</strong> or <strong>Per task</strong> to control when rounding applies. Slash through tasks and watch earnings stack up. Export invoices later from <strong>Session history</strong>!',
  },
  {
    id: 'queue-panel',
    selector: '[data-tutorial="queue-panel"]',
    arrowPlacement: 'above-heading',
    title: 'Your launch lineup',
    body: 'The <strong>Queue</strong> is your ordered hit list — drag to reorder, double-click to rename, right-click to complete, duplicate, delete, or convert it into a session. What\'s on top is what you slash through first when you start.',
  },
  {
    id: 'move-back',
    selector: '[data-tutorial="move-back"]',
    title: 'Oops? Send it back!',
    body: 'Queue feeling wrong? <strong>Back</strong> returns that session’s tasks to where they came from and leaves every other session in the Queue alone.',
  },
  {
    id: 'start-session',
    selector: '[data-tutorial="start-session"]',
    title: 'GO TIME — Start Session',
    body: () => `Queue locked in? Hit <strong>Start Session</strong> (or <strong>${escapeHtml(shortcutLabel('startSession'))}</strong>) and watch the timer bar take over. One task at a time. Pure focus. Let's slash it!`,
  },
  {
    id: 'clear-tasks',
    selector: '[data-tutorial="clear-tasks"]',
    title: 'Clean slate energy',
    body: 'Finished or need a reset? <strong>Clear</strong> wipes that session’s tasks from the Queue and leaves the others in place.',
  },
];

const SCHEDULER_WEEK_TUTORIAL_STEPS = [
  {
    id: 'view-toggle',
    selector: '.gantt-view-toggle',
    title: 'Today or the whole week',
    body: '<strong>Today</strong> is a single day. <strong>Week</strong> is the whole board.',
  },
  {
    id: 'this-week',
    selector: '#gantt-week-today',
    title: 'Back to this week',
    body: 'Jump straight back to the current week.',
  },
  {
    id: 'prev-week',
    selector: '#gantt-week-prev',
    title: 'Last week',
    body: 'Step back and see the week before.',
  },
  {
    id: 'next-week',
    selector: '#gantt-week-next',
    title: 'Next week',
    body: 'Move ahead and plan the coming week.',
  },
  {
    id: 'reset-window',
    selector: '#gantt-week-reset',
    title: 'Reset the window',
    body: 'Snap the timeline back to your schedule window.',
  },
  {
    id: 'focus-today',
    selector: '#gantt-week-focus',
    title: 'Focus on today',
    body: 'Pinch the board so today fills the view.',
  },
  {
    id: 'sessions-rail',
    selector: '#gantt-unscheduled',
    title: 'Your sessions',
    body: 'These are your sessions. Drag a task onto a day to drop it on the schedule.',
  },
  {
    id: 'chart',
    selector: () => document.querySelector('.gantt-segment')
      || document.querySelector('.gantt-week-row--today')
      || document.querySelector('.gantt-week-row'),
    title: 'The board',
    body: 'Click empty space to add a task. Drag a bar to move it, and drag a dot to change its length. Drop on the middle of a task to split it, then drag left or right to place the insert. Drop on an edge to swap. Hold Option and drag a task to duplicate it. Right-click for color, complete, or delete. <strong>Side events</strong> sit just above and below a day.',
  },
  {
    id: 'schedule-gear',
    selector: '#gantt-window-gear',
    title: 'Schedule settings',
    body: '<strong>Hours</strong>, how many days you see, which days show up, and your <strong>calendars</strong> all live behind this button.',
  },
  {
    id: 'back',
    selector: '#gantt-done-btn',
    title: 'Head back',
    body: 'This leaves the scheduler and returns to your tasks.',
  },
];

const SCHEDULER_DAY_TUTORIAL_STEPS = [
  {
    id: 'view-toggle',
    selector: '.gantt-view-toggle',
    title: 'Today or the whole week',
    body: '<strong>Today</strong> is a single day. <strong>Week</strong> is the whole board.',
  },
  {
    id: 'unscheduled',
    selector: '#gantt-unscheduled',
    title: 'Not on the day yet',
    body: 'These tasks are not on the day yet. Click one to place it.',
  },
  {
    id: 'chart',
    selector: '#gantt-chart',
    title: 'The board',
    body: 'Click or drag empty space to add a task. Drag a bar to move it, and drag a dot to change its length. Drop on the middle of a task to split it, then drag left or right to place the insert. Drop on an edge to swap. Hold Option and drag a task to duplicate it. Right-click for color, complete, or delete.',
  },
  {
    id: 'schedule-gear',
    selector: '#gantt-window-gear',
    title: 'Schedule settings',
    body: 'Set the <strong>hours</strong> this schedule uses.',
  },
  {
    id: 'back',
    selector: '#gantt-done-btn',
    title: 'Head back',
    body: 'This leaves the scheduler and returns to your tasks.',
  },
];

let tutorialSteps = [];
let tutorialStepIndex = -1;
let tutorialTourId = null;
let tutorialExpandRestore = null;
let tutorialPressInside = false;
let tutorialSwallowClick = false;
let tutorialLayoutLock = false;

const TUTORIAL_ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12"/><path d="M13 6l6 6-6 6"/></svg>';
const TUTORIAL_ARROW_OFFSET = 10;
const TUTORIAL_SPOTLIGHT_PAD = 8;

function getTutorialArrowJitter(stepId, maxPx) {
  let hash = 0;
  for (let i = 0; i < stepId.length; i += 1) {
    hash += stepId.charCodeAt(i);
  }
  return ((hash % 100) / 100 - 0.5) * 2 * maxPx;
}

function getTutorialArrowPlacement(rect, step) {
  const stepId = step.id;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  if (step.arrowPlacement === 'above-heading') {
    return {
      x: cx,
      y: rect.top - TUTORIAL_ARROW_OFFSET,
      direction: 'down',
      targetX: cx,
      targetY: cy,
    };
  }

  const padding = 20;
  const space = {
    top: cy - padding,
    bottom: window.innerHeight - cy - padding,
    left: cx - padding,
    right: window.innerWidth - cx - padding,
  };
  const bestSide = Object.entries(space).sort((a, b) => b[1] - a[1])[0][0];

  let x;
  let y;
  let direction;

  switch (bestSide) {
    case 'top':
      x = cx + getTutorialArrowJitter(stepId, 8);
      y = rect.top - TUTORIAL_ARROW_OFFSET;
      direction = 'down';
      break;
    case 'bottom':
      x = cx + getTutorialArrowJitter(stepId, 8);
      y = rect.bottom + TUTORIAL_ARROW_OFFSET;
      direction = 'up';
      break;
    case 'left':
      x = rect.left - TUTORIAL_ARROW_OFFSET;
      y = cy + getTutorialArrowJitter(stepId, 6);
      direction = 'right';
      break;
    default:
      x = rect.right + TUTORIAL_ARROW_OFFSET;
      y = cy + getTutorialArrowJitter(stepId, 6);
      direction = 'left';
      break;
  }

  return {
    x,
    y,
    direction,
    targetX: cx,
    targetY: cy,
  };
}

function isTutorialActive() {
  return tutorialOverlay && !tutorialOverlay.classList.contains('hidden');
}

function schedulerTutorialAvailable() {
  return isLabsFeatureEnabled('scheduler') && ganttSchedulerOpen();
}

function resolveTutorialTarget(step) {
  if (!step) return null;
  if (typeof step.selector === 'function') return step.selector() || null;
  return document.querySelector(step.selector);
}

function isTutorialTargetVisible(el) {
  if (!el || !el.isConnected) return false;
  if (el.closest('.hidden')) return false;
  const style = getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function tutorialSpotlightRect(rect) {
  return {
    top: rect.top - TUTORIAL_SPOTLIGHT_PAD,
    left: rect.left - TUTORIAL_SPOTLIGHT_PAD,
    width: rect.width + TUTORIAL_SPOTLIGHT_PAD * 2,
    height: rect.height + TUTORIAL_SPOTLIGHT_PAD * 2,
    right: rect.right + TUTORIAL_SPOTLIGHT_PAD,
    bottom: rect.bottom + TUTORIAL_SPOTLIGHT_PAD,
  };
}

function pointerHitsTutorialTarget(clientX, clientY) {
  const step = tutorialSteps[tutorialStepIndex];
  const target = resolveTutorialTarget(step);
  if (!isTutorialTargetVisible(target)) return false;
  const hole = tutorialSpotlightRect(target.getBoundingClientRect());
  return clientX >= hole.left && clientX <= hole.right && clientY >= hole.top && clientY <= hole.bottom;
}

function positionTutorialTooltip(rect) {
  tutorialTooltip.classList.remove('hidden');
  tutorialTooltip.style.left = '0px';
  tutorialTooltip.style.top = '0px';
  const padding = 12;
  const gap = 16;
  const tooltipRect = tutorialTooltip.getBoundingClientRect();
  const candidates = [
    { left: rect.left + rect.width / 2 - tooltipRect.width / 2, top: rect.bottom + gap },
    { left: rect.left + rect.width / 2 - tooltipRect.width / 2, top: rect.top - tooltipRect.height - gap },
    { left: rect.right + gap, top: rect.top + rect.height / 2 - tooltipRect.height / 2 },
    { left: rect.left - tooltipRect.width - gap, top: rect.top + rect.height / 2 - tooltipRect.height / 2 },
  ];
  const fits = (spot) => spot.left >= padding
    && spot.top >= padding
    && spot.left + tooltipRect.width <= window.innerWidth - padding
    && spot.top + tooltipRect.height <= window.innerHeight - padding - 48;
  const spot = candidates.find(fits) || candidates[0];
  let left = spot.left;
  let top = spot.top;
  if (left < padding) left = padding;
  if (left + tooltipRect.width > window.innerWidth - padding) {
    left = window.innerWidth - tooltipRect.width - padding;
  }
  if (top < padding) top = padding;
  if (top + tooltipRect.height > window.innerHeight - padding - 48) {
    top = window.innerHeight - tooltipRect.height - padding - 48;
  }
  tutorialTooltip.style.left = `${left}px`;
  tutorialTooltip.style.top = `${top}px`;
}

function layoutTutorialStep(step, target, scrollIntoView) {
  if (tutorialLayoutLock) return;
  tutorialLayoutLock = true;
  try {
    if (scrollIntoView) target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const rect = target.getBoundingClientRect();
    const hole = tutorialSpotlightRect(rect);
    if (tutorialSpotlight) {
      tutorialSpotlight.classList.remove('hidden');
      tutorialSpotlight.style.top = `${hole.top}px`;
      tutorialSpotlight.style.left = `${hole.left}px`;
      tutorialSpotlight.style.width = `${hole.width}px`;
      tutorialSpotlight.style.height = `${hole.height}px`;
    }
    const { x, y, direction } = getTutorialArrowPlacement(rect, step);
    tutorialDots.innerHTML = '';
    const arrow = document.createElement('div');
    arrow.className = `tutorial-arrow tutorial-arrow--${direction}`;
    arrow.setAttribute('aria-hidden', 'true');
    arrow.style.left = `${x}px`;
    arrow.style.top = `${y}px`;
    arrow.innerHTML = `<span class="tutorial-arrow-icon">${TUTORIAL_ARROW_SVG}</span>`;
    tutorialDots.appendChild(arrow);
    tutorialTooltipTitle.textContent = step.title;
    tutorialTooltipBody.innerHTML = typeof step.body === 'function' ? step.body() : step.body;
    positionTutorialTooltip(rect);
  } finally {
    tutorialLayoutLock = false;
  }
}

function showTutorialStep(index) {
  if (!isTutorialActive()) return;
  while (index < tutorialSteps.length) {
    const step = tutorialSteps[index];
    const target = resolveTutorialTarget(step);
    if (isTutorialTargetVisible(target)) {
      tutorialStepIndex = index;
      layoutTutorialStep(step, target, true);
      return;
    }
    index += 1;
  }
  stopTutorial();
}

function advanceTutorial() {
  if (!isTutorialActive()) return;
  showTutorialStep(tutorialStepIndex + 1);
}

function positionTutorialDots() {
  if (!isTutorialActive() || tutorialStepIndex < 0 || tutorialLayoutLock) return;
  const step = tutorialSteps[tutorialStepIndex];
  const target = resolveTutorialTarget(step);
  if (!isTutorialTargetVisible(target)) {
    showTutorialStep(tutorialStepIndex + 1);
    return;
  }
  layoutTutorialStep(step, target, false);
}

function onTutorialPointer(event) {
  if (tutorialSwallowClick && (event.type === 'click' || event.type === 'auxclick' || event.type === 'dblclick' || event.type === 'contextmenu')) {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === 'click' || event.type === 'contextmenu') tutorialSwallowClick = false;
    return;
  }
  if (!isTutorialActive()) return;
  if (event.target.closest('#tutorial-skip-btn, #tutorial-done-btn, #tutorial-tooltip')) return;
  const inside = pointerHitsTutorialTarget(event.clientX, event.clientY);
  if (event.type === 'pointerdown') {
    tutorialPressInside = event.button === 0 && inside;
    tutorialSwallowClick = true;
  }
  event.preventDefault();
  event.stopPropagation();
  if (event.type !== 'pointerup') return;
  const shouldAdvance = tutorialPressInside && inside && event.button === 0;
  tutorialPressInside = false;
  if (shouldAdvance) advanceTutorial();
}

function onTutorialPointerMove(event) {
  if (!isTutorialActive() || !tutorialBackdrop) return;
  const overChrome = event.target.closest('#tutorial-skip-btn, #tutorial-done-btn, #tutorial-tooltip');
  tutorialBackdrop.style.cursor = !overChrome && pointerHitsTutorialTarget(event.clientX, event.clientY)
    ? 'pointer'
    : 'default';
}

function onTutorialKeydown(event) {
  if (!isTutorialActive()) return;
  event.preventDefault();
  event.stopPropagation();
  if (event.key === 'Escape') stopTutorial();
}

function onTutorialReflow() {
  if (!isTutorialActive()) return;
  positionTutorialDots();
}

function parkTutorialOverlay(forScheduler) {
  if (!tutorialOverlay) return;
  tutorialOverlay.classList.toggle('tutorial-overlay--scheduler', forScheduler);
  if (forScheduler) {
    document.body.appendChild(tutorialOverlay);
    return;
  }
  if (tutorialOverlayHome && tutorialOverlay.parentElement !== tutorialOverlayHome) {
    tutorialOverlayHome.appendChild(tutorialOverlay);
  }
}

function stopTutorial() {
  if (!isTutorialActive()) return;
  const restoreExpand = tutorialExpandRestore;
  tutorialExpandRestore = null;
  tutorialTourId = null;
  tutorialSteps = [];
  tutorialStepIndex = -1;
  tutorialPressInside = false;
  tutorialOverlay.classList.add('hidden');
  tutorialOverlay.setAttribute('aria-hidden', 'true');
  tutorialOverlay.classList.remove('tutorial-overlay--scheduler');
  tutorialTooltip.classList.add('hidden');
  tutorialSpotlight?.classList.add('hidden');
  tutorialDots.innerHTML = '';
  if (tutorialBackdrop) tutorialBackdrop.style.cursor = '';
  parkTutorialOverlay(false);
  if (restoreExpand === false) {
    state.expandedSessionIds.delete(BRAINDUMP_SESSION_ID);
    renderEditView();
  }
}

function startTutorial() {
  hideSettingsMenu();
  if (isTutorialActive()) stopTutorial();
  const useScheduler = schedulerTutorialAvailable();
  tutorialTourId = useScheduler ? 'scheduler' : 'tasks';
  tutorialSteps = useScheduler
    ? (isGanttWeekView() ? SCHEDULER_WEEK_TUTORIAL_STEPS : SCHEDULER_DAY_TUTORIAL_STEPS)
    : TUTORIAL_STEPS;
  tutorialStepIndex = -1;
  tutorialExpandRestore = null;
  if (!useScheduler) {
    tutorialExpandRestore = state.expandedSessionIds.has(BRAINDUMP_SESSION_ID);
    if (!tutorialExpandRestore) state.expandedSessionIds.add(BRAINDUMP_SESSION_ID);
    state.activeAddSessionIds.delete(BRAINDUMP_SESSION_ID);
    renderEditView();
  }
  parkTutorialOverlay(useScheduler);
  tutorialOverlay.classList.remove('hidden');
  tutorialOverlay.setAttribute('aria-hidden', 'false');
  showTutorialStep(0);
}

['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu', 'dragstart', 'auxclick'].forEach((type) => {
  document.addEventListener(type, onTutorialPointer, true);
});
document.addEventListener('pointermove', onTutorialPointerMove, true);
document.addEventListener('keydown', onTutorialKeydown, true);
window.addEventListener('resize', onTutorialReflow);
document.addEventListener('scroll', onTutorialReflow, true);

function openShortcutsModal() {
  hideSettingsMenu();
  renderShortcutsList();
  shortcutsModal.classList.remove('hidden');
  liftSchedulerOverlay(shortcutsModal);
}

function closeShortcutsModal() {
  cancelShortcutRecording();
  shortcutsModal.classList.add('hidden');
}

function getHistoryTaskStatusLabel(status) {
  if (status === 'skipped') return 'Skipped';
  if (status === 'incomplete') return 'Incomplete';
  return '';
}

function renderHistoryTaskItem(task, entryId, taskIndex) {
  const statusClass = task.status === 'skipped'
    ? 'history-task-item--skipped'
    : task.status === 'incomplete'
      ? 'history-task-item--incomplete'
      : '';
  const statusLabel = getHistoryTaskStatusLabel(task.status);
  const suffix = statusLabel ? ` (${statusLabel})` : '';
  const durationValue = escapeHtml(formatLimitField(task.durationMs));
  const showBillable = task.hourlyRateEnabled && task.hourlyRate;
  const earnings = showBillable ? formatCurrency(getHistoryTaskEarnings(task)) : '';
  const canToggleBillable = canToggleHistoryTaskBillable(task);
  const billableToggle = canToggleBillable
    ? `<button
          type="button"
          class="history-task-billable-toggle${showBillable ? ' history-task-billable-toggle--on' : ''}"
          data-entry-id="${escapeHtml(entryId)}"
          data-task-index="${taskIndex}"
          aria-pressed="${showBillable ? 'true' : 'false'}"
          title="${showBillable ? 'Mark non-billable' : 'Mark billable'}"
        >$</button>`
    : '';

  return `
    <li class="history-task-item ${statusClass}" data-entry-id="${escapeHtml(entryId)}" data-task-index="${taskIndex}">
      <span class="history-task-label">${escapeHtml(task.text)}${suffix}</span>
      <div class="history-task-meta">
        ${billableToggle}
        <input
          type="text"
          class="history-task-duration-input"
          value="${durationValue}"
          placeholder="0m"
          title="Time worked"
          autocomplete="off"
        />
        ${showBillable ? `<span class="history-task-earnings">${escapeHtml(earnings)}</span>` : ''}
      </div>
    </li>
  `;
}

function renderReportBarChart(bars, emptyMessage) {
  if (!bars.length) {
    return `<p class="history-report-chart-empty">${escapeHtml(emptyMessage)}</p>`;
  }

  const maxValue = Math.max(...bars.map((bar) => bar.value), 1);

  return bars.map((bar) => {
    const width = maxValue > 0 ? (bar.value / maxValue) * 100 : 0;
    return `
      <div class="report-bar-row">
        <span class="report-bar-label" title="${escapeHtml(bar.label)}">${escapeHtml(bar.label)}</span>
        <div class="report-bar-track"><div class="report-bar-fill" style="width: ${width}%"></div></div>
        <span class="report-bar-value">${escapeHtml(formatCurrency(bar.value))}</span>
      </div>
    `;
  }).join('');
}

function renderReportSummary(report) {
  if (!report) return '';

  const { totals } = report;
  const rateSummary = totals.hasMixedReportRates
    ? '<span class="history-report-summary-item"><strong>Mixed</strong> rates</span>'
    : totals.reportDisplayRate != null
      ? `<span class="history-report-summary-item"><strong>${escapeHtml(formatHourlyRate(totals.reportDisplayRate))}</strong> rate</span>`
      : '';
  return `
    <span class="history-report-summary-item"><strong>${totals.sessionCount}</strong> session${totals.sessionCount === 1 ? '' : 's'}</span>
    <span class="history-report-summary-item"><strong>${escapeHtml(formatTime(totals.totalMs))}</strong> billed</span>
    <span class="history-report-summary-item history-report-summary-item--earnings"><strong>${escapeHtml(formatCurrency(totals.totalEarnings))}</strong> earned</span>
    ${rateSummary}
  `;
}

function renderReportTable(report) {
  if (!report || !report.sessions.length) {
    historyReportTableBody.innerHTML = '';
    historyReportTableFoot.innerHTML = '';
    return;
  }

  historyReportTableBody.innerHTML = report.sessions.map((session) => {
    const durationDisplay = session.billable
      ? formatBillableDurationDisplay(session.trackedMs, session.durationMs)
      : formatTime(session.durationMs);
    return `
    <tr>
      <td>${escapeHtml(formatReportDate(session.date))}</td>
      <td>${escapeHtml(session.name)}</td>
      <td>${escapeHtml(durationDisplay)}</td>
      <td class="history-report-earnings">${session.billable ? escapeHtml(formatCurrency(session.earnings || 0)) : '—'}</td>
      <td>${session.billable ? escapeHtml(formatReportHourlyRate(session.displayRate, session.hasMixedRates)) : '—'}</td>
      <td>${escapeHtml(session.status)}</td>
    </tr>
  `;
  }).join('');

  historyReportTableFoot.innerHTML = `
    <tr>
      <td colspan="2">Range total</td>
      <td>${escapeHtml(formatTime(report.totals.totalMs))}</td>
      <td class="history-report-earnings">${escapeHtml(formatCurrency(report.totals.totalEarnings))}</td>
      <td>${report.totals.hasMixedReportRates
    ? 'Mixed'
    : report.totals.reportDisplayRate != null
      ? escapeHtml(formatHourlyRate(report.totals.reportDisplayRate))
      : '—'}</td>
      <td>${report.totals.sessionCount} session${report.totals.sessionCount === 1 ? '' : 's'}</td>
    </tr>
  `;
}

function renderHistoryReportPanel() {
  if (!historyReportPanel) return;

  populateHistoryReportSessionFilter();

  const { range, report } = getFilteredReportEntries();
  const hasSessions = !!report?.sessions.length;

  if (historyReportSummary) {
    historyReportSummary.innerHTML = range && report ? renderReportSummary(report) : '';
  }

  if (historyReportDailyChart) {
    historyReportDailyChart.innerHTML = hasSessions
      ? renderReportBarChart(report.dailyBars, 'No billable earnings in this range.')
      : '';
  }

  if (historyReportSessionChart) {
    historyReportSessionChart.innerHTML = hasSessions
      ? renderReportBarChart(report.sessionBars, 'No billable sessions in this range.')
      : '';
  }

  renderReportTable(hasSessions ? report : null);

  if (historyExportPdfBtn) {
    historyExportPdfBtn.disabled = !hasSessions;
    historyExportPdfBtn.classList.toggle('hidden', historyModalTab !== 'report');
  }

  const hasBillableInvoiceLines = !!report && getInvoiceBillableLines(report).length > 0;
  if (historyExportInvoiceBtn) {
    historyExportInvoiceBtn.disabled = !hasBillableInvoiceLines;
    historyExportInvoiceBtn.classList.toggle('hidden', historyModalTab !== 'report');
  }
}

function setHistoryModalTab(tab) {
  historyModalTab = tab === 'report' ? 'report' : tab === 'archive' ? 'archive' : 'sessions';
  closeHistoryReportSessionMenu();

  historyTabSessionsBtn?.classList.toggle('history-modal-tab--active', historyModalTab === 'sessions');
  historyTabReportBtn?.classList.toggle('history-modal-tab--active', historyModalTab === 'report');
  historyTabArchiveBtn?.classList.toggle('history-modal-tab--active', historyModalTab === 'archive');
  historyTabSessionsBtn?.setAttribute('aria-selected', historyModalTab === 'sessions' ? 'true' : 'false');
  historyTabReportBtn?.setAttribute('aria-selected', historyModalTab === 'report' ? 'true' : 'false');
  historyTabArchiveBtn?.setAttribute('aria-selected', historyModalTab === 'archive' ? 'true' : 'false');
  historySessionsPanel?.classList.toggle('hidden', historyModalTab !== 'sessions');
  historyReportPanel?.classList.toggle('hidden', historyModalTab !== 'report');
  historyArchivePanel?.classList.toggle('hidden', historyModalTab !== 'archive');
  historyDateToolbar?.classList.toggle('hidden', historyModalTab === 'archive');
  historyExportPdfBtn?.classList.toggle('hidden', historyModalTab !== 'report');
  historyExportInvoiceBtn?.classList.toggle('hidden', historyModalTab !== 'report');
  historyExportCsvBtn?.classList.toggle('hidden', historyModalTab !== 'sessions');

  refreshHistoryModalPanels();
}

function refreshHistoryModalPanels() {
  populateHistoryReportSessionFilter();
  if (historyModalTab === 'archive') {
    renderArchivePanel();
  } else {
    renderHistoryModal();
  }
  if (historyModalTab === 'report') {
    renderHistoryReportPanel();
  }
  syncHistoryExportCsvButton();
}

function initializeHistoryReportRange(preset = 'last30') {
  const range = getReportRangePreset(preset);
  if (historyReportStartInput) historyReportStartInput.value = formatDateInputValue(range.startMs);
  if (historyReportEndInput) historyReportEndInput.value = formatDateInputValue(range.endMs);
}

function wrapPdfHtml(title, styles, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>${styles}</style>
</head>
<body>${bodyHtml}</body>
</html>`;
}

const PDF_BASE_STYLES = `
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 32px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #111;
    background: #fff;
    font-size: 12px;
    line-height: 1.4;
  }
`;

const EARNINGS_REPORT_PDF_STYLES = `
  ${PDF_BASE_STYLES}
  h1 {
    margin: 0 0 4px;
    font-size: 22px;
    font-weight: 700;
  }
  .subtitle {
    margin: 0 0 20px;
    color: #666;
    font-size: 13px;
  }
  .summary {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-bottom: 24px;
    padding: 12px 14px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: #fafafa;
  }
  .summary strong { color: #111; }
  .summary .earnings strong { color: #15803d; }
  h2 {
    margin: 0 0 8px;
    font-size: 11px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #666;
  }
  .section {
    margin-bottom: 20px;
    break-inside: avoid;
  }
  .report-bar-row {
    display: grid;
    grid-template-columns: 96px 1fr 72px;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  .report-bar-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #555;
  }
  .report-bar-track {
    height: 10px;
    border-radius: 4px;
    background: #ececec;
    overflow: hidden;
  }
  .report-bar-fill {
    height: 100%;
    min-width: 2px;
    border-radius: 4px;
    background: #30d158;
  }
  .report-bar-value {
    text-align: right;
    color: #15803d;
    font-weight: 600;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;
  }
  th, td {
    padding: 6px 8px;
    border-bottom: 1px solid #e5e5e5;
    text-align: left;
  }
  th {
    font-size: 10px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #666;
  }
  td:nth-child(3), td:nth-child(4), td:nth-child(5) { text-align: right; }
  .earnings { color: #15803d; font-weight: 600; }
  tfoot td {
    font-weight: 700;
    border-top: 1px solid #bbb;
    border-bottom: none;
  }
  tr { break-inside: avoid; }
  .footnote {
    margin-top: 12px;
    color: #666;
    font-size: 11px;
  }
  .history-report-chart-empty {
    margin: 0;
    color: #666;
  }
`;

const INVOICE_PDF_STYLES = `
  ${PDF_BASE_STYLES}
  body { line-height: 1.5; }
  h1 {
    margin: 0 0 24px;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .meta-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 28px;
  }
  .meta-block h2 {
    margin: 0 0 8px;
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #666;
    font-weight: 600;
  }
  .meta-block p {
    margin: 0;
    color: #111;
    white-space: pre-line;
  }
  .invoice-details {
    text-align: right;
  }
  .invoice-details p {
    margin: 0 0 4px;
    color: #333;
  }
  .invoice-details strong {
    color: #111;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;
  }
  th, td {
    padding: 8px 10px;
    border-bottom: 1px solid #e5e5e5;
    text-align: left;
  }
  th {
    font-size: 10px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #666;
    font-weight: 600;
  }
  td:nth-child(3), td:nth-child(4), td:nth-child(5) { text-align: right; }
  th:nth-child(3), th:nth-child(4), th:nth-child(5) { text-align: right; }
  .amount { font-weight: 600; }
  tfoot td {
    font-weight: 700;
    border-top: 2px solid #111;
    border-bottom: none;
    font-size: 13px;
  }
  .footnote {
    margin-top: 16px;
    color: #666;
    font-size: 11px;
  }
  .invoice-logo {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    object-fit: cover;
    display: block;
    margin-bottom: 12px;
  }
`;

function buildEarningsReportContent(report) {
  const dailyChart = renderReportBarChart(
    report.dailyBars,
    'No billable earnings in this range.',
  );
  const sessionChart = renderReportBarChart(
    report.sessionBars,
    'No billable sessions in this range.',
  );
  const tableRows = report.sessions.map((session) => {
    const durationDisplay = session.billable
      ? formatBillableDurationDisplay(session.trackedMs, session.durationMs)
      : formatTime(session.durationMs);
    return `
    <tr>
      <td>${escapeHtml(formatReportDate(session.date))}</td>
      <td>${escapeHtml(session.name)}</td>
      <td>${escapeHtml(durationDisplay)}</td>
      <td class="earnings">${session.billable ? escapeHtml(formatCurrency(session.earnings || 0)) : '—'}</td>
      <td>${session.billable ? escapeHtml(formatReportHourlyRate(session.displayRate, session.hasMixedRates)) : '—'}</td>
      <td>${escapeHtml(session.status)}</td>
    </tr>
  `;
  }).join('');

  const footnote = report.hasMixedRatesNote
    ? '<p class="footnote">Sessions with mixed billing rates show "Mixed" in the hourly rate column.</p>'
    : '';

  const rateSummary = report.totals.hasMixedReportRates
    ? '<span><strong>Mixed</strong> rates</span>'
    : report.totals.reportDisplayRate != null
      ? `<span><strong>${escapeHtml(formatHourlyRate(report.totals.reportDisplayRate))}</strong> rate</span>`
      : '';

  return `
  <h1>Earnings Report</h1>
  <p class="subtitle">${escapeHtml(report.range.startLabel)} – ${escapeHtml(report.range.endLabel)}${report.range.sessionName ? `<br />Session: ${escapeHtml(report.range.sessionName)}` : ''}</p>
  <div class="summary">
    <span><strong>${report.totals.sessionCount}</strong> session${report.totals.sessionCount === 1 ? '' : 's'}</span>
    <span><strong>${escapeHtml(formatTime(report.totals.totalMs))}</strong> billed</span>
    <span class="earnings"><strong>${escapeHtml(formatCurrency(report.totals.totalEarnings))}</strong> earned</span>
    ${rateSummary}
  </div>
  <div class="section">
    <h2>Daily earnings</h2>
    ${dailyChart}
  </div>
  <div class="section">
    <h2>Earnings by session</h2>
    ${sessionChart}
  </div>
  <div class="section">
    <h2>Sessions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Session</th>
          <th>Hours</th>
          <th>Earnings</th>
          <th>Hourly rate</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
      <tfoot>
        <tr>
          <td colspan="2">Range total</td>
          <td>${escapeHtml(formatTime(report.totals.totalMs))}</td>
          <td class="earnings">${escapeHtml(formatCurrency(report.totals.totalEarnings))}</td>
          <td>${report.totals.hasMixedReportRates
    ? 'Mixed'
    : report.totals.reportDisplayRate != null
      ? escapeHtml(formatHourlyRate(report.totals.reportDisplayRate))
      : '—'}</td>
          <td>${report.totals.sessionCount} session${report.totals.sessionCount === 1 ? '' : 's'}</td>
        </tr>
      </tfoot>
    </table>
  </div>
  ${footnote}`;
}

function buildEarningsReportHtml(report) {
  return wrapPdfHtml(
    'Earnings Report',
    EARNINGS_REPORT_PDF_STYLES,
    buildEarningsReportContent(report),
  );
}

function buildInvoiceFromBlock(invoiceSettings) {
  const parts = [];
  if (invoiceSettings.logoDataUrl) {
    parts.push(`<img class="invoice-logo" src="${invoiceSettings.logoDataUrl}" alt="" />`);
  }
  if (invoiceSettings.name) parts.push(escapeHtml(invoiceSettings.name));
  if (invoiceSettings.businessName) parts.push(escapeHtml(invoiceSettings.businessName));
  if (invoiceSettings.email) parts.push(escapeHtml(invoiceSettings.email));
  if (invoiceSettings.address) {
    parts.push(escapeHtml(invoiceSettings.address).replace(/\n/g, '<br />'));
  }
  if (!parts.length) return '—';
  return parts.join('<br />');
}

function buildInvoiceContent(report, invoiceSettings, invoiceDateMs = Date.now()) {
  const invoiceNumber = generateInvoiceNumber(report.range.sessionName, invoiceDateMs);
  const billableLines = getInvoiceBillableLines(report);
  const totalDue = getInvoiceBillableTotal(report);
  const billTo = (report.range.sessionName || '').trim() || 'Multiple sessions';
  const hasMixedRatesNote = billableLines.some((line) => line.hasMixedRates);

  const lineRows = billableLines.map((line) => `
    <tr>
      <td>${escapeHtml(formatReportDate(line.date))}</td>
      <td>${escapeHtml(line.description)}</td>
      <td>${escapeHtml(formatBillableHours(line.durationMs))}</td>
      <td>${escapeHtml(formatReportHourlyRate(line.displayRate, line.hasMixedRates))}</td>
      <td class="amount">${escapeHtml(formatCurrency(line.earnings || 0))}</td>
    </tr>
  `).join('');

  const footnote = hasMixedRatesNote
    ? '<p class="footnote">Sessions with mixed billing rates show "Mixed" in the rate column.</p>'
    : '';

  return `
  <h1>Invoice</h1>
  <div class="meta-grid">
    <div class="meta-block">
      <h2>Bill From</h2>
      <p>${buildInvoiceFromBlock(invoiceSettings)}</p>
    </div>
    <div class="meta-block invoice-details">
      <p><strong>Invoice #</strong> ${escapeHtml(invoiceNumber)}</p>
      <p><strong>Date</strong> ${escapeHtml(formatReportDate(invoiceDateMs))}</p>
      <p><strong>Service period</strong> ${escapeHtml(report.range.startLabel)} – ${escapeHtml(report.range.endLabel)}</p>
    </div>
  </div>
  <div class="meta-block">
    <h2>Bill To</h2>
    <p>${escapeHtml(billTo)}</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>Date</th>
        <th>Description</th>
        <th>Hours</th>
        <th>Rate</th>
        <th>Amount</th>
      </tr>
    </thead>
    <tbody>${lineRows}</tbody>
    <tfoot>
      <tr>
        <td colspan="4">Total due</td>
        <td class="amount">${escapeHtml(formatCurrency(totalDue))}</td>
      </tr>
    </tfoot>
  </table>
  ${footnote}`;
}

function buildInvoiceHtml(report, invoiceSettings) {
  const invoiceDateMs = Date.now();
  const invoiceNumber = generateInvoiceNumber(report.range.sessionName, invoiceDateMs);
  return wrapPdfHtml(
    `Invoice ${invoiceNumber}`,
    INVOICE_PDF_STYLES,
    buildInvoiceContent(report, invoiceSettings, invoiceDateMs),
  );
}

async function handleExportEarningsReportPdf() {
  const { report } = getFilteredReportEntries();
  if (!report?.sessions.length) return;

  const defaultFileName = report.range.sessionName
    ? `Earnings Report ${sanitizeFileNamePart(report.range.sessionName)} ${formatDateInputValue(report.range.startMs)} to ${formatDateInputValue(report.range.endMs)}.pdf`
    : `Earnings Report ${formatDateInputValue(report.range.startMs)} to ${formatDateInputValue(report.range.endMs)}.pdf`;
  const html = buildEarningsReportHtml(report);

  historyExportPdfBtn.disabled = true;
  try {
    const result = await window.slashIt.exportEarningsReportPdf({
      html,
      defaultFileName,
      dialogTitle: 'Create report',
    });
    if (result.error) {
      showAppAlert(result.error, { title: 'Create report' });
    }
  } finally {
    const { report: latestReport } = getFilteredReportEntries();
    historyExportPdfBtn.disabled = !latestReport?.sessions.length;
  }
}

async function handleExportInvoicePdf() {
  const { report } = getFilteredReportEntries();
  const billableLines = report ? getInvoiceBillableLines(report) : [];
  if (!billableLines.length) return;

  const invoiceDateMs = Date.now();
  const defaultFileName = report.range.sessionName
    ? `Invoice ${sanitizeFileNamePart(sessionNameToInvoicePrefix(report.range.sessionName))} ${formatInvoiceNumberDate(invoiceDateMs)}.pdf`
    : `Invoice ${formatInvoiceNumberDate(invoiceDateMs)}.pdf`;
  const html = buildInvoiceHtml(report, state.invoiceSettings);

  historyExportInvoiceBtn.disabled = true;
  try {
    const result = await window.slashIt.exportEarningsReportPdf({
      html,
      defaultFileName,
      dialogTitle: 'Create invoice',
    });
    if (result.error) {
      showAppAlert(result.error, { title: 'Create invoice' });
    }
  } finally {
    const { report: latestReport } = getFilteredReportEntries();
    historyExportInvoiceBtn.disabled = !getInvoiceBillableLines(latestReport).length;
  }
}

const HISTORY_CSV_HEADERS = [
  'Session',
  'Date',
  'Started',
  'Ended',
  'Session status',
  'Task',
  'Task status',
  'Duration',
  'Hours',
  'Billable',
  'Hourly rate',
  'Earnings',
];

function escapeCsvField(value) {
  const text = value == null ? '' : String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function buildCsv(rows) {
  return rows.map((row) => row.map(escapeCsvField).join(',')).join('\r\n');
}

function formatCsvDateTime(ms) {
  if (!ms) return '';
  const date = new Date(ms);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function formatCsvHours(ms) {
  if (!ms || ms <= 0) return '';
  return (ms / 3600000).toFixed(2);
}

function formatCsvMoney(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '';
  return value.toFixed(2);
}

function getHistoryEntryExportName(entry) {
  const sessionId = getHistoryEntrySourceSessionId(entry);
  const planned = getPlannedSession(sessionId);
  const plannedName = (planned?.name || '').trim();
  if (plannedName) return plannedName;
  if (sessionId === QUICK_START_SESSION_ID) return QUICK_START_DEFAULT_NAME;
  return getHistoryEntryName(entry);
}

function getHistoryTaskStatusExportLabel(status) {
  if (status === 'skipped') return 'Skipped';
  if (status === 'incomplete') return 'Incomplete';
  return 'Completed';
}

function buildHistoryEntryCsvRows(entry) {
  const sessionName = getHistoryEntryExportName(entry);
  const date = formatDateInputValue(entry.endedAt);
  const started = formatCsvDateTime(entry.startedAt);
  const ended = formatCsvDateTime(entry.endedAt);
  const sessionStatus = entry.status === 'abandoned' ? 'Abandoned' : 'Completed';
  const tasks = entry.tasks?.length ? entry.tasks : [null];

  return tasks.map((task) => {
    if (!task) {
      return [
        sessionName,
        date,
        started,
        ended,
        sessionStatus,
        '',
        '',
        '',
        formatCsvHours(getHistoryEntryTotalMs(entry)),
        '',
        '',
        '',
      ];
    }

    const billable = !!(task.hourlyRateEnabled && task.hourlyRate);
    const earnings = billable ? getHistoryTaskEarnings(task) : null;
    const rate = billable ? parseHourlyRate(task.hourlyRate) : null;

    return [
      sessionName,
      date,
      started,
      ended,
      sessionStatus,
      task.text || '',
      getHistoryTaskStatusExportLabel(task.status),
      task.durationMs ? formatTime(task.durationMs) : '',
      formatCsvHours(task.durationMs),
      billable ? 'Yes' : 'No',
      rate == null ? '' : formatCsvMoney(rate),
      earnings == null ? '' : formatCsvMoney(earnings),
    ];
  });
}

function buildHistoryEntriesCsv(entries) {
  const rows = [HISTORY_CSV_HEADERS];
  entries.forEach((entry) => {
    rows.push(...buildHistoryEntryCsvRows(entry));
  });
  return `\uFEFF${buildCsv(rows)}`;
}

function buildHistoryCsvFileName(entries) {
  if (entries.length === 1) {
    const entry = entries[0];
    const name = sanitizeFileNamePart(getHistoryEntryExportName(entry)) || 'Session';
    return `Session History ${name} ${formatDateInputValue(entry.endedAt)}.csv`;
  }

  const range = getCurrentReportRange();
  const sessionId = historyReportSessionFilter?.trim() || '';
  const sessionLabel = sessionId
    ? getReportSessionOptions().find((option) => option.id === sessionId)?.label || ''
    : '';
  if (range && sessionLabel) {
    return `Session History ${sanitizeFileNamePart(sessionLabel)} ${formatDateInputValue(range.startMs)} to ${formatDateInputValue(range.endMs)}.csv`;
  }
  if (range) {
    return `Session History ${formatDateInputValue(range.startMs)} to ${formatDateInputValue(range.endMs)}.csv`;
  }
  return 'Session History.csv';
}

function syncHistoryExportCsvButton() {
  if (!historyExportCsvBtn) return;
  const onSessions = historyModalTab === 'sessions';
  historyExportCsvBtn.classList.toggle('hidden', !onSessions);
  historyExportCsvBtn.disabled = !onSessions || getFilteredSessionHistoryEntries().length === 0;
}

async function exportHistoryEntriesCsv(entries) {
  if (!entries?.length) return;

  try {
    const result = await window.slashIt.exportTextFile({
      content: buildHistoryEntriesCsv(entries),
      defaultFileName: buildHistoryCsvFileName(entries),
      dialogTitle: entries.length === 1 ? 'Export session' : 'Export session history',
      filters: [{ name: 'CSV', extensions: ['csv'] }],
    });
    if (result?.error) {
      showAppAlert(result.error, { title: 'Export failed' });
    }
  } catch {
    showAppAlert('Could not export the file.', { title: 'Export failed' });
  }
}

async function handleExportHistoryCsv() {
  const entries = getFilteredSessionHistoryEntries();
  if (!entries.length) return;

  historyExportCsvBtn.disabled = true;
  try {
    await exportHistoryEntriesCsv(entries);
  } finally {
    syncHistoryExportCsvButton();
  }
}

function handleHistoryDatePresetClick(event) {
  const preset = event.target.closest('[data-report-preset]')?.dataset.reportPreset;
  if (!preset) return;
  closeHistoryReportSessionMenu();
  initializeHistoryReportRange(preset);
  refreshHistoryModalPanels();
}

function handleHistoryDateChange() {
  closeHistoryReportSessionMenu();
  refreshHistoryModalPanels();
}

function handleHistoryDateIconClick(event) {
  const btn = event.target.closest('.history-report-date-icon-btn');
  if (!btn) return;
  event.preventDefault();

  const input = document.getElementById(btn.dataset.dateTarget);
  if (!input) return;

  if (typeof input.showPicker === 'function') {
    input.showPicker();
    return;
  }

  input.focus();
  input.click();
}

function renderHistoryEntry(entry) {
  const isExpanded = expandedHistoryEntryIds.has(entry.id);
  const isHighlighted = historyHighlightRunId && entry.runId === historyHighlightRunId;
  const statusLabel = entry.status === 'abandoned' ? 'Abandoned' : 'Completed';
  const statusClass = entry.status === 'abandoned'
    ? 'history-status-badge--abandoned'
    : 'history-status-badge--completed';
  const taskSummary = `${entry.completedCount} of ${entry.totalCount} task${entry.totalCount === 1 ? '' : 's'}`;
  const hasBillableTasks = entryHasBillableTasks(entry);
  const isQuickStart = getHistoryEntrySourceSessionId(entry) === QUICK_START_SESSION_ID;
  const entryEarnings = hasBillableTasks ? getHistoryEntryEarnings(entry) : 0;
  const earningsSummary = hasBillableTasks && entryEarnings > 0
    ? ` · ${formatCurrency(entryEarnings)}`
    : '';

  return `
    <article class="history-entry${isExpanded ? ' history-entry--expanded' : ''}${isHighlighted ? ' history-entry--highlight' : ''}" data-entry-id="${escapeHtml(entry.id)}">
      <button type="button" class="history-entry-header" aria-expanded="${isExpanded}">
        <div class="history-entry-main">
          <div class="history-entry-top">
            <span class="history-entry-name">${escapeHtml(getHistoryEntryDisplayName(entry))}</span>
            <span class="history-status-badge ${statusClass}">${statusLabel}</span>
            ${hasBillableTasks ? '<span class="history-status-badge history-status-badge--billable">Billable</span>' : ''}
            ${isQuickStart ? '<span class="history-status-badge history-status-badge--quick-start">Quick Start</span>' : ''}
          </div>
          <div class="history-entry-meta">
            ${escapeHtml(formatRelativeBackupTime(entry.endedAt))} · ${escapeHtml(formatTime(getHistoryEntryTotalMs(entry)))} · ${escapeHtml(taskSummary)}${escapeHtml(earningsSummary)}
          </div>
        </div>
        <span class="history-entry-chevron" aria-hidden="true">›</span>
      </button>
      <div class="history-entry-detail">
        <div class="history-entry-date-row">
          <label class="history-entry-date-label" for="history-entry-date-${escapeHtml(entry.id)}">Session date</label>
          <input
            id="history-entry-date-${escapeHtml(entry.id)}"
            type="date"
            class="history-entry-date-input"
            value="${escapeHtml(formatDateInputValue(entry.endedAt))}"
            title="Session date"
          />
        </div>
        <ul class="history-task-list">
          ${entry.tasks.map((task, taskIndex) => renderHistoryTaskItem(task, entry.id, taskIndex)).join('')}
        </ul>
        ${hasBillableTasks && entryEarnings > 0 ? `
          <div class="history-entry-billable-summary">
            <span class="history-entry-billable-label">Total earnings</span>
            <span class="history-entry-billable-amount">${escapeHtml(formatCurrency(entryEarnings))}</span>
          </div>
        ` : ''}
        <div class="history-entry-actions">
          <button type="button" class="history-restore-btn" data-restore-id="${escapeHtml(entry.id)}" title="Add these tasks back to your session list">Copy to list</button>
          <button type="button" class="history-export-csv-btn" data-export-id="${escapeHtml(entry.id)}" title="Export this session as a CSV file">Export CSV</button>
          <button type="button" class="history-delete-btn" data-delete-id="${escapeHtml(entry.id)}">Delete</button>
        </div>
      </div>
    </article>
  `;
}

function renderArchivedSessionEntry(session) {
  const isExpanded = expandedArchivedSessionIds.has(session.id);
  const taskCount = session.tasks.length;
  const taskLabel = `${taskCount} task${taskCount === 1 ? '' : 's'}`;

  return `
    <article class="history-entry${isExpanded ? ' history-entry--expanded' : ''}" data-archived-id="${escapeHtml(session.id)}">
      <button type="button" class="history-entry-header" aria-expanded="${isExpanded}">
        <div class="history-entry-main">
          <div class="history-entry-top">
            <span class="history-entry-name">${escapeHtml(session.name)}</span>
            <span class="history-status-badge history-status-badge--completed">Archived</span>
          </div>
          <div class="history-entry-meta">
            ${escapeHtml(formatRelativeBackupTime(session.archivedAt))} · ${escapeHtml(taskLabel)}
          </div>
        </div>
        <span class="history-entry-chevron" aria-hidden="true">›</span>
      </button>
      <div class="history-entry-detail">
        ${taskCount > 0 ? `
          <ul class="history-task-list">
            ${session.tasks.map((task) => `
              <li class="history-task-item">
                <span class="history-task-label">${escapeHtml(task.text)}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}
        <div class="history-entry-actions">
          <button type="button" class="history-restore-btn" data-restore-archived-id="${escapeHtml(session.id)}" title="Restore this session to your list">Restore to list</button>
          <button type="button" class="history-delete-btn" data-delete-archived-id="${escapeHtml(session.id)}" title="Permanently delete this session">Delete forever</button>
        </div>
      </div>
    </article>
  `;
}

function renderArchivePanel() {
  if (!historyArchiveList) return;

  const sessions = [...state.archivedPlannedSessions].sort((a, b) => b.archivedAt - a.archivedAt);
  if (sessions.length === 0) {
    historyArchiveList.innerHTML = '<p class="history-empty">No archived sessions. Archive a session from your list when you\'re done with it.</p>';
    return;
  }

  historyArchiveList.innerHTML = sessions.map(renderArchivedSessionEntry).join('');
}

function handleArchiveListClick(event) {
  const restoreBtn = event.target.closest('[data-restore-archived-id]');
  if (restoreBtn) {
    event.stopPropagation();
    restoreArchivedPlannedSession(restoreBtn.dataset.restoreArchivedId);
    return;
  }

  const deleteBtn = event.target.closest('[data-delete-archived-id]');
  if (deleteBtn) {
    event.stopPropagation();
    openDeleteSessionForeverModal(deleteBtn.dataset.deleteArchivedId, 'archived');
    return;
  }

  const header = event.target.closest('.history-entry-header');
  if (!header) return;

  const entryEl = header.closest('.history-entry');
  const sessionId = entryEl?.dataset.archivedId;
  if (!sessionId) return;

  if (expandedArchivedSessionIds.has(sessionId)) {
    expandedArchivedSessionIds.delete(sessionId);
  } else {
    expandedArchivedSessionIds.clear();
    expandedArchivedSessionIds.add(sessionId);
  }
  renderArchivePanel();
}

function renderHistoryModal() {
  if (!historyList) return;

  const entries = getFilteredSessionHistoryEntries();
  if (entries.length === 0) {
    if (state.sessionHistory.length === 0) {
      historyList.innerHTML = '<p class="history-empty">No sessions yet. Finish or abandon a focus run to see it here.</p>';
    } else if (historyReportSessionFilter) {
      historyList.innerHTML = '<p class="history-empty">No sessions match this session filter.</p>';
    } else {
      historyList.innerHTML = '<p class="history-empty">No sessions in this date range.</p>';
    }
    return;
  }

  historyList.innerHTML = entries.map(renderHistoryEntry).join('');

  if (historyHighlightRunId) {
    const highlighted = historyList.querySelector('.history-entry--highlight');
    highlighted?.scrollIntoView({ block: 'nearest' });
  }
}

function ensureHistoryRangeIncludesEntry(entry) {
  if (!entry?.endedAt || !historyReportStartInput || !historyReportEndInput) return;

  const range = getCurrentReportRange();
  if (!range) {
    initializeHistoryReportRange('last30');
    return;
  }

  if (entry.endedAt >= range.startMs && entry.endedAt <= range.endMs) return;

  const entryDayStartMs = parseDateInputToStartMs(formatDateInputValue(entry.endedAt));
  if (entryDayStartMs == null) return;

  if (entry.endedAt < range.startMs) {
    historyReportStartInput.value = formatDateInputValue(Math.min(entryDayStartMs, range.startMs));
  }
  if (entry.endedAt > range.endMs) {
    historyReportEndInput.value = formatDateInputValue(entry.endedAt);
  }
}

function openHistoryModal(highlightRunId = null) {
  hideSettingsMenu();
  historyHighlightRunId = highlightRunId;

  if (!historyReportStartInput?.value) {
    initializeHistoryReportRange('last30');
  }

  if (highlightRunId) {
    const entry = state.sessionHistory.find((item) => item.runId === highlightRunId);
    if (entry) {
      expandedHistoryEntryIds.clear();
      expandedHistoryEntryIds.add(entry.id);
      ensureHistoryRangeIncludesEntry(entry);
    }
  }

  if (highlightRunId) {
    setHistoryModalTab('sessions');
  } else {
    refreshHistoryModalPanels();
  }

  historyModal.classList.remove('hidden');
}

function closeHistoryModal() {
  closeHistoryReportSessionMenu();
  if (!deleteSessionForeverModal.classList.contains('hidden')) {
    closeDeleteSessionForeverModal();
  }
  if (!deleteHistoryModal.classList.contains('hidden')) {
    closeDeleteHistoryModal();
  }
  historyModal.classList.add('hidden');
  historyHighlightRunId = null;
}

const ANALYTICS_SESSION_COLORS = [
  '#ff5500', '#30d158', '#64d2ff', '#bf5af2', '#ffd60a',
  '#ff9f0a', '#5e5ce6', '#ff375f', '#ac8e68', '#40c8e0',
];

const ANALYTICS_PRESET_LABELS = {
  workWeek: 'last work week',
  last7: 'last 7 days',
  last14: 'last 14 days',
  lastMonth: 'last month',
  last3Months: 'last 3 months',
  custom: 'previous period',
};

function updateAnalyticsMenuVisibility() {
  if (!settingsAnalyticsBtn) return;
  const enabled = isLabsFeatureEnabled('analytics');
  settingsAnalyticsBtn.classList.toggle('hidden', !enabled);
  if (!enabled && analyticsModal && !analyticsModal.classList.contains('hidden')) {
    closeAnalyticsModal();
  }
}

function formatAnalyticsDuration(ms) {
  if (ms == null || !Number.isFinite(ms) || ms <= 0) return '0h 0m';
  const totalMinutes = Math.round(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

function hashStringToIndex(value, modulo) {
  const str = String(value || '');
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % modulo;
}

function getSessionAnalyticsColor(sessionId) {
  return ANALYTICS_SESSION_COLORS[
    hashStringToIndex(sessionId || 'session', ANALYTICS_SESSION_COLORS.length)
  ];
}

function getAnalyticsRangeEndOfToday() {
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999,
  ).getTime();
}

function getAnalyticsRange(preset, customStartStr, customEndStr) {
  const endMs = getAnalyticsRangeEndOfToday();
  const now = new Date();

  if (preset === 'custom') {
    const startMs = parseDateInputToStartMs(customStartStr);
    const customEnd = parseDateInputToEndMs(customEndStr);
    if (startMs == null || customEnd == null || startMs > customEnd) return null;
    return { startMs, endMs: customEnd, preset: 'custom' };
  }

  let startMs;
  if (preset === 'workWeek') {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay());
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  } else if (preset === 'last7') {
    const start = new Date(now);
    start.setDate(now.getDate() - 6);
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  } else if (preset === 'last14') {
    const start = new Date(now);
    start.setDate(now.getDate() - 13);
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  } else if (preset === 'lastMonth') {
    startMs = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate(), 0, 0, 0, 0).getTime();
  } else if (preset === 'last3Months') {
    startMs = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate(), 0, 0, 0, 0).getTime();
  } else {
    const start = new Date(now);
    start.setDate(now.getDate() - 13);
    start.setHours(0, 0, 0, 0);
    startMs = start.getTime();
  }

  return { startMs, endMs, preset };
}

function getPriorAnalyticsRange(range) {
  if (!range) return null;
  const duration = range.endMs - range.startMs;
  return {
    startMs: range.startMs - duration - 1,
    endMs: range.startMs - 1,
    preset: 'prior',
  };
}

function getAnalyticsSessionDisplayName(sessionId, fallbackName) {
  if (sessionId === BRAINDUMP_SESSION_ID) return 'Braindump';
  const planned = getPlannedSession(sessionId);
  if (planned?.name) return planned.name;
  const archived = getArchivedPlannedSession(sessionId);
  if (archived?.name) return archived.name;
  return (fallbackName || 'Session').trim() || 'Session';
}

function flattenCompletedHistoryTasks(history, range) {
  if (!range) return [];
  const entries = filterSessionHistoryByRange(history, range.startMs, range.endMs);
  const tasks = [];
  entries.forEach((entry) => {
    (entry.tasks || []).forEach((task) => {
      if (task.status !== 'completed') return;
      const sessionId = task.sourceSessionId || entry.sourceSessionId || BRAINDUMP_SESSION_ID;
      const sessionName = getAnalyticsSessionDisplayName(
        sessionId,
        task.sourceSessionName || entry.name,
      );
      tasks.push({
        text: task.text || 'Untitled task',
        sessionId,
        sessionName,
        limitMs: task.limitMs ?? null,
        durationMs: task.durationMs ?? 0,
        endedAt: entry.endedAt,
      });
    });
  });
  return tasks;
}

function filterAnalyticsTasksBySession(tasks, sessionId) {
  if (!sessionId) return tasks;
  return tasks.filter((task) => task.sessionId === sessionId);
}

function eachDayInRange(range, callback) {
  if (!range) return;
  const cursor = new Date(range.startMs);
  cursor.setHours(0, 0, 0, 0);
  const end = new Date(range.endMs);
  end.setHours(0, 0, 0, 0);
  while (cursor.getTime() <= end.getTime()) {
    const dayStart = cursor.getTime();
    const dayEnd = new Date(
      cursor.getFullYear(),
      cursor.getMonth(),
      cursor.getDate(),
      23,
      59,
      59,
      999,
    ).getTime();
    callback(getLocalDateKey(dayStart), dayStart, dayEnd);
    cursor.setDate(cursor.getDate() + 1);
  }
}

function computeBraindumpAverageAge() {
  ensureBraindumpSession();
  const braindump = getBraindumpSession();
  const now = Date.now();
  const ages = (braindump?.tasks || [])
    .map((task) => (typeof task.createdAt === 'number' ? now - task.createdAt : null))
    .filter((age) => age != null && age >= 0);
  if (ages.length === 0) {
    return { averageMs: null, count: 0, badge: null };
  }
  const averageMs = ages.reduce((sum, age) => sum + age, 0) / ages.length;
  const days = averageMs / 86400000;
  let badge = 'Average';
  let badgeClass = '';
  if (days >= 45) {
    badge = 'High';
    badgeClass = 'analytics-status-badge--high';
  } else if (days < 14) {
    badge = 'Low';
    badgeClass = 'analytics-status-badge--low';
  }
  return { averageMs, count: ages.length, badge, badgeClass };
}

function formatAnalyticsAge(ms) {
  if (ms == null) return '—';
  const hours = ms / 3600000;
  if (hours < 24) {
    const rounded = Math.max(1, Math.round(hours));
    return `${rounded} hour${rounded === 1 ? '' : 's'}`;
  }
  const days = Math.round(ms / 86400000);
  return `${days} day${days === 1 ? '' : 's'}`;
}

function computeEstimateInsight(tasks) {
  const comparable = tasks.filter(
    (task) => task.limitMs != null && task.limitMs > 0 && task.durationMs != null,
  );
  if (comparable.length === 0) {
    return {
      copy: 'Not enough estimated tasks in this range to compare actual vs estimated time.',
    };
  }
  const ratios = comparable.map((task) => (task.durationMs - task.limitMs) / task.limitMs);
  const avg = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
  const pct = Math.abs(avg * 100);
  const rounded = Math.round(pct * 10) / 10;
  if (rounded < 0.5) {
    return { copy: 'On average, you took the same amount of time to complete a task as expected.' };
  }
  if (avg < 0) {
    return {
      copy: `On average, you took ${rounded}% less time than expected to complete a task.`,
    };
  }
  return {
    copy: `On average, you took ${rounded}% more time than expected to complete a task.`,
  };
}

function computeAnalytics(range, sessionFilterId) {
  const currentTasks = filterAnalyticsTasksBySession(
    flattenCompletedHistoryTasks(state.sessionHistory, range),
    sessionFilterId,
  );
  const priorRange = getPriorAnalyticsRange(range);
  const priorTasks = filterAnalyticsTasksBySession(
    flattenCompletedHistoryTasks(state.sessionHistory, priorRange),
    sessionFilterId,
  );

  const completedCount = currentTasks.length;
  const priorCount = priorTasks.length;
  const totalActualMs = currentTasks.reduce((sum, task) => sum + (task.durationMs || 0), 0);
  let trendPct = 0;
  if (priorCount > 0) {
    trendPct = ((completedCount - priorCount) / priorCount) * 100;
  } else if (completedCount > 0) {
    trendPct = 100;
  }

  const sessionMap = new Map();
  currentTasks.forEach((task) => {
    if (!sessionMap.has(task.sessionId)) {
      sessionMap.set(task.sessionId, {
        sessionId: task.sessionId,
        sessionName: task.sessionName,
        count: 0,
        estimatedMs: 0,
        actualMs: 0,
      });
    }
    const row = sessionMap.get(task.sessionId);
    row.count += 1;
    row.estimatedMs += task.limitMs || 0;
    row.actualMs += task.durationMs || 0;
  });

  const bySession = [...sessionMap.values()].sort((a, b) => b.count - a.count || a.sessionName.localeCompare(b.sessionName));

  const days = [];
  eachDayInRange(range, (dateKey, dayStart, dayEnd) => {
    const dayTasks = currentTasks.filter(
      (task) => task.endedAt >= dayStart && task.endedAt <= dayEnd,
    );
    const bySessionDay = new Map();
    let estimatedMs = 0;
    let actualMs = 0;
    dayTasks.forEach((task) => {
      estimatedMs += task.limitMs || 0;
      actualMs += task.durationMs || 0;
      if (!bySessionDay.has(task.sessionId)) {
        bySessionDay.set(task.sessionId, {
          sessionId: task.sessionId,
          sessionName: task.sessionName,
          count: 0,
          actualMs: 0,
        });
      }
      const bucket = bySessionDay.get(task.sessionId);
      bucket.count += 1;
      bucket.actualMs += task.durationMs || 0;
    });
    days.push({
      dateKey,
      dayStart,
      label: formatReportDay(dayStart),
      count: dayTasks.length,
      estimatedMs,
      actualMs,
      sessions: [...bySessionDay.values()],
    });
  });

  return {
    range,
    tasks: currentTasks,
    completedCount,
    priorCount,
    totalActualMs,
    trendPct,
    estimateInsight: computeEstimateInsight(currentTasks),
    braindumpAge: computeBraindumpAverageAge(),
    bySession,
    days,
  };
}

function getCurrentAnalyticsRange() {
  return getAnalyticsRange(
    analyticsPreset,
    analyticsRangeStartInput?.value,
    analyticsRangeEndInput?.value,
  );
}

function getAnalyticsSessionOptions() {
  const ids = new Set();
  const options = [];
  const addOption = (id, name) => {
    if (!id || ids.has(id)) return;
    ids.add(id);
    options.push({ id, label: getAnalyticsSessionDisplayName(id, name) });
  };

  state.plannedSessions.forEach((session) => addOption(session.id, session.name));
  (state.archivedPlannedSessions || []).forEach((session) => addOption(session.id, session.name));
  state.sessionHistory.forEach((entry) => {
    addOption(entry.sourceSessionId || BRAINDUMP_SESSION_ID, entry.name);
    (entry.tasks || []).forEach((task) => {
      addOption(task.sourceSessionId || entry.sourceSessionId || BRAINDUMP_SESSION_ID, task.sourceSessionName || entry.name);
    });
  });

  options.sort((a, b) => a.label.localeCompare(b.label));
  return options;
}

function closeAnalyticsSessionMenu() {
  analyticsSessionMenuOpen = false;
  analyticsSessionMenu?.classList.add('hidden');
  analyticsSessionTrigger?.setAttribute('aria-expanded', 'false');
  document.removeEventListener('click', handleAnalyticsSessionOutsideClick, true);
}

function handleAnalyticsSessionOutsideClick(event) {
  if (event.target.closest('#analytics-session-select-wrap')) return;
  closeAnalyticsSessionMenu();
}

function renderAnalyticsSessionMenuOptions() {
  if (!analyticsSessionMenu) return;
  const options = getAnalyticsSessionOptions();
  const selected = analyticsSessionFilter;
  const items = [
    { id: '', label: 'All sessions' },
    ...options,
  ];
  analyticsSessionMenu.innerHTML = items.map((option) => {
    const isSelected = option.id === selected;
    return `
      <button
        type="button"
        class="history-report-session-option${isSelected ? ' history-report-session-option--selected' : ''}"
        role="option"
        aria-selected="${isSelected ? 'true' : 'false'}"
        data-analytics-session-filter="${escapeHtml(option.id)}"
      >
        <span class="history-report-session-option-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        <span class="history-report-session-option-label">${escapeHtml(option.label)}</span>
      </button>
    `;
  }).join('');
}

function syncAnalyticsSessionFilterLabel() {
  if (!analyticsSessionValue) return;
  if (!analyticsSessionFilter) {
    analyticsSessionValue.textContent = 'Filter';
    return;
  }
  const option = getAnalyticsSessionOptions().find((item) => item.id === analyticsSessionFilter);
  analyticsSessionValue.textContent = option?.label || 'Filter';
}

function openAnalyticsSessionMenu() {
  if (analyticsSessionMenuOpen) {
    closeAnalyticsSessionMenu();
    return;
  }
  renderAnalyticsSessionMenuOptions();
  analyticsSessionMenuOpen = true;
  analyticsSessionMenu?.classList.remove('hidden');
  analyticsSessionTrigger?.setAttribute('aria-expanded', 'true');
  document.addEventListener('click', handleAnalyticsSessionOutsideClick, true);
}

function syncAnalyticsRangeButtons() {
  document.querySelectorAll('[data-analytics-preset]').forEach((btn) => {
    const preset = btn.getAttribute('data-analytics-preset');
    btn.classList.toggle('analytics-range-btn--active', preset === analyticsPreset);
  });
  analyticsCustomDates?.classList.toggle('hidden', analyticsPreset !== 'custom');
}

function initializeAnalyticsRange(preset = 'last14') {
  analyticsPreset = preset;
  const range = getAnalyticsRange(preset);
  if (range && analyticsRangeStartInput && analyticsRangeEndInput) {
    analyticsRangeStartInput.value = formatDateInputValue(range.startMs);
    analyticsRangeEndInput.value = formatDateInputValue(range.endMs);
  }
  syncAnalyticsRangeButtons();
}

function renderAnalyticsSummaryCards(data) {
  if (!analyticsCardCompleted || !analyticsCardEstimate || !analyticsCardBraindump) return;

  const trend = Math.round(data.trendPct);
  const trendAbs = Math.abs(trend);
  let trendClass = 'analytics-trend-badge--neutral';
  let trendArrow = '→';
  if (trend > 0) {
    trendClass = '';
    trendArrow = '↑';
  } else if (trend < 0) {
    trendClass = 'analytics-trend-badge--down';
    trendArrow = '↓';
  }
  const periodLabel = ANALYTICS_PRESET_LABELS[data.range?.preset] || 'previous period';

  analyticsCardCompleted.innerHTML = `
    <p class="analytics-card-label">Tasks completed</p>
    <p class="analytics-card-value">${data.completedCount}</p>
    <p class="analytics-card-subvalue">${formatAnalyticsDuration(data.totalActualMs)}</p>
    <span class="analytics-trend-badge ${trendClass}">${trendArrow} ${trendAbs}% vs ${escapeHtml(periodLabel)}</span>
  `;

  analyticsCardEstimate.innerHTML = `
    <p class="analytics-card-label">Actual vs estimated</p>
    <p class="analytics-card-copy">${escapeHtml(data.estimateInsight.copy)}</p>
  `;

  const age = data.braindumpAge;
  if (age.averageMs == null) {
    analyticsCardBraindump.innerHTML = `
      <p class="analytics-card-label">Braindump average task age</p>
      <p class="analytics-card-value">—</p>
      <p class="analytics-card-subvalue">Add tasks to start tracking age</p>
    `;
  } else {
    analyticsCardBraindump.innerHTML = `
      <p class="analytics-card-label">Braindump average task age</p>
      <p class="analytics-card-value">${escapeHtml(formatAnalyticsAge(age.averageMs))}</p>
      <span class="analytics-status-badge ${age.badgeClass || ''}">${escapeHtml(age.badge)}</span>
    `;
  }
}

function renderAnalyticsStackedBarChart(container, days, metric) {
  if (!container) return;
  const hasData = days.some((day) => (metric === 'time' ? day.actualMs > 0 : day.count > 0));
  if (!hasData) {
    container.innerHTML = '<div class="analytics-chart-empty">No completed tasks in this range</div>';
    return;
  }

  const width = 520;
  const height = 200;
  const pad = { top: 16, right: 12, bottom: 36, left: 36 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  const maxValue = Math.max(
    ...days.map((day) => (metric === 'time' ? day.actualMs / 3600000 : day.count)),
    1,
  );
  const barGap = 4;
  const barWidth = Math.max(4, (chartW / days.length) - barGap);

  const sessionIds = [];
  days.forEach((day) => {
    day.sessions.forEach((session) => {
      if (!sessionIds.includes(session.sessionId)) sessionIds.push(session.sessionId);
    });
  });

  const yTicks = 4;
  let bars = '';
  let labels = '';
  let grid = '';

  for (let i = 0; i <= yTicks; i += 1) {
    const value = (maxValue / yTicks) * i;
    const y = pad.top + chartH - ((value / maxValue) * chartH);
    grid += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
    const label = metric === 'time' ? `${value.toFixed(value >= 10 ? 0 : 1)}` : `${Math.round(value)}`;
    grid += `<text x="${pad.left - 6}" y="${y + 3}" text-anchor="end" fill="#9a9a9a" font-size="10" font-family="N27, monospace">${label}</text>`;
  }

  days.forEach((day, index) => {
    const x = pad.left + (index * (barWidth + barGap)) + (barGap / 2);
    let yCursor = pad.top + chartH;
    const segments = sessionIds.map((sessionId) => {
      const bucket = day.sessions.find((item) => item.sessionId === sessionId);
      const value = metric === 'time'
        ? (bucket?.actualMs || 0) / 3600000
        : (bucket?.count || 0);
      return { sessionId, value, name: bucket?.sessionName || getAnalyticsSessionDisplayName(sessionId) };
    }).filter((segment) => segment.value > 0);

    segments.forEach((segment) => {
      const segH = (segment.value / maxValue) * chartH;
      yCursor -= segH;
      const tipValue = metric === 'time'
        ? formatAnalyticsDuration(segment.value * 3600000)
        : String(segment.value);
      const tip = `${segment.name} · ${day.label}: ${tipValue}`;
      const color = getSessionAnalyticsColor(segment.sessionId);
      bars += `<rect class="analytics-chart-seg" x="${x}" y="${yCursor}" width="${barWidth}" height="${Math.max(segH, 1)}" fill="${color}" data-tip="${escapeHtml(tip)}" data-tip-color="${color}"></rect>`;
    });

    if (days.length <= 16 || index % Math.ceil(days.length / 10) === 0 || index === days.length - 1) {
      labels += `<text x="${x + barWidth / 2}" y="${height - 12}" text-anchor="middle" fill="#9a9a9a" font-size="10" font-family="N27, monospace">${escapeHtml(day.label)}</text>`;
    }
  });

  const axisLabel = metric === 'time' ? 'Hours' : '# of tasks';
  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Daily ${axisLabel}">
      ${grid}
      ${bars}
      ${labels}
      <text x="12" y="14" fill="#9a9a9a" font-size="10" font-family="N27, monospace">${axisLabel}</text>
    </svg>
  `;
}

function renderAnalyticsEstActualChart(container, days) {
  if (!container) return;
  const hasData = days.some((day) => day.estimatedMs > 0 || day.actualMs > 0);
  if (!hasData) {
    container.innerHTML = '<div class="analytics-chart-empty">No time data in this range</div>';
    return;
  }

  const width = 520;
  const height = 200;
  const pad = { top: 16, right: 12, bottom: 36, left: 36 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  const maxValue = Math.max(
    ...days.map((day) => Math.max(day.estimatedMs, day.actualMs) / 3600000),
    1,
  );
  const groupGap = 6;
  const groupWidth = Math.max(8, (chartW / days.length) - groupGap);
  const barWidth = Math.max(3, (groupWidth - 2) / 2);

  let bars = '';
  let labels = '';
  let grid = '';
  const yTicks = 4;
  for (let i = 0; i <= yTicks; i += 1) {
    const value = (maxValue / yTicks) * i;
    const y = pad.top + chartH - ((value / maxValue) * chartH);
    grid += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
    grid += `<text x="${pad.left - 6}" y="${y + 3}" text-anchor="end" fill="#9a9a9a" font-size="10" font-family="N27, monospace">${value.toFixed(value >= 10 ? 0 : 1)}</text>`;
  }

  days.forEach((day, index) => {
    const groupX = pad.left + (index * (groupWidth + groupGap)) + (groupGap / 2);
    const estH = (day.estimatedMs / 3600000 / maxValue) * chartH;
    const actH = (day.actualMs / 3600000 / maxValue) * chartH;
    const estY = pad.top + chartH - estH;
    const actY = pad.top + chartH - actH;
    const estTip = `Estimated · ${day.label}: ${formatAnalyticsDuration(day.estimatedMs)}`;
    const actTip = `Actual · ${day.label}: ${formatAnalyticsDuration(day.actualMs)}`;
    bars += `<rect class="analytics-chart-seg" x="${groupX}" y="${estY}" width="${barWidth}" height="${Math.max(estH, day.estimatedMs > 0 ? 1 : 0)}" fill="rgba(255,255,255,0.22)" data-tip="${escapeHtml(estTip)}" data-tip-color="rgba(255,255,255,0.45)"></rect>`;
    bars += `<rect class="analytics-chart-seg" x="${groupX + barWidth + 2}" y="${actY}" width="${barWidth}" height="${Math.max(actH, day.actualMs > 0 ? 1 : 0)}" fill="rgba(255,255,255,0.55)" data-tip="${escapeHtml(actTip)}" data-tip-color="rgba(255,255,255,0.75)"></rect>`;
    if (days.length <= 16 || index % Math.ceil(days.length / 10) === 0 || index === days.length - 1) {
      labels += `<text x="${groupX + groupWidth / 2}" y="${height - 12}" text-anchor="middle" fill="#9a9a9a" font-size="10" font-family="N27, monospace">${escapeHtml(day.label)}</text>`;
    }
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Estimated vs actual time">
      ${grid}
      ${bars}
      ${labels}
      <text x="12" y="14" fill="#9a9a9a" font-size="10" font-family="N27, monospace">Time (in hours)</text>
    </svg>
  `;
}

function renderAnalyticsSessionTable(data) {
  if (!analyticsSessionTableBody || !analyticsSessionTableFoot) return;
  const totalCount = data.bySession.reduce((sum, row) => sum + row.count, 0);
  const totalEstimated = data.bySession.reduce((sum, row) => sum + row.estimatedMs, 0);
  const totalActual = data.bySession.reduce((sum, row) => sum + row.actualMs, 0);
  const pctLabel = analyticsSessionMetric === 'time' ? '% (by actual time)' : '% (by # of tasks)';
  if (analyticsSessionPctHeader) analyticsSessionPctHeader.textContent = pctLabel;

  if (data.bySession.length === 0) {
    analyticsSessionTableBody.innerHTML = `
      <tr><td colspan="5" class="analytics-chart-empty" style="min-height:auto;padding:20px;">No completed tasks in this range</td></tr>
    `;
    analyticsSessionTableFoot.innerHTML = '';
    return;
  }

  analyticsSessionTableBody.innerHTML = data.bySession.map((row) => {
    const basis = analyticsSessionMetric === 'time' ? totalActual : totalCount;
    const value = analyticsSessionMetric === 'time' ? row.actualMs : row.count;
    const pct = basis > 0 ? (value / basis) * 100 : 0;
    const pctRounded = Math.round(pct);
    return `
      <tr>
        <td>
          <span class="analytics-session-cell">
            <span class="analytics-session-dot" style="background:${getSessionAnalyticsColor(row.sessionId)}"></span>
            ${escapeHtml(row.sessionName)}
          </span>
        </td>
        <td>
          <div class="analytics-pct-cell">
            <span>${pctRounded}%</span>
            <div class="analytics-pct-bar" aria-hidden="true">
              <div class="analytics-pct-bar-fill" style="width:${Math.min(100, pct)}%;background:${getSessionAnalyticsColor(row.sessionId)}"></div>
            </div>
          </div>
        </td>
        <td>${row.count}</td>
        <td>${formatAnalyticsDuration(row.estimatedMs)}</td>
        <td>${formatAnalyticsDuration(row.actualMs)}</td>
      </tr>
    `;
  }).join('');

  analyticsSessionTableFoot.innerHTML = `
    <tr>
      <td>Total</td>
      <td>100%</td>
      <td>${totalCount}</td>
      <td>${formatAnalyticsDuration(totalEstimated)}</td>
      <td>${formatAnalyticsDuration(totalActual)}</td>
    </tr>
  `;
}

function renderAnalyticsCompletedTable(data) {
  if (!analyticsCompletedTableBody || !analyticsCompletedTableFoot) return;
  const tasks = [...data.tasks].sort((a, b) => (b.endedAt || 0) - (a.endedAt || 0));

  if (tasks.length === 0) {
    analyticsCompletedTableBody.innerHTML = `
      <tr><td colspan="5" class="analytics-chart-empty" style="min-height:auto;padding:20px;">No completed tasks in this range</td></tr>
    `;
    analyticsCompletedTableFoot.innerHTML = '';
    return;
  }

  let rowsHtml = '';
  if (analyticsCompletedGrouping === 'session') {
    const groups = new Map();
    tasks.forEach((task) => {
      if (!groups.has(task.sessionId)) {
        groups.set(task.sessionId, {
          sessionId: task.sessionId,
          sessionName: task.sessionName,
          tasks: [],
        });
      }
      groups.get(task.sessionId).tasks.push(task);
    });
    [...groups.values()]
      .sort((a, b) => a.sessionName.localeCompare(b.sessionName))
      .forEach((group) => {
        rowsHtml += `
          <tr class="analytics-group-row">
            <td colspan="5">
              <span class="analytics-session-cell">
                <span class="analytics-session-dot" style="background:${getSessionAnalyticsColor(group.sessionId)}"></span>
                ${escapeHtml(group.sessionName)}
              </span>
            </td>
          </tr>
        `;
        group.tasks.forEach((task) => {
          rowsHtml += `
            <tr>
              <td>${escapeHtml(formatReportDate(task.endedAt))}</td>
              <td><div class="analytics-task-text" title="${escapeHtml(task.text)}">${escapeHtml(task.text)}</div></td>
              <td>${task.limitMs != null ? formatAnalyticsDuration(task.limitMs) : '—'}</td>
              <td>${formatAnalyticsDuration(task.durationMs)}</td>
              <td>${escapeHtml(task.sessionName)}</td>
            </tr>
          `;
        });
      });
  } else {
    rowsHtml = tasks.map((task) => `
      <tr>
        <td>${escapeHtml(formatReportDate(task.endedAt))}</td>
        <td><div class="analytics-task-text" title="${escapeHtml(task.text)}">${escapeHtml(task.text)}</div></td>
        <td>${task.limitMs != null ? formatAnalyticsDuration(task.limitMs) : '—'}</td>
        <td>${formatAnalyticsDuration(task.durationMs)}</td>
        <td>${escapeHtml(task.sessionName)}</td>
      </tr>
    `).join('');
  }

  analyticsCompletedTableBody.innerHTML = rowsHtml;
  const totalEstimated = tasks.reduce((sum, task) => sum + (task.limitMs || 0), 0);
  const totalActual = tasks.reduce((sum, task) => sum + (task.durationMs || 0), 0);
  analyticsCompletedTableFoot.innerHTML = `
    <tr>
      <td>Total</td>
      <td></td>
      <td>${formatAnalyticsDuration(totalEstimated)}</td>
      <td>${formatAnalyticsDuration(totalActual)}</td>
      <td></td>
    </tr>
  `;
}

function ensureAnalyticsChartTooltip(container) {
  if (!container) return null;
  let tip = container.querySelector('.analytics-chart-tooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'analytics-chart-tooltip hidden';
    tip.setAttribute('role', 'tooltip');
    container.appendChild(tip);
  }
  return tip;
}

function hideAnalyticsChartTooltip(container) {
  const tip = container?.querySelector('.analytics-chart-tooltip');
  if (!tip) return;
  tip.classList.add('hidden');
  tip.innerHTML = '';
}

function handleAnalyticsChartPointer(event) {
  const container = event.currentTarget;
  const segment = event.target.closest?.('[data-tip]');
  const tip = ensureAnalyticsChartTooltip(container);
  if (!tip) return;

  if (!segment || event.type === 'mouseleave') {
    hideAnalyticsChartTooltip(container);
    return;
  }

  const text = segment.getAttribute('data-tip') || '';
  const color = segment.getAttribute('data-tip-color') || '';
  tip.innerHTML = color
    ? `<span class="analytics-chart-tooltip-dot" style="background:${color}"></span><span>${escapeHtml(text)}</span>`
    : `<span>${escapeHtml(text)}</span>`;
  tip.classList.remove('hidden');

  const bounds = container.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  const tipWidth = tip.offsetWidth || 0;
  const clampedX = Math.min(Math.max(x, tipWidth / 2 + 8), bounds.width - tipWidth / 2 - 8);
  tip.style.left = `${clampedX}px`;
  tip.style.top = `${Math.max(y, 12)}px`;
}

function bindAnalyticsChartTooltips(container) {
  if (!container || container.dataset.tooltipBound === '1') return;
  container.dataset.tooltipBound = '1';
  container.addEventListener('mousemove', handleAnalyticsChartPointer);
  container.addEventListener('mouseleave', handleAnalyticsChartPointer);
}

function renderAnalyticsModal() {
  if (!analyticsModal || analyticsModal.classList.contains('hidden')) return;
  const range = getCurrentAnalyticsRange();
  if (!range) {
    if (analyticsCardCompleted) {
      analyticsCardCompleted.innerHTML = '<p class="analytics-card-copy">Choose a valid custom date range.</p>';
    }
    return;
  }

  const data = computeAnalytics(range, analyticsSessionFilter);
  renderAnalyticsSummaryCards(data);
  renderAnalyticsStackedBarChart(analyticsDailyChart, data.days, analyticsDailyMetric);
  renderAnalyticsEstActualChart(analyticsEstActualChart, data.days);
  bindAnalyticsChartTooltips(analyticsDailyChart);
  bindAnalyticsChartTooltips(analyticsEstActualChart);
  renderAnalyticsSessionTable(data);
  renderAnalyticsCompletedTable(data);
  syncAnalyticsSessionFilterLabel();
}

function setAnalyticsWindowButtonsVisible(visible) {
  if (typeof window.slashIt?.setWindowButtonsVisible !== 'function') return;
  void window.slashIt.setWindowButtonsVisible(!!visible);
}

function openAnalyticsModal() {
  if (!isLabsFeatureEnabled('analytics')) return;
  hideSettingsMenu();
  closeAnalyticsSessionMenu();
  if (!analyticsRangeStartInput?.value || !analyticsRangeEndInput?.value) {
    initializeAnalyticsRange(analyticsPreset || 'last14');
  } else {
    syncAnalyticsRangeButtons();
  }
  if (analyticsDailyMetricSelect) analyticsDailyMetricSelect.value = analyticsDailyMetric;
  if (analyticsSessionMetricSelect) analyticsSessionMetricSelect.value = analyticsSessionMetric;
  if (analyticsCompletedGroupingSelect) analyticsCompletedGroupingSelect.value = analyticsCompletedGrouping;
  analyticsModal.classList.remove('hidden');
  setAnalyticsWindowButtonsVisible(false);
  renderAnalyticsModal();
}

function closeAnalyticsModal() {
  if (!analyticsModal) return;
  closeAnalyticsSessionMenu();
  analyticsModal.classList.add('hidden');
  setAnalyticsWindowButtonsVisible(true);
}

function handleAnalyticsPresetClick(event) {
  const btn = event.target.closest('[data-analytics-preset]');
  if (!btn) return;
  const preset = btn.getAttribute('data-analytics-preset');
  if (!preset) return;
  analyticsPreset = preset;
  if (preset !== 'custom') {
    const range = getAnalyticsRange(preset);
    if (range && analyticsRangeStartInput && analyticsRangeEndInput) {
      analyticsRangeStartInput.value = formatDateInputValue(range.startMs);
      analyticsRangeEndInput.value = formatDateInputValue(range.endMs);
    }
  }
  syncAnalyticsRangeButtons();
  renderAnalyticsModal();
}

function handleAnalyticsCustomDateChange() {
  analyticsPreset = 'custom';
  syncAnalyticsRangeButtons();
  renderAnalyticsModal();
}

let appAlertResolve = null;

function sprintSchedulePromptMessage(count) {
  const lead = count === 1
    ? 'A queued task has no time.'
    : `${count} queued tasks have no time.`;
  const follow = isLabsFeatureEnabled('scheduler')
    ? 'Give each one the same time to start the Sprint, or set them in the scheduler.'
    : 'Give each one the same time to start the Sprint.';
  return `${lead} ${follow}`;
}

function openSprintScheduleModal(count) {
  if (!sprintScheduleModal || !sprintScheduleMessage) return;
  sprintScheduleMessage.textContent = sprintSchedulePromptMessage(count);
  if (sprintScheduleLimitInput) sprintScheduleLimitInput.value = '15m';
  sprintScheduleSchedulerBtn?.classList.toggle('hidden', !isLabsFeatureEnabled('scheduler'));
  sprintScheduleModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    sprintScheduleLimitInput?.focus();
    sprintScheduleLimitInput?.select();
  });
}

function closeSprintScheduleModal() {
  sprintScheduleModal?.classList.add('hidden');
}

function focusFirstQueuedLimit() {
  const missing = getIncompleteTasksMissingLimits()[0];
  const list = ganttUnscheduled?.querySelector('.planned-session--in-queue .task-list');
  if (!list || !missing) return;
  const row = [...list.querySelectorAll('.task-item')].find((item) => (
    state.sessionTasks[Number(item.dataset.taskIndex)] === missing
  ));
  const input = row?.querySelector('.task-limit-input');
  if (!input) return;
  row.scrollIntoView({ block: 'nearest' });
  input.focus();
  input.select();
}

function applySprintLimitAndStart() {
  const limitMs = parseManualLimit(sprintScheduleLimitInput?.value || '');
  if (!(limitMs > 0)) {
    if (sprintScheduleMessage) {
      sprintScheduleMessage.textContent = 'Enter a time like 15m.';
    }
    sprintScheduleLimitInput?.focus();
    sprintScheduleLimitInput?.select();
    return;
  }
  getIncompleteTasksMissingLimits().forEach((task) => {
    task.limitMs = limitMs;
  });
  closeSprintScheduleModal();
  persist();
  renderEditView();
  startSlashing();
}

function openSchedulerForSprintLimits() {
  if (!isLabsFeatureEnabled('scheduler')) return;
  closeSprintScheduleModal();
  sprintQueueRailPending = true;
  openGanttChart('planned', BRAINDUMP_SESSION_ID);
  inQueueRailExpanded = true;
  renderEditView();
  requestAnimationFrame(() => focusFirstQueuedLimit());
}

function showAppAlert(message, { title = 'Notice' } = {}) {
  return new Promise((resolve) => {
    appAlertTitle.textContent = title;
    appAlertMessage.textContent = message;
    appAlertResolve = resolve;
    appAlertModal.classList.remove('hidden');
    requestAnimationFrame(() => appAlertOkBtn.focus());
  });
}

function closeAppAlert() {
  appAlertModal.classList.add('hidden');
  if (appAlertResolve) {
    appAlertResolve();
    appAlertResolve = null;
  }
}

let whatsNewSlides = [];
let whatsNewSlideIndex = 0;
let whatsNewAppVersion = '';
let whatsNewDisplayVersion = '';
let whatsNewView = 'slides';

function renderWhatsNewVersionMeta(version) {
  if (whatsNewVersion) {
    const displayVersion = typeof getReleaseDisplayVersion === 'function'
      ? getReleaseDisplayVersion(version)
      : version;
    whatsNewVersion.textContent = `Version ${displayVersion}`;
  }
  if (whatsNewVersionDate) {
    const releaseDate = getReleaseDate(version);
    const formattedDate = releaseDate ? formatReleaseDate(releaseDate) : '';
    whatsNewVersionDate.textContent = formattedDate;
    whatsNewVersionDate.classList.toggle('hidden', !formattedDate);
  }
}

function renderWhatsNewSlide() {
  const slide = whatsNewSlides[whatsNewSlideIndex];
  if (!slide) return;
  whatsNewSlideTitle.textContent = slide.title;
  whatsNewSlideBody.textContent = slide.description;
}

function renderWhatsNewDots() {
  whatsNewDots.innerHTML = '';
  whatsNewSlides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `whats-new-dot${index === whatsNewSlideIndex ? ' whats-new-dot--active' : ''}`;
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', slide.title);
    dot.setAttribute('aria-selected', index === whatsNewSlideIndex ? 'true' : 'false');
    dot.addEventListener('click', () => goToWhatsNewSlide(index));
    whatsNewDots.appendChild(dot);
  });
}

function updateWhatsNewBrowseButton() {
  if (!whatsNewBrowseBtn) return;
  const releases = getAllReleases();
  const canBrowse = releases.length > 1;
  whatsNewBrowseBtn.classList.toggle('hidden', !canBrowse || whatsNewView !== 'slides');
  whatsNewBrowseBtn.textContent = 'View Previous Updates';
}

function updateWhatsNewViewUi() {
  const isHistory = whatsNewView === 'history';
  const isFirstSlide = whatsNewSlideIndex === 0;
  const isLastSlide = whatsNewSlideIndex >= whatsNewSlides.length - 1;

  whatsNewSlidesView?.classList.toggle('hidden', isHistory);
  whatsNewHistoryView?.classList.toggle('hidden', !isHistory);

  if (whatsNewPrevBtn) {
    whatsNewPrevBtn.disabled = !isHistory && isFirstSlide;
  }
  whatsNewNextBtn?.classList.toggle('hidden', isHistory || isLastSlide);
  whatsNewDoneBtn?.classList.toggle('hidden', isHistory ? false : !isLastSlide);
  updateWhatsNewBrowseButton();
}

function renderWhatsNewHistoryList() {
  if (!whatsNewHistoryList) return;
  whatsNewHistoryList.innerHTML = getAllReleases().map((release) => {
    const formattedDate = formatReleaseDate(release.releasedAt);
    return `
      <button
        type="button"
        class="whats-new-history-item"
        role="listitem"
        data-whats-new-version="${escapeHtml(release.version)}"
      >
        <span class="whats-new-history-item-version">Version ${escapeHtml(typeof getReleaseDisplayVersion === 'function' ? getReleaseDisplayVersion(release.version) : release.version)}</span>
        <span class="whats-new-history-item-date">${escapeHtml(formattedDate)}</span>
      </button>
    `;
  }).join('');
}

function loadWhatsNewRelease(version) {
  const slides = getReleaseNotes(version);
  if (!slides?.length) return false;

  whatsNewDisplayVersion = version;
  whatsNewSlides = slides;
  whatsNewSlideIndex = 0;
  whatsNewView = 'slides';
  renderWhatsNewVersionMeta(version);
  renderWhatsNewSlide();
  renderWhatsNewDots();
  updateWhatsNewViewUi();
  return true;
}

function showWhatsNewHistory() {
  whatsNewView = 'history';
  renderWhatsNewHistoryList();
  updateWhatsNewViewUi();
  whatsNewPrevBtn?.focus();
}

function backToWhatsNewCurrentRelease() {
  if (!whatsNewAppVersion) return;
  loadWhatsNewRelease(whatsNewAppVersion);
  requestAnimationFrame(() => {
    if (whatsNewSlides.length > 1) whatsNewNextBtn?.focus();
    else whatsNewDoneBtn?.focus();
  });
}

function goToWhatsNewSlide(index) {
  if (index < 0 || index >= whatsNewSlides.length) return;
  whatsNewSlideIndex = index;
  renderWhatsNewSlide();
  renderWhatsNewDots();
  updateWhatsNewViewUi();
}

function goWhatsNewNext() {
  if (whatsNewSlideIndex < whatsNewSlides.length - 1) {
    goToWhatsNewSlide(whatsNewSlideIndex + 1);
  }
}

function goWhatsNewPrev() {
  if (whatsNewView === 'history') {
    backToWhatsNewCurrentRelease();
    return;
  }
  if (whatsNewSlideIndex > 0) {
    goToWhatsNewSlide(whatsNewSlideIndex - 1);
  }
}

function markWhatsNewSeen() {
  if (!whatsNewAppVersion) return;
  state.lastSeenWhatsNewVersion = whatsNewAppVersion;
  persist({ skipUndoCheckpoint: true });
}

function resetWhatsNewModalState() {
  whatsNewSlides = [];
  whatsNewSlideIndex = 0;
  whatsNewAppVersion = '';
  whatsNewDisplayVersion = '';
  whatsNewView = 'slides';
}

function dismissWhatsNewModalWithoutSaving() {
  whatsNewModal.classList.add('hidden');
  resetWhatsNewModalState();
}

function closeWhatsNewModal() {
  markWhatsNewSeen();
  whatsNewModal.classList.add('hidden');
  resetWhatsNewModalState();
}

async function openWhatsNewModal() {
  const version = await window.slashIt.getAppVersion();
  const slides = getReleaseNotes(version);
  if (!slides?.length) {
    showAppAlert('No release highlights are available for this version.', { title: "What's new" });
    return;
  }

  whatsNewAppVersion = version;
  loadWhatsNewRelease(version);
  whatsNewModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    if (whatsNewSlides.length > 1) whatsNewNextBtn?.focus();
    else whatsNewDoneBtn?.focus();
  });
}

function handleWhatsNewHistoryItemClick(event) {
  const item = event.target.closest('.whats-new-history-item');
  if (!item) return;
  const version = item.getAttribute('data-whats-new-version');
  if (!version || !loadWhatsNewRelease(version)) return;
  requestAnimationFrame(() => {
    if (whatsNewSlides.length > 1) whatsNewNextBtn?.focus();
    else whatsNewDoneBtn?.focus();
  });
}

function handleWhatsNewEscape() {
  if (whatsNewView === 'history') {
    backToWhatsNewCurrentRelease();
    return true;
  }
  closeWhatsNewModal();
  return true;
}

async function shouldDeferWhatsNewAutoShow() {
  const [updateReady, updateDownloading] = await Promise.all([
    window.slashIt.isUpdateReadyToInstall(),
    window.slashIt.isUpdateDownloading(),
  ]);
  return updateReady || updateDownloading;
}

async function maybeAutoShowWhatsNew() {
  if (isOnboardingOpen()) return;
  await window.slashIt.waitForInitialUpdateCheck();
  if (isOnboardingOpen()) return;
  if (await shouldDeferWhatsNewAutoShow()) return;

  const version = await window.slashIt.getAppVersion();
  const slides = getReleaseNotes(version);
  if (!slides?.length) return;
  if (state.lastSeenWhatsNewVersion === version) return;

  openWhatsNewModal();
}

function openDeleteHistoryModal(entryId) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry) return;

  pendingDeleteHistoryEntryId = entryId;
  const label = getHistoryEntryDisplayName(entry) || 'this session';
  deleteHistoryMessage.textContent = `Delete ${label} from session history? You can undo this with ${shortcutLabel('undo')}.`;
  deleteHistoryModal.classList.remove('hidden');
}

function closeDeleteHistoryModal() {
  pendingDeleteHistoryEntryId = null;
  deleteHistoryModal.classList.add('hidden');
}

function confirmDeleteHistoryEntry() {
  if (!pendingDeleteHistoryEntryId) return;
  performDeleteHistoryEntry(pendingDeleteHistoryEntryId);
  closeDeleteHistoryModal();
}

function performDeleteHistoryEntry(entryId) {
  const entry = state.sessionHistory.find((item) => item.id === entryId);
  if (!entry) return;

  state.sessionHistory = state.sessionHistory.filter((item) => item.id !== entryId);
  expandedHistoryEntryIds.delete(entryId);
  persist();
  refreshHistoryModalPanels();
}

function deleteHistoryEntry(entryId) {
  openDeleteHistoryModal(entryId);
}

function handleHistoryListClick(event) {
  if (event.target.closest('.history-task-duration-input') || event.target.closest('.history-entry-date-input')) return;

  const billableToggle = event.target.closest('.history-task-billable-toggle');
  if (billableToggle) {
    event.stopPropagation();
    const entryId = billableToggle.dataset.entryId;
    const taskIndex = Number(billableToggle.dataset.taskIndex);
    if (!entryId || !Number.isInteger(taskIndex)) return;
    const entry = state.sessionHistory.find((item) => item.id === entryId);
    const task = entry?.tasks[taskIndex];
    const enabled = !(task?.hourlyRateEnabled && task?.hourlyRate);
    toggleHistoryTaskBillable(entryId, taskIndex, enabled);
    return;
  }

  const restoreBtn = event.target.closest('.history-restore-btn');
  if (restoreBtn) {
    event.stopPropagation();
    restoreHistoryEntryToList(restoreBtn.dataset.restoreId);
    return;
  }

  const exportBtn = event.target.closest('.history-export-csv-btn');
  if (exportBtn) {
    event.stopPropagation();
    const entry = state.sessionHistory.find((item) => item.id === exportBtn.dataset.exportId);
    if (entry) exportHistoryEntriesCsv([entry]);
    return;
  }

  const deleteBtn = event.target.closest('.history-delete-btn');
  if (deleteBtn) {
    event.stopPropagation();
    deleteHistoryEntry(deleteBtn.dataset.deleteId);
    return;
  }

  const header = event.target.closest('.history-entry-header');
  if (!header) return;

  const entryEl = header.closest('.history-entry');
  const entryId = entryEl?.dataset.entryId;
  if (!entryId) return;

  if (expandedHistoryEntryIds.has(entryId)) {
    expandedHistoryEntryIds.delete(entryId);
  } else {
    expandedHistoryEntryIds.clear();
    expandedHistoryEntryIds.add(entryId);
  }
  renderHistoryModal();
}

function handleHistoryDurationInput(event) {
  const input = event.target.closest('.history-task-duration-input');
  if (!input) return;

  if (event.type === 'keydown') {
    if (event.key === 'Enter') {
      event.preventDefault();
      input.blur();
    }
    return;
  }

  if (event.type !== 'blur') return;

  const item = input.closest('.history-task-item');
  const entryId = item?.dataset.entryId;
  const taskIndex = Number(item?.dataset.taskIndex);
  if (!entryId || !Number.isInteger(taskIndex)) return;

  const durationMs = parseManualLimit(input.value);
  updateHistoryTaskDuration(entryId, taskIndex, durationMs);
}

function handleHistoryEntryDateInput(event) {
  const input = event.target.closest('.history-entry-date-input');
  if (!input || event.type !== 'change') return;

  const entryEl = input.closest('.history-entry');
  const entryId = entryEl?.dataset.entryId;
  if (!entryId) return;

  updateHistoryEntryDate(entryId, input.value);
}

function templateTaskCountLabel(template) {
  const tasks = template?.tasks?.length || 0;
  const subtasks = (template?.tasks || []).reduce(
    (sum, task) => sum + (Array.isArray(task.subtasks) ? task.subtasks.length : 0),
    0,
  );
  const taskLabel = tasks === 1 ? '1 task' : `${tasks} tasks`;
  if (!subtasks) return taskLabel;
  const subtaskLabel = subtasks === 1 ? '1 subtask' : `${subtasks} subtasks`;
  return `${taskLabel} · ${subtaskLabel}`;
}

function copyTemplateSubtasks(subtasks) {
  return normalizeSubtasks(subtasks).map((item) => ({
    id: crypto.randomUUID(),
    text: item.text,
    done: false,
  }));
}

function templateEditorSubtaskHtml(subtask = {}) {
  return `
    <div class="template-editor-subtask">
      <span class="template-editor-subtask-mark" title="Subtask">${taskSubtaskIconSvg()}</span>
      <input class="template-editor-input template-editor-subtask-text" type="text" value="${escapeHtml(subtask.text || '')}" data-subtask-id="${escapeHtml(subtask.id || '')}" placeholder="Subtask" autocomplete="off" aria-label="Subtask" />
      <button type="button" class="template-row-btn template-row-btn--danger" data-remove-subtask aria-label="Remove subtask">×</button>
    </div>
  `;
}

function templateEditorTaskBlockHtml(task, index) {
  const subtasks = normalizeSubtasks(task?.subtasks);
  return `
    <div class="template-editor-task" data-task-row="${index}">
      <div class="template-editor-row">
        ${getTemplateEditorDragHandleHtml()}
        <input class="template-editor-input template-editor-task-text" type="text" value="${escapeHtml(task?.text || '')}" placeholder="Task" autocomplete="off" />
        <input class="template-editor-input template-editor-limit template-editor-task-limit" type="text" value="${escapeHtml(formatLimitField(task?.limitMs))}" placeholder="20m" autocomplete="off" />
        <button type="button" class="template-row-btn template-row-btn--danger" data-remove-task-row="${index}" aria-label="Remove task">×</button>
      </div>
      <div class="template-editor-subtasks">
        ${subtasks.map((item) => templateEditorSubtaskHtml(item)).join('')}
        <button type="button" class="template-editor-subtask-add" data-add-subtask>+ Add subtask</button>
      </div>
    </div>
  `;
}

function getTemplateEditorDragHandleHtml() {
  return `
    <div class="template-editor-drag-handle" draggable="true" aria-label="Drag to reorder" title="Drag to reorder">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="6" r="2"/>
        <circle cx="15" cy="6" r="2"/>
        <circle cx="9" cy="12" r="2"/>
        <circle cx="15" cy="12" r="2"/>
        <circle cx="9" cy="18" r="2"/>
        <circle cx="15" cy="18" r="2"/>
      </svg>
    </div>
  `;
}

function renderTemplateEditor() {
  if (!templateEditorState) return '';

  if (templateEditorState.mode === 'list-new' || templateEditorState.mode === 'list-edit') {
    const isEdit = templateEditorState.mode === 'list-edit';
    const template = isEdit
      ? state.listTemplates.find((item) => item.id === templateEditorState.id)
      : { name: '', tasks: [{ text: '', limitMs: null }] };
    if (isEdit && !template) return '';
    const tasks = isEdit ? template.tasks : templateEditorState.draftTasks || [{ text: '', limitMs: null }];

    return `
      <div class="template-editor" data-editor="list">
        <label class="template-editor-label" for="template-editor-list-name">Template name</label>
        <input id="template-editor-list-name" class="template-editor-input" type="text" value="${escapeHtml(template.name)}" autocomplete="off" />
        <span class="template-editor-label">Tasks</span>
        <div class="template-editor-task-list" id="template-editor-list-tasks">
          ${tasks.map((task, index) => templateEditorTaskBlockHtml(task, index)).join('')}
        </div>
        <button type="button" class="templates-add-btn" data-add-task-row>+ Add task</button>
        <div class="template-editor-actions">
          <button type="button" class="template-row-btn" data-template-editor-cancel>Cancel</button>
          <button type="button" class="template-row-btn" data-template-editor-save-list>${isEdit ? 'Save' : 'Create'}</button>
        </div>
      </div>
    `;
  }

  return '';
}

function appendListTemplateEditorRow(listEl, { focus = true } = {}) {
  if (!listEl) return null;
  const index = listEl.querySelectorAll(':scope > [data-task-row]').length;
  const row = document.createElement('div');
  row.innerHTML = templateEditorTaskBlockHtml({ text: '', limitMs: null }, index);
  const taskEl = row.firstElementChild;
  listEl.appendChild(taskEl);
  const textInput = taskEl.querySelector('.template-editor-task-text');
  if (focus && textInput) textInput.focus();
  return taskEl;
}

function appendTemplateEditorSubtask(taskEl, { focus = true, after = null } = {}) {
  const list = taskEl?.querySelector('.template-editor-subtasks');
  if (!list) return null;
  const holder = document.createElement('div');
  holder.innerHTML = templateEditorSubtaskHtml({ id: crypto.randomUUID(), text: '' });
  const subtaskEl = holder.firstElementChild;
  const addBtn = list.querySelector('[data-add-subtask]');
  if (after && after.parentElement === list) list.insertBefore(subtaskEl, after.nextElementSibling);
  else if (addBtn) list.insertBefore(subtaskEl, addBtn);
  else list.appendChild(subtaskEl);
  if (focus) subtaskEl.querySelector('.template-editor-subtask-text')?.focus();
  return subtaskEl;
}

let templateSubtaskEnterAdvance = false;

function handleListTemplateEditorKeydown(e) {
  if (e.key !== 'Enter' && e.code !== 'NumpadEnter') return;

  const target = e.target;
  if (target.matches('.template-editor-subtask-text')) {
    if (!target.value.trim()) return;
    e.preventDefault();
    e.stopPropagation();
    templateSubtaskEnterAdvance = true;
    appendTemplateEditorSubtask(target.closest('[data-task-row]'), {
      focus: true,
      after: target.closest('.template-editor-subtask'),
    });
    templateSubtaskEnterAdvance = false;
    return;
  }
  if (!target.matches('.template-editor-task-text, .template-editor-task-limit')) return;

  const row = target.closest('[data-task-row]');
  if (!row) return;

  const text = row.querySelector('.template-editor-task-text')?.value?.trim();
  if (!text) return;

  e.preventDefault();
  e.stopPropagation();

  const listEl = row.closest('#template-editor-list-tasks');
  appendListTemplateEditorRow(listEl, { focus: true });
}

function bindListTemplateEditorKeyboard() {
  const listEl = templatesModalBody?.querySelector('#template-editor-list-tasks');
  if (!listEl) return;
  listEl.addEventListener('keydown', handleListTemplateEditorKeydown, true);
  listEl.addEventListener('focusout', (event) => {
    const input = event.target.closest?.('.template-editor-subtask-text');
    if (!input || templateSubtaskEnterAdvance || input.value.trim()) return;
    const row = input.closest('.template-editor-subtask');
    setTimeout(() => {
      if (!row?.isConnected || row.contains(document.activeElement)) return;
      if (!input.value.trim()) row.remove();
    }, 0);
  });
}

let templateEditorDragState = null;

function reindexTemplateEditorRows(listEl) {
  const rows = [...listEl.querySelectorAll('[data-task-row]')];
  rows.forEach((row, index) => {
    row.dataset.taskRow = String(index);
    const removeBtn = row.querySelector('[data-remove-task-row]');
    if (removeBtn) removeBtn.dataset.removeTaskRow = String(index);
  });
}

function clearTemplateEditorDropIndicator(listEl) {
  listEl?.querySelector('.template-editor-drop-indicator')?.remove();
}

function getTemplateEditorInsertIndex(listEl, clientY) {
  const rows = [...listEl.querySelectorAll(':scope > .template-editor-task')];
  if (rows.length === 0) return 0;

  for (let i = 0; i < rows.length; i += 1) {
    const rect = rows[i].getBoundingClientRect();
    if (clientY < rect.top + rect.height / 2) return i;
  }
  return rows.length;
}

function showTemplateEditorDropIndicator(listEl, clientY) {
  const insertAt = getTemplateEditorInsertIndex(listEl, clientY);
  const rows = [...listEl.querySelectorAll(':scope > .template-editor-task')];
  let top;

  if (rows.length === 0) {
    top = 0;
  } else if (insertAt >= rows.length) {
    const last = rows[rows.length - 1];
    top = last.offsetTop + last.offsetHeight + 3;
  } else {
    top = rows[insertAt].offsetTop - 3;
  }

  let indicator = listEl.querySelector('.template-editor-drop-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'template-editor-drop-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    listEl.appendChild(indicator);
  }

  indicator.dataset.insertAt = String(insertAt);
  indicator.style.top = `${top}px`;
}

function bindListTemplateEditorReorder() {
  const listEl = templatesModalBody?.querySelector('#template-editor-list-tasks');
  if (!listEl) return;

  listEl.addEventListener('dragstart', (e) => {
    const handle = e.target.closest('.template-editor-drag-handle');
    if (!handle) return;

    const row = handle.closest('[data-task-row]');
    if (!row) return;

    templateEditorDragState = { row, listEl };
    row.classList.add('template-editor-task--dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', row.dataset.taskRow || '0');
  });

  listEl.addEventListener('dragover', (e) => {
    if (!templateEditorDragState || templateEditorDragState.listEl !== listEl) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    showTemplateEditorDropIndicator(listEl, e.clientY);
  });

  listEl.addEventListener('dragleave', (e) => {
    if (!listEl.contains(e.relatedTarget)) {
      clearTemplateEditorDropIndicator(listEl);
    }
  });

  listEl.addEventListener('drop', (e) => {
    if (!templateEditorDragState || templateEditorDragState.listEl !== listEl) return;
    e.preventDefault();

    const { row: fromRow } = templateEditorDragState;
    const rows = [...listEl.querySelectorAll(':scope > .template-editor-task')];
    const fromIndex = rows.indexOf(fromRow);
    let insertAt = getTemplateEditorInsertIndex(listEl, e.clientY);

    if (fromIndex !== -1 && fromIndex < insertAt) insertAt -= 1;
    if (fromIndex === insertAt) {
      clearTemplateEditorDropIndicator(listEl);
      return;
    }

    const targetRow = rows[insertAt];
    if (targetRow) {
      listEl.insertBefore(fromRow, targetRow);
    } else {
      listEl.appendChild(fromRow);
    }

    reindexTemplateEditorRows(listEl);
    clearTemplateEditorDropIndicator(listEl);
  });

  listEl.addEventListener('dragend', () => {
    templateEditorDragState?.row?.classList.remove('template-editor-task--dragging');
    templateEditorDragState = null;
    clearTemplateEditorDropIndicator(listEl);
  });
}

function renderTemplatesModal() {
  if (!templatesModalBody) return;

  const editorHtml = renderTemplateEditor();

  const listRows = state.listTemplates.map((template) => `
    <div class="template-row" data-list-template-id="${escapeHtml(template.id)}">
      <div class="template-row-main">
        <div class="template-row-name">${escapeHtml(template.name)}</div>
        <div class="template-row-preview">${escapeHtml(templateTaskCountLabel(template))}</div>
      </div>
      <div class="template-row-actions">
        <button type="button" class="template-row-btn" data-edit-list-template="${escapeHtml(template.id)}">Edit</button>
        <button type="button" class="template-row-btn template-row-btn--danger" data-delete-list-template="${escapeHtml(template.id)}">Delete</button>
      </div>
    </div>
  `).join('');

  templatesModalBody.innerHTML = `
    ${editorHtml}
    <section class="templates-section">
      <h4 class="templates-section-title">List templates</h4>
      <div class="templates-list">
        ${listRows || '<p class="templates-empty">No list templates yet.</p>'}
      </div>
      ${templateEditorState ? '' : '<button type="button" class="templates-add-btn" data-new-list-template>+ New list template</button>'}
    </section>
  `;

  if (templateEditorState?.mode === 'list-new' || templateEditorState?.mode === 'list-edit') {
    bindListTemplateEditorKeyboard();
    bindListTemplateEditorReorder();
  }
}

function openTemplatesModal() {
  hideSettingsMenu();
  templateEditorState = null;
  renderTemplatesModal();
  templatesModal.classList.remove('hidden');
}

function closeTemplatesModal() {
  templatesModal.classList.add('hidden');
  templateEditorState = null;
}

// Hidden until option-click on the Labs title, unless this is flipped on.
// Keep in sync with SCHEDULE_API_PUBLIC in main.js.
const SCHEDULE_API_PUBLIC = false;

const LABS_FEATURES = [
  {
    id: 'scheduler',
    title: 'Scheduler',
    description: 'Plan a day or the whole week from the pill on a session or in the queue. Set an optional start and end, click or drag to add a task, and move work between days. Start a sprint from any day.',
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Open Analytics from the settings menu to review completed tasks from Session history — time ranges, actual vs estimated, daily charts, and breakdowns by session. Braindump average task age tracks newly added tasks going forward.',
  },
  {
    id: 'trayAddTask',
    title: 'Add task from tray',
    description: 'Quickly add pending tasks from the floating timebar tray without stopping your session or switching away from the current task. Press Enter to keep adding more.',
  },
  {
    id: 'quickStart',
    title: 'Quick Start',
    description: 'Skip the Sessions list and jump straight into a focus run. Add tasks, optional time limits, a name, and billable settings, then Start Session. Quick Start runs stay out of your Sessions list but still appear in Session history.',
  },
  {
    id: 'pinnedFilters',
    title: 'Pinned filters',
    description: 'Pin custom session filters for one-click access in the Sessions list. Open the filter menu (funnel icon next to Sessions), then click the pin icon on any custom filter. Pinned filters appear above your pinned sessions when you are on All sessions — click one to show only the sessions in that filter. Unpin from the same filter menu anytime.',
  },
  {
    id: 'designSprints',
    title: 'Sprint',
    description: 'Start a Sprint from the queue, or from Quick Start, when every task has a time limit. Focus mode shows a thin timeline on an edge of the screen, with a proportional slice for each task. Click the current segment for pause, complete, skip, and edit.',
  },
  {
    id: 'pomodoro',
    title: 'Pomodoro',
    description: 'Take an automatic break during focus after a set amount of work time. The break keeps its own clock, so it starts even when the current task still has time left. Open Pomodoro in the settings menu to name the break and set how long it lasts. Skip ends it early.',
  },
  {
    id: 'scheduleApi',
    title: 'Schedule API',
    description: 'Send a read-only copy of your schedule to your schedule Worker. Nothing is read back.',
  },
];
const LABS_FEATURES_STORAGE_KEY = 'supaslash-labs-features';

function normalizeLabsFeatures(saved) {
  const source = saved && typeof saved === 'object' ? saved : {};
  return {
    trayAddTask: !!source.trayAddTask,
    quickStart: !!source.quickStart,
    pinnedFilters: !!source.pinnedFilters,
    analytics: !!source.analytics,
    designSprints: !!source.designSprints,
    pomodoro: !!source.pomodoro,
    scheduler: !!source.scheduler || !!source.weekScheduler,
    scheduleApi: !!source.scheduleApi,
  };
}

function readLabsFeaturesFromStorage() {
  try {
    const raw = localStorage.getItem(LABS_FEATURES_STORAGE_KEY);
    if (!raw) return null;
    return normalizeLabsFeatures(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeLabsFeaturesToStorage(features) {
  try {
    localStorage.setItem(LABS_FEATURES_STORAGE_KEY, JSON.stringify(normalizeLabsFeatures(features)));
  } catch {
    // Ignore quota / private-mode failures; file persist remains the backup.
  }
}

function resolveLabsFeatures(savedFromFile) {
  const fromFile = normalizeLabsFeatures(savedFromFile);
  const fromLocal = readLabsFeaturesFromStorage();
  // localStorage wins when present so toggles survive full-file rewrites that omit labsFeatures.
  return normalizeLabsFeatures({
    ...fromFile,
    ...(fromLocal || {}),
  });
}

function isLabsFeatureEnabled(featureId) {
  return !!state.labsFeatures?.[featureId];
}

function setLabsFeatureEnabled(featureId, enabled) {
  if (!LABS_FEATURES.some((feature) => feature.id === featureId)) return;

  state.labsFeatures = {
    ...normalizeLabsFeatures(state.labsFeatures),
    [featureId]: !!enabled,
  };
  writeLabsFeaturesToStorage(state.labsFeatures);

  if (featureId === 'trayAddTask' && !enabled) {
    state.drawerAddFormOpen = false;
    closeFullscreenDrawerAddForm();
  }

  if (featureId === 'quickStart') {
    updateQuickStartButtonVisibility();
  }

  if (featureId === 'analytics') {
    updateAnalyticsMenuVisibility();
    if (!enabled) closeAnalyticsModal();
  }

  if (featureId === 'designSprints') {
    updateDesignSprintToggleVisibility();
    updateDesignSprintToggleUi();
    updateQuickStartDesignSprintUi();
    if (!enabled) {
      state.designSprintFullscreen = false;
      if (state.designSprintMode && state.mode === 'focus') {
        state.designSprintMode = false;
        applyDesignSprintPresentation();
        scheduleFocusDimensionsUpdate();
        window.slashIt.setWindowMode('focus', getFocusWindowModeOptions());
      } else {
        state.designSprintMode = false;
      }
      state.designSprintEnabled = false;
      updateDesignSprintToggleUi();
      closeDesignSprintActionsModal();
    }
  }

  if (featureId === 'pomodoro') {
    updatePomodoroMenuVisibility();
    if (!enabled && state.pomodoroOnBreak) finishPomodoroBreak({ playSound: false });
    syncDesignSprintShowTimeMenu();
    updateDesignSprintFullscreenClock();
  }

  if (featureId === 'scheduler') {
    updateQuickStartSchedulerButton();
    syncWorkspaceTabs();
    if (!enabled) {
      if (sessionFocusId === CALENDAR_SESSION_ID) sessionFocusId = null;
      closeGanttChart();
    }
    if (state.mode === 'edit') renderEditView();
    syncTimerSchedulerButton();
  }

  persist(featureId === 'scheduleApi' ? { progressOnly: false } : undefined);
  syncOpenSessionDrawer();
  if (state.fullscreenTaskPanelOpen) {
    renderSessionDrawer();
  }
  renderLabsModal();
}

let scheduleApiHasToken = false;
let scheduleApiSyncing = false;
let scheduleApiStatus = { lastSyncedAt: null, lastError: null };
let scheduleApiTokenWrite = Promise.resolve();
let scheduleApiPersist = Promise.resolve();

function isScheduleApiVisible() {
  return SCHEDULE_API_PUBLIC || !!state.scheduleApiUnlocked;
}

function formatScheduleApiStatus(status) {
  if (status?.lastError) return `Last synced — ${status.lastError}`;
  if (status?.lastSyncedAt) {
    const date = new Date(status.lastSyncedAt);
    if (!Number.isNaN(date.getTime())) {
      const time = date.toLocaleTimeString(undefined, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      return `Last synced ${time}`;
    }
  }
  return 'Last synced —';
}

function updateScheduleApiStatusLine() {
  const line = labsModalBody?.querySelector('[data-schedule-api-status]');
  if (!line) return;
  line.textContent = scheduleApiSyncing ? 'Syncing…' : formatScheduleApiStatus(scheduleApiStatus);
  line.classList.toggle('schedule-api-status--error', !scheduleApiSyncing && !!scheduleApiStatus?.lastError);
  const button = labsModalBody.querySelector('[data-schedule-api-sync]');
  if (button) {
    button.disabled = scheduleApiSyncing;
    button.textContent = scheduleApiSyncing ? 'Syncing…' : 'Sync now';
  }
  const tokenInput = labsModalBody.querySelector('[data-schedule-api-token]');
  if (tokenInput && document.activeElement !== tokenInput && !tokenInput.value) {
    tokenInput.placeholder = scheduleApiHasToken ? 'Token saved' : 'Push token';
  }
}

function applyScheduleApiStatus(status) {
  scheduleApiStatus = {
    lastSyncedAt: status?.lastSyncedAt || null,
    lastError: status?.lastError || null,
  };
  updateScheduleApiStatusLine();
}

function scheduleApiSettingsMarkup() {
  const status = formatScheduleApiStatus(scheduleApiStatus);
  const placeholder = scheduleApiHasToken ? 'Token saved' : 'Push token';
  return `
    <div class="schedule-api-settings">
      <label class="schedule-api-field">
        <span class="schedule-api-field-label">Worker URL</span>
        <input class="schedule-api-field-input" type="url" inputmode="url" spellcheck="false" autocomplete="off" placeholder="https://" data-schedule-api-url aria-label="Worker URL" />
      </label>
      <label class="schedule-api-field">
        <span class="schedule-api-field-label">Push token</span>
        <input class="schedule-api-field-input" type="password" spellcheck="false" autocomplete="off" placeholder="${escapeHtml(placeholder)}" data-schedule-api-token aria-label="Push token" />
      </label>
      <p class="schedule-api-status${scheduleApiStatus?.lastError ? ' schedule-api-status--error' : ''}" data-schedule-api-status>${escapeHtml(status)}</p>
      <button type="button" class="clear-session-modal-btn schedule-api-sync" data-schedule-api-sync${scheduleApiSyncing ? ' disabled' : ''}>${scheduleApiSyncing ? 'Syncing…' : 'Sync now'}</button>
    </div>
  `;
}

function renderLabsModal() {
  if (!labsModalBody) return;
  const features = LABS_FEATURES.filter((feature) => feature.id !== 'scheduleApi' || isScheduleApiVisible());
  labsModalBody.innerHTML = features.map((feature) => {
    const enabled = isLabsFeatureEnabled(feature.id);
    const settings = feature.id === 'scheduleApi' && enabled ? scheduleApiSettingsMarkup() : '';
    return `
      <div class="labs-feature">
        <div class="labs-feature-header">
          <h4 class="labs-feature-title">${escapeHtml(feature.title)}</h4>
          <button
            type="button"
            class="labs-feature-toggle"
            role="switch"
            aria-checked="${enabled ? 'true' : 'false'}"
            data-labs-feature="${escapeHtml(feature.id)}"
          >${enabled ? 'On' : 'Off'}</button>
        </div>
        <p class="labs-feature-desc">${escapeHtml(feature.description)}</p>
        ${settings}
      </div>
    `;
  }).join('');
  const urlInput = labsModalBody.querySelector('[data-schedule-api-url]');
  if (urlInput) urlInput.value = state.scheduleApiUrl || '';
}

function commitScheduleApiUrl(value) {
  const next = typeof value === 'string' ? value.trim() : '';
  if (next === (state.scheduleApiUrl || '')) return scheduleApiPersist;
  state.scheduleApiUrl = next;
  scheduleApiPersist = persist({ progressOnly: false });
  return scheduleApiPersist;
}

function commitScheduleApiToken(input) {
  if (!input) return scheduleApiTokenWrite;
  const value = input.value.trim();
  if (!value) return scheduleApiTokenWrite;
  input.value = '';
  scheduleApiTokenWrite = window.slashIt.scheduleApi.setToken(value).then((result) => {
    if (result?.ok) {
      scheduleApiHasToken = true;
      input.placeholder = 'Token saved';
      if (scheduleApiStatus?.lastError && /push token|Keychain/i.test(scheduleApiStatus.lastError)) {
        applyScheduleApiStatus({ ...scheduleApiStatus, lastError: null });
      }
      return;
    }
    input.value = value;
    applyScheduleApiStatus({
      ...scheduleApiStatus,
      lastError: result?.error || 'Could not save the push token.',
    });
  }).catch(() => {
    input.value = value;
    applyScheduleApiStatus({
      ...scheduleApiStatus,
      lastError: 'Could not save the push token.',
    });
  });
  return scheduleApiTokenWrite;
}

async function syncScheduleApiNow() {
  const urlInput = labsModalBody?.querySelector('[data-schedule-api-url]');
  const tokenInput = labsModalBody?.querySelector('[data-schedule-api-token]');
  if (urlInput) commitScheduleApiUrl(urlInput.value);
  if (tokenInput) commitScheduleApiToken(tokenInput);
  scheduleApiSyncing = true;
  updateScheduleApiStatusLine();
  try {
    await scheduleApiTokenWrite;
    await scheduleApiPersist;
    const status = await window.slashIt.scheduleApi.syncNow();
    scheduleApiSyncing = false;
    applyScheduleApiStatus(status);
  } catch {
    scheduleApiSyncing = false;
    applyScheduleApiStatus({
      ...scheduleApiStatus,
      lastError: 'Sync failed.',
    });
  }
}

async function openLabsModal() {
  hideSettingsMenu();
  try {
    const api = window.slashIt.scheduleApi;
    if (api) {
      const [status, tokenState] = await Promise.all([
        api.getStatus(),
        api.hasToken(),
      ]);
      if (status) applyScheduleApiStatus(status);
      scheduleApiHasToken = !!tokenState?.hasToken;
    }
  } catch {
    // The status line updates when the main process replies.
  }
  renderLabsModal();
  labsModal.classList.remove('hidden');
}

function closeLabsModal() {
  labsModal?.classList.add('hidden');
}

function handleLabsModalClick(event) {
  const title = event.target.closest('#labs-modal-title');
  if (title && event.altKey) {
    event.preventDefault();
    state.scheduleApiUnlocked = !state.scheduleApiUnlocked;
    scheduleApiPersist = persist({ progressOnly: false });
    renderLabsModal();
    showAppToast(state.scheduleApiUnlocked ? 'Schedule API unlocked' : 'Schedule API hidden');
    return;
  }
  if (event.target.closest('[data-schedule-api-sync]')) {
    event.preventDefault();
    void syncScheduleApiNow();
    return;
  }
  const toggle = event.target.closest('[data-labs-feature]');
  if (!toggle) return;
  const featureId = toggle.getAttribute('data-labs-feature');
  if (!featureId) return;
  if (featureId === 'scheduleApi' && !isScheduleApiVisible()) return;
  setLabsFeatureEnabled(featureId, !isLabsFeatureEnabled(featureId));
}

window.slashIt?.scheduleApi?.onStatusChanged((status) => {
  scheduleApiSyncing = false;
  applyScheduleApiStatus(status);
});

window.slashIt?.calendar?.onUpdated((payload) => {
  applyCalendarSync(payload);
});

function collectListEditorTasks() {
  const rows = templatesModalBody?.querySelectorAll('#template-editor-list-tasks > [data-task-row]') || [];
  return [...rows].map((row) => {
    const text = row.querySelector('.template-editor-task-text')?.value || '';
    const limitValue = row.querySelector('.template-editor-task-limit')?.value || '';
    const parsed = parseTaskInput(text, limitValue);
    const subtasks = [...row.querySelectorAll('.template-editor-subtask-text')].map((input) => {
      const subtaskText = input.value.trim();
      if (!subtaskText) return null;
      return {
        id: input.dataset.subtaskId || crypto.randomUUID(),
        text: subtaskText,
        done: false,
      };
    }).filter(Boolean);
    const task = { text: parsed.text, limitMs: parsed.limitMs };
    if (subtasks.length) task.subtasks = subtasks;
    return task;
  }).filter((task) => task.text);
}

function handleTemplatesModalClick(event) {
  const target = event.target.closest('[data-new-list-template], [data-edit-list-template], [data-delete-list-template], [data-template-editor-cancel], [data-template-editor-save-list], [data-add-task-row], [data-remove-task-row], [data-add-subtask], [data-remove-subtask]');
  if (!target) return;

  if (target.matches('[data-new-list-template]')) {
    templateEditorState = { mode: 'list-new', draftTasks: [{ text: '', limitMs: null }] };
    renderTemplatesModal();
    templatesModalBody.querySelector('#template-editor-list-name')?.focus();
    return;
  }

  if (target.matches('[data-edit-list-template]')) {
    templateEditorState = { mode: 'list-edit', id: target.dataset.editListTemplate };
    renderTemplatesModal();
    templatesModalBody.querySelector('#template-editor-list-name')?.focus();
    return;
  }

  if (target.matches('[data-delete-list-template]')) {
    const template = state.listTemplates.find((item) => item.id === target.dataset.deleteListTemplate);
    if (template && window.confirm(`Delete list template "${template.name}"?`)) {
      deleteListTemplate(template.id);
      renderTemplatesModal();
    }
    return;
  }

  if (target.matches('[data-template-editor-cancel]')) {
    templateEditorState = null;
    renderTemplatesModal();
    return;
  }

  if (target.matches('[data-add-task-row]')) {
    const listEl = templatesModalBody.querySelector('#template-editor-list-tasks');
    appendListTemplateEditorRow(listEl, { focus: true });
    return;
  }

  if (target.matches('[data-remove-task-row]')) {
    const row = target.closest('[data-task-row]');
    row?.remove();
    return;
  }

  if (target.matches('[data-add-subtask]')) {
    appendTemplateEditorSubtask(target.closest('[data-task-row]'), { focus: true });
    return;
  }

  if (target.matches('[data-remove-subtask]')) {
    target.closest('.template-editor-subtask')?.remove();
    return;
  }

  if (target.matches('[data-template-editor-save-list]')) {
    const name = normalizeTemplateName(templatesModalBody.querySelector('#template-editor-list-name')?.value);
    const tasks = collectListEditorTasks();
    const excludeId = templateEditorState?.mode === 'list-edit' ? templateEditorState.id : null;

    if (!name) {
      showAppAlert('Enter a template name.', { title: 'Save template' });
      return;
    }
    if (tasks.length === 0) {
      showAppAlert('Add at least one task.', { title: 'Save template' });
      return;
    }
    if (isListTemplateNameTaken(name, excludeId)) {
      showAppAlert('A list template with that name already exists.', { title: 'Save template' });
      return;
    }

    if (templateEditorState?.mode === 'list-edit') {
      updateListTemplate(templateEditorState.id, name, tasks);
    } else {
      createListTemplate(name, tasks);
    }
    templateEditorState = null;
    renderTemplatesModal();
  }
}

function handleTemplateAutocompleteClick(event) {
  const item = event.target.closest('.template-autocomplete-item');
  if (!item || !templateAutocompleteState) return;
  const index = Number(item.dataset.matchIndex);
  const match = templateAutocompleteState.matches[index];
  if (!match) return;
  const { sessionId, inputEl } = templateAutocompleteState;
  applyTemplateMatch(match, sessionId, { toQueue: false });
  inputEl.value = '';
  hideTemplateAutocomplete();
  requestAnimationFrame(() => inputEl.focus());
}

function migrateLegacyTaskTemplates(savedTaskTemplates) {
  if (!Array.isArray(savedTaskTemplates)) return;
  savedTaskTemplates.forEach((raw) => {
    const name = normalizeTemplateName(raw?.name);
    if (!name || isListTemplateNameTaken(name)) return;
    const text = (raw?.text || '').trim();
    if (!text) return;
    state.listTemplates.unshift(normalizeListTemplate({
      id: raw?.id || crypto.randomUUID(),
      name,
      tasks: [{ text, limitMs: raw?.limitMs ?? null }],
      createdAt: raw?.createdAt,
      updatedAt: raw?.updatedAt,
    }));
  });
}

function applySavedData(saved, { mergeLabsFromLocal = true } = {}) {
  state.sessionTasks = (saved.sessionTasks || saved.tasks || []).map(normalizeSessionTask);
  state.sessionTasks = state.sessionTasks.filter((task) => !(task.freeTime && !task.completed));
  loadPlannedSessionsFromSaved(saved);
  loadArchivedPlannedSessionsFromSaved(saved);
  state.activeSessionName = saved.activeSessionName || null;
  state.totalSessionMs = saved.totalSessionMs || 0;
  if (saved.timerView === 'earnings') {
    state.timerView = 'earnings';
  } else if (saved.timerView === 'session') {
    state.timerView = 'session';
  } else {
    state.timerView = 'task';
  }
  if (state.timerView === 'earnings' && !canShowEarningsView()) {
    state.timerView = 'task';
  }
  state.limitExpired = saved.limitExpiredKind === 'task' ? !!saved.limitExpired : false;
  state.limitExpiredKind = saved.limitExpiredKind === 'task' && saved.limitExpired ? 'task' : null;
  state.taskOvertimeMode = !!saved.taskOvertimeMode;
  state.currentIndex = saved.currentIndex || 0;
  state.focusTaskIndex = Number.isInteger(saved.focusTaskIndex) ? saved.focusTaskIndex : 0;
  state.elapsedMs = saved.elapsedMs || 0;
  state.isRunning = false;
  state.timerBarSize = normalizeTimerBarSize(saved.timerBarSize);
  state.timerBarSizeBeforeHide = normalizeTimerBarSize(saved.timerBarSizeBeforeHide);
  state.timerBarSizeBeforeFullscreen = normalizeTimerBarSize(saved.timerBarSizeBeforeFullscreen);
  state.focusPosition = saved.focusPosition && Number.isFinite(saved.focusPosition.x) && Number.isFinite(saved.focusPosition.y)
    ? { x: saved.focusPosition.x, y: saved.focusPosition.y }
    : null;
  state.focusPositionCustomized = !!saved.focusPositionCustomized;
  state.designSprintMode = !!saved.designSprintMode;
  state.designSprintEnabled = saved.designSprintEnabled != null
    ? !!saved.designSprintEnabled
    : !!saved.designSprintMode;
  state.designSprintFullscreen = saved.mode === 'focus'
    && !!saved.designSprintMode
    && !!saved.designSprintFullscreen;
  state.designSprintShowTime = !!saved.designSprintShowTime;
  state.designSprintShowBigTimer = !!saved.designSprintShowBigTimer;
  state.designSprintShowLeft = !!saved.designSprintShowLeft;
  state.designSprintShowClock = !!saved.designSprintShowClock;
  state.designSprintShowPomodoro = !!saved.designSprintShowPomodoro;
  state.designSprintShowProgress = !!saved.designSprintShowProgress;
  state.designSprintShowColors = !!saved.designSprintShowColors;
  state.designSprintEdge = normalizeDesignSprintEdge(saved.designSprintEdge);
  state.designSprintLabelsInline = !!saved.designSprintLabelsInline;
  state.designSprintShortcutHintDismissed = !!saved.designSprintShortcutHintDismissed;
  state.sessionHistory = Array.isArray(saved.sessionHistory)
    ? saved.sessionHistory.map(normalizeSessionHistoryEntry)
    : [];
  state.activeSessionRunId = saved.activeSessionRunId || null;
  state.activeSessionStartedAt = saved.activeSessionStartedAt || null;
  state.listTemplates = Array.isArray(saved.listTemplates)
    ? saved.listTemplates.map(normalizeListTemplate)
    : [];
  migrateLegacyTaskTemplates(saved.taskTemplates);
  window.slashItSounds.setEnabled(saved.soundEffectsEnabled !== false);
  state.invoiceSettings = normalizeInvoiceSettings(saved.invoiceSettings);
  lastPersistedLogo = state.invoiceSettings.logoDataUrl || '';
  state.lastSeenWhatsNewVersion = typeof saved.lastSeenWhatsNewVersion === 'string'
    ? saved.lastSeenWhatsNewVersion
    : null;
  state.lastLaunchedAppVersion = typeof saved.lastLaunchedAppVersion === 'string'
    ? saved.lastLaunchedAppVersion
    : null;
  state.sessionListFilters = Array.isArray(saved.sessionListFilters)
    ? saved.sessionListFilters.map(normalizeCustomSessionFilter)
    : [];
  state.pinnedSessionListFilters = normalizePinnedSessionListFilters(saved.pinnedSessionListFilters);
  state.sessionListFilter = normalizeSessionListFilter(saved.sessionListFilter);
  state.labsFeatures = mergeLabsFromLocal
    ? resolveLabsFeatures(saved.labsFeatures)
    : normalizeLabsFeatures(saved.labsFeatures);
  writeLabsFeaturesToStorage(state.labsFeatures);
  if (state.designSprintMode && !isLabsFeatureEnabled('designSprints')) {
    state.designSprintMode = false;
  }
  if (!isLabsFeatureEnabled('designSprints')) {
    state.designSprintEnabled = false;
  }
  state.pomodoro = normalizePomodoroSettings(saved.pomodoro);
  state.pomodoroWorkMs = Number.isFinite(saved.pomodoroWorkMs) && saved.pomodoroWorkMs > 0
    ? saved.pomodoroWorkMs
    : 0;
  state.pomodoroOnBreak = !!saved.pomodoroOnBreak && isLabsFeatureEnabled('pomodoro');
  state.pomodoroBreakElapsedMs = state.pomodoroOnBreak && Number.isFinite(saved.pomodoroBreakElapsedMs)
    ? Math.max(0, saved.pomodoroBreakElapsedMs)
    : 0;
  pomodoroWorkAnchorMs = null;
  pomodoroBreakAnchorMs = null;
  updateQuickStartButtonVisibility();
  syncWorkspaceTabs();
  updateDesignSprintToggleVisibility();
  updateDesignSprintToggleUi();
  updateAnalyticsMenuVisibility();
  updatePomodoroMenuVisibility();
  state.quickStartRateSettings = normalizeQuickStartRateSettings(saved.quickStartRateSettings);
  const weekWindow = normalizeSessionWindow({
    windowStartMinutes: saved.weekWindowStartMinutes,
    windowEndMinutes: saved.weekWindowEndMinutes,
  });
  state.weekWindowStartMinutes = weekWindow.windowStartMinutes;
  state.weekWindowEndMinutes = weekWindow.windowEndMinutes;
  state.weekStartsOn = normalizeWeekStartsOn(saved.weekStartsOn);
  state.hiddenWeekdays = normalizeHiddenWeekdays(saved.hiddenWeekdays);
  state.scheduleDayCount = normalizeScheduleDayCount(saved.scheduleDayCount);
  renderWeekSettings();
  state.recentGanttColors = normalizeRecentGanttColors(saved.recentGanttColors);
  state.sideEvents = normalizeSideEvents(saved.sideEvents);
  state.scheduleApiUrl = typeof saved.scheduleApiUrl === 'string' ? saved.scheduleApiUrl.trim() : '';
  state.scheduleApiUnlocked = !!saved.scheduleApiUnlocked;
  if (saved.onboardingCompleted === true) {
    state.onboardingCompleted = true;
  } else if (saved.onboardingCompleted === false) {
    state.onboardingCompleted = false;
  } else if (installHasBeenUsed(saved)) {
    state.onboardingCompleted = true;
    onboardingCompletedNeedsPersist = true;
  } else {
    state.onboardingCompleted = false;
  }

  if (saved.timerBarSize === 'hidden') {
    state.timerBarSize = state.timerBarSizeBeforeHide;
  }

  if (!state.sessionTasks[state.focusTaskIndex] || state.sessionTasks[state.focusTaskIndex].completed) {
    state.focusTaskIndex = Math.max(0, getNextFocusTaskIndex());
  }

  resetUndoHistory();
}

function routeToSavedMode(saved) {
  if (saved.mode === 'focus' && getIncompleteTasks().length > 0) {
    if (saved.designSprintMode && isLabsFeatureEnabled('designSprints')) {
      stopTimer();
      state.isRunning = false;
      showView('edit');
      renderEditView();
      focusSessionAddInput();
      return;
    }

    const current = getCurrentTask();
    if (current) {
      state.elapsedMs = current.elapsedMs || saved.elapsedMs || 0;
      current.elapsedMs = state.elapsedMs;
      state.taskOvertimeMode = current.taskOvertimeMode || state.taskOvertimeMode;
      current.taskOvertimeMode = state.taskOvertimeMode;
    }
    showView('focus');
    renderFocusView();
    if (current) restoreTaskTimerFromTask(current);
    else if (state.limitExpired) setExpiredUI(true);
    if (saved.isRunning) startTimer();
    return;
  }

  if (saved.mode === 'done' && getIncompleteTasks().length === 0 && state.sessionTasks.length > 0) {
    showDoneView();
    return;
  }

  showView('edit');
  renderEditView();
  focusSessionAddInput();
}

async function applyRestoredData(saved) {
  stopTimer();
  clearTimerBarHideTimeout();
  closeSessionDrawer({ immediate: true });
  state.limitExpired = false;
  state.limitExpiredKind = null;
  setExpiredUI(false);
  applySavedData(saved, { mergeLabsFromLocal: false });
  routeToSavedMode(saved);
  if (state.mode === 'edit') syncTodayScheduleIntoQueue();
  persist();
  if (state.mode === 'edit') renderEditView();
}

function renderEditView() {
  hideTaskContextMenu();
  if (state.mode === 'edit') {
    const synced = syncTodayScheduleIntoQueue();
    if (synced && !isInitializing) persist({ skipUndoCheckpoint: true });
  }
  renderPlannedSessions();
  renderTaskList(sessionList, 'session');
  const incompleteCount = getSessionIncompleteIndices().length;
  if (isSessionReadyToComplete()) {
    startBtn.disabled = false;
    startBtn.textContent = 'Complete Session';
    if (designSprintToggleBtn) designSprintToggleBtn.disabled = true;
  } else {
    startBtn.disabled = incompleteCount === 0;
    startBtn.textContent = isSessionInProgress() ? 'Resume Session' : 'Start Session';
    if (designSprintToggleBtn) {
      designSprintToggleBtn.disabled = incompleteCount === 0;
    }
  }
  clearSessionCompletedBtn.disabled = getCompletedCount() === 0;
  updateQuickStartButtonVisibility();
  syncWorkspaceTabs();
  updateDesignSprintToggleVisibility();
  updateDesignSprintToggleUi();
  if (schedulerWeekRailOpen()) renderWeekUnscheduled();
  restoreSessionAddFocus();
  if (isTutorialActive()) {
    requestAnimationFrame(() => positionTutorialDots());
  }
}

function refreshDrawerIfOpen() {
  syncOpenSessionDrawer();
}

function tasksForQueueSession(sessionId) {
  return state.sessionTasks.filter((task) => (task.sourceSessionId || BRAINDUMP_SESSION_ID) === sessionId);
}

function openClearSessionModal(sessionId) {
  clearQueueScopeSessionId = sessionId || null;
  const tasks = clearQueueScopeSessionId
    ? tasksForQueueSession(clearQueueScopeSessionId)
    : state.sessionTasks;
  clearSessionCompletedBtn.disabled = !tasks.some((task) => task.completed);
  const title = document.getElementById('clear-session-title');
  const name = tasks.find((task) => task.sourceSessionName)?.sourceSessionName;
  if (title) title.textContent = name ? `Clear ${name}` : 'Clear session tasks';
  clearSessionModal.classList.remove('hidden');
}

function closeClearSessionModal() {
  clearQueueScopeSessionId = null;
  clearSessionModal.classList.add('hidden');
}

function queueTasksInClearScope() {
  if (!clearQueueScopeSessionId) return state.sessionTasks.slice();
  return tasksForQueueSession(clearQueueScopeSessionId);
}

function finishQueueEdit() {
  if (state.sessionTasks.length === 0) {
    state.currentIndex = 0;
    resetSessionProgressState();
    clearSelection();
  } else if (state.currentIndex >= state.sessionTasks.length) {
    state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
  }
  persist();
  renderEditView();
  refreshDrawerIfOpen();
}

function clearAllSessionTasks() {
  const targets = queueTasksInClearScope();
  if (targets.length === 0) {
    closeClearSessionModal();
    return;
  }
  const emptying = targets.length === state.sessionTasks.length;
  const archived = emptying && hasArchivableProgress();
  if (emptying) archiveCurrentSession('abandoned');
  retainCompletedSchedule(targets.filter((task) => task.completed), !!archived);
  ensureBraindumpSession();
  getBraindumpSession().tasks.push(
    ...targets.filter((task) => !task.completed).map(braindumpTaskFromQueueReturn),
  );
  if (emptying) {
    state.sessionTasks = [];
    state.currentIndex = 0;
    resetSessionProgressState();
    clearSelection();
    closeClearSessionModal();
    persist();
    renderEditView();
    refreshDrawerIfOpen();
    return;
  }
  targets.forEach((task) => removeQueueTask(task));
  closeClearSessionModal();
  finishQueueEdit();
}

function clearCompletedSessionTasks() {
  const targets = queueTasksInClearScope().filter((task) => task.completed);
  retainCompletedSchedule(targets);
  if (targets.length === state.sessionTasks.length) {
    state.sessionTasks = [];
  } else {
    targets.forEach((task) => removeQueueTask(task));
  }
  closeClearSessionModal();
  finishQueueEdit();
}

function moveQueueSessionBack(sessionId) {
  const moving = tasksForQueueSession(sessionId);
  if (moving.length === 0) return;
  const emptying = moving.length === state.sessionTasks.length;
  if (emptying) {
    const archived = hasArchivableProgress();
    archiveCurrentSession('abandoned');
    if (archived) {
      moving.forEach((task) => {
        if (task.completed) task.historyRecorded = true;
      });
    }
  }
  ensureBraindumpSession();
  const targetSession = getPlannedSession(sessionId) || getBraindumpSession();
  targetSession.tasks.push(...moving.map((task) => (
    task.completed ? toBraindumpTaskFromSession(task) : braindumpTaskFromQueueReturn(task)
  )));
  if (emptying) {
    state.sessionTasks = [];
    state.currentIndex = 0;
    resetSessionProgressState();
    clearSelection();
    persist();
    renderEditView();
    refreshDrawerIfOpen();
    return;
  }
  moving.forEach((task) => removeQueueTask(task));
  finishQueueEdit();
}

function focusSessionAddInput(sessionId = BRAINDUMP_SESSION_ID) {
  if (!getPlannedSession(sessionId) || !isSessionExpanded(sessionId)) return;
  openSessionAddForm(sessionId);
  state.addFocusSessionId = sessionId;
  state.lastAddSessionId = sessionId;
  if (state.mode === 'edit') renderEditView();
}

function submitPlannedSessionTask(sessionId, text, limitValue) {
  const parsed = parseTaskInput(text, limitValue);
  if (!parsed.text) return;

  const session = getPlannedSession(sessionId);
  if (!session) return;

  session.tasks.push(normalizeBraindumpTask({
    text: parsed.text,
    limitMs: parsed.limitMs,
    createdAt: Date.now(),
  }));
  state.addFocusSessionId = sessionId;
  state.lastAddSessionId = sessionId;
  state.activeAddSessionIds.add(sessionId);
  persist();
  renderEditView();
}

function submitPlannedTaskToQueue(sessionId, text, limitValue) {
  const parsed = parseTaskInput(text, limitValue);
  if (!parsed.text) return;

  const session = getPlannedSession(sessionId);
  if (!session) return;

  const sourceMeta = getSourceMetaFromSession(session);
  const insertAt = getSessionActiveInsertIndex();
  state.sessionTasks.splice(
    insertAt,
    0,
    toSessionTaskFromBraindump({
      text: parsed.text,
      limitMs: parsed.limitMs,
      createdAt: Date.now(),
    }, sourceMeta),
  );
  state.addFocusSessionId = sessionId;
  state.lastAddSessionId = sessionId;
  state.activeAddSessionIds.add(sessionId);
  persist();
  renderEditView();
}

function isAddFormFocused() {
  const active = document.activeElement;
  return !!active?.matches('.session-add-task-input, .session-add-limit-input');
}

function isTaskInputFocused() {
  if (isAddFormFocused()) return true;
  const active = document.activeElement;
  if (active?.matches('.task-text-input, .task-limit-input, .planned-session-name-input')) return true;
  if (!taskDetailModal.classList.contains('hidden')
    && active?.closest('#task-detail-modal')
    && active.matches('input, textarea')) {
    return true;
  }
  return false;
}

function isTaskDetailModalOpen() {
  return !taskDetailModal.classList.contains('hidden');
}

function startEditingTask(li, listId, index) {
  const tasks = getTasksForList(listId);
  const textEl = li.querySelector('.task-text');
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'task-text-input';
  input.value = tasks[index].text;
  textEl.replaceWith(input);
  input.focus();
  input.select();

  const save = () => {
    const value = input.value.trim();
    if (value) {
      if (listId === 'session') {
        const limitInput = li.querySelector('.task-limit-input');
        const manualLimit = limitInput ? limitInput.value : '';
        const parsed = parseTaskInput(value, manualLimit);
        tasks[index].text = parsed.text;
        if (parsed.limitMs) {
          applyTaskEstimate(tasks[index], parsed.limitMs, sessionForTaskPlacement(listId, tasks[index]));
        }
      } else {
        const parsed = parseTaskInput(value, '');
        tasks[index].text = parsed.text;
        if (parsed.limitMs) {
          applyTaskEstimate(tasks[index], parsed.limitMs, sessionForTaskPlacement(listId, tasks[index]));
        }
      }
    } else {
      tasks.splice(index, 1);
    }
    persist();
    renderEditView();
  };

  input.addEventListener('blur', save);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur();
    if (e.key === 'Escape') {
      input.value = tasks[index].text;
      input.blur();
    }
  });
}

function isEditShortcutBlocked() {
  if (!clearSessionModal.classList.contains('hidden')) return true;
  if (!deleteSessionForeverModal.classList.contains('hidden')) return true;
  if (!archiveSessionModal.classList.contains('hidden')) return true;
  if (!billableModal.classList.contains('hidden')) return true;
  if (!sessionWindowModal.classList.contains('hidden')) return true;
  if (!ganttModal.classList.contains('hidden')) return true;
  if (!quickStartModal?.classList.contains('hidden')) return true;
  if (isOnboardingOpen()) return true;
  if (isTaskDetailModalOpen()) return true;
  if (isSettingsUiOpen()) return true;
  return false;
}

function handleEditModeEnterShortcuts(e) {
  if (isShortcutRecording()) return;
  if (state.mode !== 'edit') return;

  if (matchesShortcut(e, 'sendAllToQueue')) {
    if (isEditShortcutBlocked()) return;

    const sessionId = getFocusedAddSessionId();
    const session = sessionId ? getPlannedSession(sessionId) : null;
    if (!session || sessionTasksForQueue(session).length === 0) return;

    e.preventDefault();
    e.stopPropagation();
    addAllFromSession(sessionId);
    return;
  }

  if (matchesShortcut(e, 'startSession')) {
    if (isEditShortcutBlocked()) return;
    if (startBtn.disabled) return;

    e.preventDefault();
    e.stopPropagation();
    startSlashing();
  }
}

function handleEditModeShortcuts(e) {
  if (isShortcutRecording()) return;
  if (state.mode !== 'edit') return;
  if (isEditShortcutBlocked()) return;

  if (matchesShortcut(e, 'newSession')) {
    e.preventDefault();
    e.stopPropagation();
    createPlannedSession();
    return;
  }

  if (matchesShortcut(e, 'quickStart')) {
    if (isTaskInputFocused()) return;
    if (!isLabsFeatureEnabled('quickStart')) return;

    e.preventDefault();
    e.stopPropagation();
    openQuickStartModal();
  }
}

function removeTask(listId, index) {
  void removeTaskWithAttachments(listId, index);
}

function removeSelectedTasks() {
  if (state.selectedTasks.size === 0) return;

  const indicesByList = {};
  const tasksToCleanup = [];
  getAllPlannedListIds().forEach((listId) => {
    getTasksForList(listId).forEach((task, index) => {
      if (state.selectedTasks.has(task)) {
        if (!indicesByList[listId]) indicesByList[listId] = [];
        indicesByList[listId].push(index);
        tasksToCleanup.push(task);
      }
    });
  });
  state.sessionTasks.forEach((task, index) => {
    if (state.selectedTasks.has(task)) {
      if (!indicesByList.session) indicesByList.session = [];
      indicesByList.session.push(index);
      tasksToCleanup.push(task);
    }
  });

  void (async () => {
    tasksToCleanup.forEach((task) => deferAttachmentCleanup(task));

    Object.keys(indicesByList).forEach((listId) => {
      indicesByList[listId].sort((a, b) => b - a).forEach((index) => {
        getTasksForList(listId).splice(index, 1);
      });
    });

    if (state.currentIndex >= state.sessionTasks.length) {
      state.currentIndex = Math.max(0, state.sessionTasks.length - 1);
    }

    clearSelection();
    persist();
    renderEditView();
  })();
}

function renderFocusView() {
  alignSprintToScheduleClock();
  const current = getCurrentTask();

  if (!current) {
    stopTimer();
    showDoneView({ playSound: true });
    return;
  }

  applyDesignSprintPresentation();
  syncTimerSchedulerButton();
  currentTaskEl.textContent = current.text.toUpperCase();
  invalidateFocusBarWidthCache();
  updateTimerDisplay();
  updateSkipButtonState();
  scheduleFocusDimensionsUpdate();
  updateFullscreenTaskPanel();
}

function showDoneView({ playSound = false } = {}) {
  state.designSprintMode = false;
  resetPomodoroRuntime();
  document.body.classList.remove('pomodoro-break');
  closeDesignSprintTimeModal();
  closeDesignSprintActionsModal();
  resetDesignSprintWrapUpTaskFlags();
  archiveCurrentSession('completed');
  if (doneHeadline) doneHeadline.textContent = getNextDoneHeadline();
  doneSummary.textContent = `You completed ${getCompletedCount()} task${getCompletedCount() === 1 ? '' : 's'}.`;
  doneTime.textContent = formatTime(state.totalSessionMs);
  showView('done');
  if (playSound) playTasksCompleteSound();
}

function launchCelebration() {
  window.slashIt.triggerCelebration();
}

function handleLimitExpired() {
  if (isDesignSprintFocus()) {
    closeDesignSprintTimeModal();
    closeDesignSprintActionsModal();
    resetDesignSprintWrapUpTaskFlags();
    completeCurrentTask({ fromExpiry: true });
    persist();
    return;
  }
  if (state.limitExpired) return;
  state.limitExpired = true;
  state.limitExpiredKind = 'task';
  setExpiredUI(true);
  playAlarmSound();
  persist();
}

function checkLimitExpiry() {
  if (isEarlyFinishModalOpen()) return;
  const current = getCurrentTask();
  if (!current?.limitMs || isTaskOvertimeActive()) return;
  const untilEnd = msUntilScheduledEnd(current);
  const deadlineReached = untilEnd != null && untilEnd <= 0;
  if (deadlineReached || state.elapsedMs >= current.limitMs) {
    handleLimitExpired();
  }
}

const POMODORO_DEFAULT_WORK_MS = 25 * 60 * 1000;
const POMODORO_DEFAULT_BREAK_MS = 5 * 60 * 1000;
const POMODORO_DEFAULT_TITLE = 'Break';
const POMODORO_TITLE_MAX = 40;

function normalizePomodoroSettings(saved) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const workMs = Number(source.workMs);
  const breakMs = Number(source.breakMs);
  const title = typeof source.breakTitle === 'string' ? source.breakTitle.trim().slice(0, POMODORO_TITLE_MAX) : '';
  return {
    workMs: Number.isFinite(workMs) && workMs >= 1000 ? Math.round(workMs) : POMODORO_DEFAULT_WORK_MS,
    breakMs: Number.isFinite(breakMs) && breakMs >= 1000 ? Math.round(breakMs) : POMODORO_DEFAULT_BREAK_MS,
    breakTitle: title || POMODORO_DEFAULT_TITLE,
    breakPausesTask: source.breakPausesTask !== false,
  };
}

function pomodoroBreakPausesTask() {
  return normalizePomodoroSettings(state.pomodoro).breakPausesTask !== false;
}

function isPomodoroEnabled() {
  return isLabsFeatureEnabled('pomodoro');
}

function isPomodoroBreakActive() {
  return isPomodoroEnabled() && !!state.pomodoroOnBreak;
}

function getPomodoroBreakTitle() {
  return normalizePomodoroSettings(state.pomodoro).breakTitle;
}

function getPomodoroWorkLimitMs() {
  return normalizePomodoroSettings(state.pomodoro).workMs;
}

function getPomodoroBreakLimitMs() {
  return normalizePomodoroSettings(state.pomodoro).breakMs;
}

function getPomodoroBreakRemainingMs() {
  return Math.max(0, getPomodoroBreakLimitMs() - state.pomodoroBreakElapsedMs);
}

function resetPomodoroRuntime() {
  state.pomodoroWorkMs = 0;
  state.pomodoroOnBreak = false;
  state.pomodoroBreakElapsedMs = 0;
  pomodoroWorkAnchorMs = null;
  pomodoroBreakAnchorMs = null;
}

function freezePomodoroClocks() {
  if (!state.isRunning) return;
  if (state.pomodoroOnBreak && pomodoroBreakAnchorMs) {
    state.pomodoroBreakElapsedMs = Math.max(0, Date.now() - pomodoroBreakAnchorMs);
  } else if (pomodoroWorkAnchorMs) {
    state.pomodoroWorkMs = Math.max(0, Date.now() - pomodoroWorkAnchorMs);
  }
  pomodoroWorkAnchorMs = null;
  pomodoroBreakAnchorMs = null;
}

function renderPomodoroBreakDisplay() {
  document.body.classList.add('pomodoro-break');
  if (timerModeLabel) {
    timerModeLabel.textContent = 'BREAK';
    timerModeLabel.classList.remove('timer-mode-label--session', 'timer-mode-label--earnings');
  }
  timerBar.classList.remove('timer-bar--earnings-split');
  timerDisplay.classList.remove('timer-display--earnings-split', 'expired');
  timerDisplay.textContent = formatTime(getPomodoroBreakRemainingMs());
  timerDisplay.title = getPomodoroBreakTitle();
  timerDisplay.classList.toggle('paused', !state.isRunning);
  if (currentTaskEl) currentTaskEl.textContent = getPomodoroBreakTitle().toUpperCase();
}

function beginPomodoroBreak() {
  if (state.pomodoroOnBreak || !isPomodoroEnabled() || !getCurrentTask()) return;
  saveCurrentTaskProgress();
  state.pomodoroOnBreak = true;
  state.pomodoroBreakElapsedMs = 0;
  state.pomodoroWorkMs = 0;
  pomodoroWorkAnchorMs = null;
  if (pomodoroBreakPausesTask()) {
    state.sessionStartMs = null;
  } else if (state.isRunning && !state.sessionStartMs) {
    state.sessionStartMs = Date.now() - state.elapsedMs;
  }
  pomodoroBreakAnchorMs = state.isRunning ? Date.now() : null;
  hideDesignSprintWrapUpToast();
  playAlarmSound();
  if (isDesignSprintFocus()) renderDesignSprintBar();
  updateTimerDisplay();
  persist({ skipUndoCheckpoint: true, progressOnly: true });
}

function finishPomodoroBreak({ playSound = true } = {}) {
  if (!state.pomodoroOnBreak) return;
  state.pomodoroOnBreak = false;
  state.pomodoroBreakElapsedMs = 0;
  pomodoroBreakAnchorMs = null;
  state.pomodoroWorkMs = 0;
  document.body.classList.remove('pomodoro-break');
  if (state.isRunning) {
    state.sessionStartMs = Date.now() - state.elapsedMs;
    pomodoroWorkAnchorMs = isPomodoroEnabled() ? Date.now() : null;
  } else {
    state.sessionStartMs = null;
    pomodoroWorkAnchorMs = null;
  }
  if (playSound) playAlarmSound();
  const current = getCurrentTask();
  if (currentTaskEl && current) currentTaskEl.textContent = current.text.toUpperCase();
  if (isDesignSprintFocus()) renderDesignSprintBar();
  updateTimerDisplay();
  persist();
}

function pomodoroFieldValue(field) {
  const settings = normalizePomodoroSettings(state.pomodoro);
  if (field === 'title') return settings.breakTitle;
  if (field === 'break') return formatLimitField(settings.breakMs);
  return formatLimitField(settings.workMs);
}

function applyPomodoroField(field, raw) {
  const next = normalizePomodoroSettings(state.pomodoro);
  if (field === 'title') {
    const title = String(raw || '').trim().slice(0, POMODORO_TITLE_MAX);
    next.breakTitle = title || POMODORO_DEFAULT_TITLE;
  } else {
    const parsed = parseManualLimit(raw);
    if (!parsed || parsed < 1000) return false;
    if (field === 'break') next.breakMs = parsed;
    else next.workMs = parsed;
  }
  const previous = normalizePomodoroSettings(state.pomodoro);
  next.breakPausesTask = previous.breakPausesTask;
  state.pomodoro = next;
  return previous.workMs !== next.workMs
    || previous.breakMs !== next.breakMs
    || previous.breakTitle !== next.breakTitle;
}

function setPomodoroBreakPausesTask(pauses) {
  const next = normalizePomodoroSettings(state.pomodoro);
  const shouldPause = !!pauses;
  if (next.breakPausesTask === shouldPause) return;
  next.breakPausesTask = shouldPause;
  state.pomodoro = next;
  if (isPomodoroBreakActive() && state.isRunning) {
    if (shouldPause) {
      if (state.sessionStartMs) state.elapsedMs = Math.max(0, Date.now() - state.sessionStartMs);
      state.sessionStartMs = null;
    } else {
      state.sessionStartMs = Date.now() - state.elapsedMs;
    }
  }
  if (pomodoroModalBody) pomodoroModalBody.innerHTML = renderPomodoroOptionsHtml();
  updateTimerDisplay();
  if (isDesignSprintFocus()) renderDesignSprintBar();
  persist({ skipUndoCheckpoint: true, progressOnly: false });
}

function commitPomodoroField(input) {
  if (!input) return;
  const field = input.dataset.pomodoroField;
  const changed = applyPomodoroField(field, input.value);
  input.value = pomodoroFieldValue(field);
  if (changed) persist({ skipUndoCheckpoint: true, progressOnly: false });
  if (isPomodoroBreakActive() && state.pomodoroBreakElapsedMs >= getPomodoroBreakLimitMs()) {
    finishPomodoroBreak();
  }
}

function renderPomodoroOptionsHtml() {
  return `
    <div class="pomodoro-options">
      <label class="pomodoro-field">
        <span class="pomodoro-field-label">Every</span>
        <input class="pomodoro-field-input" data-pomodoro-field="work" type="text" value="${escapeHtml(pomodoroFieldValue('work'))}" autocomplete="off" spellcheck="false" aria-label="Work interval" />
      </label>
      <label class="pomodoro-field">
        <span class="pomodoro-field-label">Break title</span>
        <input class="pomodoro-field-input" data-pomodoro-field="title" type="text" maxlength="${POMODORO_TITLE_MAX}" value="${escapeHtml(pomodoroFieldValue('title'))}" autocomplete="off" aria-label="Break title" />
      </label>
      <label class="pomodoro-field">
        <span class="pomodoro-field-label">Break length</span>
        <input class="pomodoro-field-input" data-pomodoro-field="break" type="text" value="${escapeHtml(pomodoroFieldValue('break'))}" autocomplete="off" spellcheck="false" aria-label="Break length" />
      </label>
      <div class="pomodoro-break-mode" role="radiogroup" aria-label="Break time">
        <button class="pomodoro-break-mode-option${pomodoroBreakPausesTask() ? ' is-on' : ''}" type="button" role="radio" aria-checked="${pomodoroBreakPausesTask() ? 'true' : 'false'}" data-pomodoro-break-mode="pause">
          <span class="pomodoro-break-mode-option-title">Break adds to the session</span>
          <span class="pomodoro-break-mode-option-note">The task pauses</span>
        </button>
        <button class="pomodoro-break-mode-option${pomodoroBreakPausesTask() ? '' : ' is-on'}" type="button" role="radio" aria-checked="${pomodoroBreakPausesTask() ? 'false' : 'true'}" data-pomodoro-break-mode="spend">
          <span class="pomodoro-break-mode-option-title">Break comes out of the session</span>
          <span class="pomodoro-break-mode-option-note">The task keeps running</span>
        </button>
      </div>
    </div>
  `;
}

function updatePomodoroMenuVisibility() {
  if (!settingsPomodoroBtn) return;
  const enabled = isLabsFeatureEnabled('pomodoro');
  settingsPomodoroBtn.classList.toggle('hidden', !enabled);
  if (!enabled) closePomodoroModal();
}

function openPomodoroModal() {
  if (!isLabsFeatureEnabled('pomodoro') || !pomodoroModal) return;
  hideSettingsMenu();
  if (pomodoroModalBody) pomodoroModalBody.innerHTML = renderPomodoroOptionsHtml();
  pomodoroModal.classList.remove('hidden');
}

function closePomodoroModal() {
  pomodoroModal?.classList.add('hidden');
}

let scheduleDeadlineTimer = null;

function clearScheduleDeadlineClock() {
  if (!scheduleDeadlineTimer) return;
  clearInterval(scheduleDeadlineTimer);
  scheduleDeadlineTimer = null;
}

function syncScheduleDeadlineClock() {
  const task = state.mode === 'focus' ? getCurrentTask() : null;
  const shouldTick = !!(
    task
    && task.windowStartMinutes != null
    && task.limitMs > 0
    && !state.isRunning
    && !state.limitExpired
  );
  if (!shouldTick) {
    clearScheduleDeadlineClock();
    return;
  }
  if (scheduleDeadlineTimer) return;
  scheduleDeadlineTimer = setInterval(() => {
    if (state.isRunning || state.mode !== 'focus' || state.limitExpired) {
      clearScheduleDeadlineClock();
      return;
    }
    updateTimerDisplay();
    checkLimitExpiry();
  }, 250);
}

function startTimer() {
  clearScheduleDeadlineClock();
  if (state.isRunning) return;
  const pending = getCurrentTask();
  const untilEnd = pending ? msUntilScheduledEnd(pending) : null;
  if (pending?.limitMs && !isTaskOvertimeActive() && untilEnd != null && untilEnd <= 0) {
    handleLimitExpired();
    return;
  }
  state.isRunning = true;
  if (isPomodoroBreakActive()) {
    if (pomodoroBreakPausesTask()) state.sessionStartMs = null;
    else state.sessionStartMs = Date.now() - state.elapsedMs;
    pomodoroBreakAnchorMs = Date.now() - state.pomodoroBreakElapsedMs;
  } else {
    state.sessionStartMs = Date.now() - state.elapsedMs;
    pomodoroWorkAnchorMs = isPomodoroEnabled() ? Date.now() - state.pomodoroWorkMs : null;
  }
  lastTimerProgressSaveAt = Date.now();
  state.timerInterval = setInterval(() => {
    if (isPomodoroBreakActive()) {
      const interval = state.timerInterval;
      if (pomodoroBreakAnchorMs) {
        state.pomodoroBreakElapsedMs = Math.max(0, Date.now() - pomodoroBreakAnchorMs);
      }
      if (!pomodoroBreakPausesTask() && state.sessionStartMs) {
        state.elapsedMs = Date.now() - state.sessionStartMs;
        checkDesignSprintTimerMilestones();
        checkLimitExpiry();
        if (state.timerInterval !== interval) return;
      } else if (pomodoroBreakPausesTask()) {
        checkLimitExpiry();
        if (state.timerInterval !== interval) return;
      }
      if (state.pomodoroBreakElapsedMs >= getPomodoroBreakLimitMs()) {
        finishPomodoroBreak();
      } else {
        updateTimerDisplay();
        maybePersistRunningTimer();
      }
      return;
    }

    if (state.sessionStartMs) {
      state.elapsedMs = Date.now() - state.sessionStartMs;
    }
    if (isPomodoroEnabled() && pomodoroWorkAnchorMs) {
      state.pomodoroWorkMs = Math.max(0, Date.now() - pomodoroWorkAnchorMs);
    }
    checkDesignSprintTimerMilestones();
    checkLimitExpiry();
    if (state.isRunning
      && state.mode === 'focus'
      && !state.limitExpired
      && !isDesignSprintTimeModalOpen()
      && isPomodoroEnabled()
      && getPomodoroWorkLimitMs() > 0
      && state.pomodoroWorkMs >= getPomodoroWorkLimitMs()) {
      beginPomodoroBreak();
    }
    updateTimerDisplay();
    maybePersistRunningTimer();
  }, 250);
  updateTimerDisplay();
  persist();
  syncScheduleDeadlineClock();
}

function stopTimer() {
  if (state.isRunning && state.sessionStartMs) {
    state.elapsedMs = Date.now() - state.sessionStartMs;
  }
  freezePomodoroClocks();
  saveCurrentTaskProgress();
  state.isRunning = false;
  state.sessionStartMs = null;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  updateTimerDisplay();
  persist();
  syncScheduleDeadlineClock();
}

function toggleTimerView() {
  if (isPomodoroBreakActive()) return;
  if (state.timerView === 'task') {
    state.timerView = 'session';
  } else if (state.timerView === 'session') {
    state.timerView = canShowEarningsView() ? 'earnings' : 'task';
  } else {
    state.timerView = 'task';
  }
  updateTimerDisplay();
  persist();
}

function toggleTimer() {
  if (state.isRunning) stopTimer();
  else startTimer();
}

function minutesSinceMidnight(now = Date.now()) {
  const date = new Date(now);
  return date.getHours() * 60 + date.getMinutes();
}

function msUntilScheduledStart(task, now = Date.now()) {
  if (task?.windowStartMinutes == null) return null;
  if (taskWindowContainsNow(task, now)) return 0;
  const date = new Date(now);
  const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const start = task.windowStartMinutes * 60 * 1000;
  const nowMs = now - midnight;
  if (nowMs >= start) return null;
  return start - nowMs;
}

function findLaterScheduledTask(task, now = Date.now()) {
  if (task?.windowStartMinutes == null) return null;
  let best = null;
  let bestUntil = Infinity;
  state.sessionTasks.forEach((item) => {
    if (!item || item === task || item.completed || item.skipped || item.freeTime) return;
    if (item.windowStartMinutes == null || !(item.limitMs > 0)) return;
    if (item.windowStartMinutes <= task.windowStartMinutes) return;
    const until = msUntilScheduledStart(item, now);
    if (until == null || until < 60000) return;
    if (until < bestUntil) {
      bestUntil = until;
      best = item;
    }
  });
  return best;
}

function shouldOfferEarlyFinish(task) {
  if (!isDesignSprintFocus() || !isLabsFeatureEnabled('scheduler')) return false;
  if (!task || task.freeTime || task.completed || task.skipped) return false;
  if (task.windowStartMinutes == null || !(task.limitMs > 0)) return false;
  if (isTaskOvertimeActive()) return false;
  const untilEnd = msUntilScheduledEnd(task);
  if (untilEnd != null && untilEnd <= 0) return false;
  if (state.elapsedMs >= task.limitMs) return false;
  return !!findLaterScheduledTask(task);
}

function shortenScheduledTaskToNow(task, now = Date.now()) {
  if (task?.windowStartMinutes == null || !(task.limitMs > 0)) return;
  const nowMinutes = minutesSinceMidnight(now);
  const original = Math.max(1, Math.round(task.limitMs / 60000));
  if (nowMinutes <= task.windowStartMinutes) {
    task.windowStartMinutes = nowMinutes > 0 ? nowMinutes - 1 : 0;
    task.limitMs = 60000;
    return;
  }
  const span = nowMinutes - task.windowStartMinutes;
  if (span > original) return;
  task.limitMs = Math.max(1, span) * 60000;
}

function skipFreeTimeBefore(nextTask) {
  if (!nextTask || nextTask.windowStartMinutes == null) return;
  state.sessionTasks.forEach((task) => {
    if (!task?.freeTime || task.completed || task === nextTask) return;
    if (task.windowStartMinutes == null) return;
    if (task.windowStartMinutes < nextTask.windowStartMinutes) task.skipped = true;
  });
}

function freeTimeHoldingNow(now = Date.now()) {
  return state.sessionTasks.find((task) => (
    task?.freeTime && !task.completed && !task.skipped && taskWindowContainsNow(task, now)
  )) || null;
}

let earlyFinishNextTask = null;

function isEarlyFinishModalOpen() {
  return !!(earlyFinishModal && !earlyFinishModal.classList.contains('hidden'));
}

function openEarlyFinishModal(task) {
  const next = findLaterScheduledTask(task);
  if (!next || !earlyFinishModal || !earlyFinishMessage) return;
  earlyFinishNextTask = next;
  closeDesignSprintActionsModal();
  const name = (next.text || 'Next task').trim() || 'Next task';
  earlyFinishMessage.textContent = `${name} starts at ${formatClockMinutes(next.windowStartMinutes)}.`;
  earlyFinishModal.classList.remove('hidden');
  document.body.classList.add('design-sprint-early-finish-open');
  closeDesignSprintTimeModal();
  hideDesignSprintWrapUpToast();
  if (state.isRunning) stopTimer();
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  syncDesignSprintPauseBorder();
  requestAnimationFrame(() => earlyFinishNextBtn?.focus());
}

function closeEarlyFinishModal() {
  const wasOpen = isEarlyFinishModalOpen() || document.body.classList.contains('design-sprint-early-finish-open');
  earlyFinishModal?.classList.add('hidden');
  document.body.classList.remove('design-sprint-early-finish-open');
  earlyFinishNextTask = null;
  if (!wasOpen) return;
  scheduleFocusDimensionsUpdate();
  syncDesignSprintInteraction();
  syncDesignSprintPauseBorder();
}

function confirmEarlyFinishNext() {
  const next = earlyFinishNextTask;
  if (!next) return;
  completeCurrentTask({ fromExpiry: true, nextTask: next });
}

function confirmEarlyFinishFreeTime() {
  completeCurrentTask({ fromExpiry: true, holdFreeTime: true });
}

function completeCurrentTask({ fromExpiry = false, nextTask = null, holdFreeTime = false } = {}) {
  if (isPomodoroBreakActive() && pomodoroBreakPausesTask()) return;
  if (isEarlyFinishModalOpen() && !fromExpiry && !nextTask && !holdFreeTime) return;
  const taskIndex = getFocusTaskIndex();
  if (taskIndex < 0) return;
  const finishing = state.sessionTasks[taskIndex];
  if (!fromExpiry && !nextTask && !holdFreeTime && shouldOfferEarlyFinish(finishing)) {
    openEarlyFinishModal(finishing);
    return;
  }

  closeDesignSprintTimeModal();
  resetDesignSprintWrapUpTaskFlags();
  closeEarlyFinishModal();

  const completedElapsedMs = state.elapsedMs;

  state.isRunning = false;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  state.sessionTasks[taskIndex].completed = true;
  state.sessionTasks[taskIndex].durationMs = completedElapsedMs;
  state.sessionTasks[taskIndex].elapsedMs = 0;
  state.sessionTasks[taskIndex].taskOvertimeMode = false;
  state.sessionTasks[taskIndex].skipped = false;

  const completedTask = state.sessionTasks[taskIndex];
  const { enabled, rate, roundMinutes, roundScope } = getTaskRateSettings(completedTask);
  if (enabled && rate && roundScope === 'task' && roundMinutes) {
    completedTask.billableDurationMs = roundUpBillableMs(completedElapsedMs, roundMinutes);
  }

  state.totalSessionMs += completedElapsedMs;
  playCompleteSound();

  let next = null;
  if (holdFreeTime) {
    shortenScheduledTaskToNow(completedTask);
    syncFreeTimeTasks();
    next = freeTimeHoldingNow();
  } else if (nextTask && state.sessionTasks.includes(nextTask) && !nextTask.completed) {
    skipFreeTimeBefore(nextTask);
    next = nextTask;
    next.startedEarly = true;
  }

  if (!next) {
    state.focusTaskIndex = getNextFocusTaskIndex();
    next = state.focusTaskIndex >= 0 ? state.sessionTasks[state.focusTaskIndex] : null;
  } else {
    state.focusTaskIndex = state.sessionTasks.indexOf(next);
  }

  if (next) startNextTaskFresh(next);
  else resetTaskTimerState();
  if (next?.startedEarly) next.startedEarly = true;

  persist();
  renderFocusView();

  if (next) startTimer();
}

function restartCurrentTask() {
  const task = getCurrentTask();
  if (!task || task.completed) return;

  closeDesignSprintTimeModal();
  resetDesignSprintWrapUpTaskFlags();

  task.elapsedMs = 0;
  task.taskOvertimeMode = false;
  state.elapsedMs = 0;
  state.taskOvertimeMode = false;

  const taskClockRunning = state.isRunning && !(isPomodoroBreakActive() && pomodoroBreakPausesTask());
  if (taskClockRunning) state.sessionStartMs = Date.now();

  clearTaskAlertAndOvertimeState();
  persist();
  updateTimerDisplay();
}

function skipCurrentTask() {
  if (isPomodoroBreakActive()) {
    finishPomodoroBreak({ playSound: false });
    return;
  }
  const taskIndex = getFocusTaskIndex();
  if (taskIndex < 0 || getIncompleteCount() <= 1) return;

  closeDesignSprintTimeModal();
  resetDesignSprintWrapUpTaskFlags();
  saveCurrentTaskProgress();
  state.sessionTasks[taskIndex].skipped = true;
  stopTimer();
  state.focusTaskIndex = getNextFocusTaskIndex({ excludeIndex: taskIndex });
  const next = getCurrentTask();
  if (next) restoreTaskTimerFromTask(next);
  else resetTaskTimerState();
  persist();
  renderFocusView();

  if (next) startTimer();
}

function switchToTask(index) {
  if (state.mode !== 'focus') return;
  const task = state.sessionTasks[index];
  if (!task || task.completed) return;
  if (index === state.focusTaskIndex) return;

  closeDesignSprintTimeModal();
  resetDesignSprintWrapUpTaskFlags();
  saveCurrentTaskProgress();
  stopTimer();

  task.skipped = false;
  state.focusTaskIndex = index;
  restoreTaskTimerFromTask(task);
  persist();
  renderFocusView();
  startTimer();
}

function extendTime() {
  showExtendPanel();
}

function nextRealTaskAfter(freeTask) {
  if (freeTask?.windowStartMinutes == null) return null;
  const freeDay = isDateKey(freeTask.scheduledDate) ? freeTask.scheduledDate : todayDateKey();
  let best = null;
  state.sessionTasks.forEach((item) => {
    if (!item || item === freeTask || item.completed || item.freeTime) return;
    if (item.windowStartMinutes == null || !(item.limitMs > 0)) return;
    const day = isDateKey(item.scheduledDate) ? item.scheduledDate : null;
    if (day && day !== freeDay) return;
    if (item.windowStartMinutes <= freeTask.windowStartMinutes) return;
    if (!best || item.windowStartMinutes < best.windowStartMinutes) best = item;
  });
  return best;
}

function extendFreeTimeIntoNextTask(freeTask, extraMs) {
  if (!freeTask?.freeTime || freeTask.windowStartMinutes == null || !(freeTask.limitMs > 0)) return false;
  const extraMinutes = Math.max(1, Math.round(extraMs / 60000));
  const previousMinutes = taskDurationMinutes(freeTask);
  let addMinutes = extraMinutes;
  const next = nextRealTaskAfter(freeTask);
  if (next) {
    const freeEnd = freeTask.windowStartMinutes + previousMinutes;
    const gap = Math.max(0, next.windowStartMinutes - freeEnd);
    const nextMinutes = taskDurationMinutes(next);
    const room = Math.max(0, nextMinutes - GANTT_SNAP_MINUTES);
    const taken = Math.min(Math.max(0, extraMinutes - gap), room);
    addMinutes = gap + taken;
    if (taken > 0) {
      next.windowStartMinutes += taken;
      next.limitMs = (nextMinutes - taken) * 60000;
    }
  }
  if (addMinutes <= 0) return false;
  freeTask.limitMs = (previousMinutes + addMinutes) * 60000;
  return true;
}

function applyTaskTimeExtension(extraMs) {
  const current = getCurrentTask();
  if (!current || !extraMs) return false;
  const taskIndex = getFocusTaskIndex();
  if (taskIndex < 0) return false;
  if (current.freeTime && current.windowStartMinutes != null) {
    if (!extendFreeTimeIntoNextTask(current, extraMs)) return false;
  } else {
    state.sessionTasks[taskIndex].limitMs = state.elapsedMs + extraMs;
  }
  state.taskOvertimeMode = false;
  state.sessionTasks[taskIndex].taskOvertimeMode = false;
  state.limitExpired = false;
  state.limitExpiredKind = null;
  hideExtendPanel();
  setExpiredUI(false);
  resetDesignSprintWrapUpTaskFlags();
  if (isDesignSprintFocus()) {
    renderDesignSprintBar();
  }
  refreshGanttChartIfIdle();
  persist();
  return true;
}

function confirmExtend() {
  const extraMs = parseManualLimit(extendInput.value);
  if (!extraMs) {
    extendInput.focus();
    return;
  }
  if (!applyTaskTimeExtension(extraMs)) return;
  startTimer();
}

function confirmDesignSprintExtendModal() {
  const extraMs = parseManualLimit(designSprintExtendInput?.value || '');
  if (!extraMs) {
    designSprintExtendInput?.focus();
    return;
  }
  if (!applyTaskTimeExtension(extraMs)) return;
  closeDesignSprintTimeModal({ resumeTimer: true });
}

function enterFocusMode() {
  showView('focus');
  renderFocusView();
  if (isDesignSprintFocus()) {
    requestAnimationFrame(() => {
      applyDesignSprintPresentation();
      scheduleFocusDimensionsUpdate();
    });
  }
  startTimer();
}

function sprintUsesScheduleGaps() {
  return !!(state.designSprintMode && isLabsFeatureEnabled('designSprints'));
}

function makeFreeTimeTask(minutes, start, neighbor) {
  const task = {
    text: 'Free Time',
    completed: false,
    limitMs: minutes * 60000,
    windowStartMinutes: ((start % 1440) + 1440) % 1440,
    durationMs: null,
    elapsedMs: 0,
    taskOvertimeMode: false,
    skipped: false,
    notes: '',
    freeTime: true,
    createdAt: Date.now(),
  };
  if (neighbor?.sourceSessionId) {
    task.sourceSessionId = neighbor.sourceSessionId;
    task.sourceSessionName = neighbor.sourceSessionName || 'Session';
  }
  return task;
}

function takeMatchingFreeTime(existingFree, minutes, start) {
  const clock = ((start % 1440) + 1440) % 1440;
  const index = existingFree.findIndex((task) => (
    task.windowStartMinutes === clock && taskDurationMinutes(task) === minutes
  ));
  if (index < 0) return null;
  const task = existingFree.splice(index, 1)[0];
  task.skipped = false;
  return task;
}

function withFreeTimeGaps(group, existingFree = []) {
  const placed = group.filter((task) => task.limitMs > 0 && task.windowStartMinutes != null && !task.freeTime);
  const placedSet = new Set(placed);
  const others = group.filter((task) => !placedSet.has(task));
  const byDate = new Map();
  placed.forEach((task) => {
    const date = isDateKey(task.scheduledDate) ? task.scheduledDate : '';
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date).push(task);
  });
  const result = [];
  [...byDate.keys()].sort().forEach((date) => {
    const ordered = byDate.get(date).slice().sort((a, b) => (
      a.windowStartMinutes - b.windowStartMinutes || group.indexOf(a) - group.indexOf(b)
    ));
    ordered.forEach((task, index) => {
      if (index > 0) {
        const prev = ordered[index - 1];
        const prevEnd = prev.windowStartMinutes + taskDurationMinutes(prev);
        const gap = task.windowStartMinutes - prevEnd;
        if (gap >= 1) {
          const reused = takeMatchingFreeTime(existingFree, gap, prevEnd);
          result.push(reused || makeFreeTimeTask(gap, prevEnd, task));
        }
      }
      result.push(task);
    });
  });
  others.forEach((task) => result.push(task));
  return result;
}

function syncFreeTimeTasks() {
  if (!sprintUsesScheduleGaps()) return false;
  const focused = state.sessionTasks[state.focusTaskIndex] || null;
  const existingFree = state.sessionTasks.filter((task) => task.freeTime && !task.completed);
  const kept = state.sessionTasks.filter((task) => !(task.freeTime && !task.completed));
  const next = [];
  let index = 0;
  while (index < kept.length) {
    const id = kept[index].sourceSessionId || '';
    const group = [];
    while (index < kept.length && (kept[index].sourceSessionId || '') === id) {
      group.push(kept[index]);
      index += 1;
    }
    next.push(...withFreeTimeGaps(group, existingFree));
  }
  const same = next.length === state.sessionTasks.length
    && next.every((task, itemIndex) => task === state.sessionTasks[itemIndex]);
  if (same) return false;
  state.sessionTasks = next;
  if (focused && next.includes(focused)) {
    state.focusTaskIndex = next.indexOf(focused);
  } else {
    const clockIndex = scheduleClockFocusIndex();
    state.focusTaskIndex = clockIndex >= 0 ? clockIndex : getNextFocusTaskIndex();
  }
  return true;
}

function removeIncompleteFreeTimeTasks() {
  const next = state.sessionTasks.filter((task) => !(task.freeTime && !task.completed));
  if (next.length === state.sessionTasks.length) return false;
  state.sessionTasks = next;
  return true;
}

function beginFreshSession() {
  const inserted = syncFreeTimeTasks();
  const first = getIncompleteTasks()[0];
  ensureActiveSessionRun(true);
  state.activeSessionName = first?.sourceSessionName || 'Braindump';
  state.timerView = 'task';
  state.limitExpiredKind = null;
  state.taskOvertimeMode = false;
  clearAllSkippedFlags();
  state.sessionTasks.forEach((task) => {
    if (!task.completed) {
      task.elapsedMs = 0;
      task.taskOvertimeMode = false;
    }
  });
  resetTaskTimerState();
  state.totalSessionMs = 0;
  resetPomodoroRuntime();
  state.limitExpired = false;
  setExpiredUI(false);
  state.isRunning = false;
  const clockIndex = sprintUsesScheduleGaps() ? scheduleClockFocusIndex() : -1;
  state.focusTaskIndex = clockIndex >= 0 ? clockIndex : getNextFocusTaskIndex();
  if (inserted) persist({ skipUndoCheckpoint: true });
  enterFocusMode();
}

function scheduleClockFocusIndex(now = Date.now()) {
  let match = -1;
  state.sessionTasks.forEach((task, index) => {
    if (!task || task.completed || task.skipped) return;
    if (!taskWindowContainsNow(task, now)) return;
    if (match < 0 || (state.sessionTasks[match].freeTime && !task.freeTime)) match = index;
  });
  return match;
}

let aligningSprintClock = false;

function alignSprintToScheduleClock({ sync = false } = {}) {
  if (aligningSprintClock) return false;
  if (!isDesignSprintFocus() || !sprintUsesScheduleGaps() || sprintSchedulerOpen) return false;
  if (isPomodoroBreakActive() || isTaskOvertimeActive() || isEarlyFinishModalOpen()) return false;
  const previous = state.sessionTasks[state.focusTaskIndex];
  if (previous && !previous.completed && previous.limitMs && msUntilScheduledEnd(previous) === 0) return false;
  aligningSprintClock = true;
  try {
    const inserted = sync ? syncFreeTimeTasks() : false;
    const index = scheduleClockFocusIndex();
    const still = previous && state.sessionTasks.includes(previous) ? state.sessionTasks.indexOf(previous) : -1;
    if (previous?.startedEarly && still >= 0 && !previous.completed) {
      if (taskWindowContainsNow(previous)) {
        previous.startedEarly = false;
      } else if (msUntilScheduledEnd(previous) !== 0) {
        skipFreeTimeBefore(previous);
        state.focusTaskIndex = still;
        if (inserted) {
          persist({ skipUndoCheckpoint: true });
          renderDesignSprintBar();
        }
        return inserted;
      }
    }
    if (index < 0) {
      if (still >= 0) state.focusTaskIndex = still;
      if (inserted) {
        persist({ skipUndoCheckpoint: true });
        renderDesignSprintBar();
      }
      return inserted;
    }
    const next = state.sessionTasks[index];
    if (next === previous) {
      state.focusTaskIndex = index;
      if (inserted) {
        persist({ skipUndoCheckpoint: true });
        renderDesignSprintBar();
      }
      return inserted;
    }
    if (previous && previous.windowStartMinutes == null) {
      if (still >= 0) state.focusTaskIndex = still;
      if (inserted) {
        persist({ skipUndoCheckpoint: true });
        renderDesignSprintBar();
      }
      return inserted;
    }
    if (previous && !previous.completed) {
      previous.elapsedMs = state.elapsedMs;
      previous.taskOvertimeMode = !!state.taskOvertimeMode;
    }
    const wasRunning = state.isRunning && !(isPomodoroBreakActive() && pomodoroBreakPausesTask());
    state.focusTaskIndex = index;
    restoreTaskTimerFromTask(next);
    const landed = state.sessionTasks[state.focusTaskIndex];
    if (wasRunning && landed === next && !state.limitExpired) {
      state.isRunning = true;
      state.sessionStartMs = Date.now() - (state.elapsedMs || 0);
    }
    if (currentTaskEl && landed) currentTaskEl.textContent = (landed.text || '').toUpperCase();
    renderDesignSprintBar();
    persist({ skipUndoCheckpoint: true });
    return true;
  } finally {
    aligningSprintClock = false;
  }
}

function firstScheduledFocusIndex() {
  const pick = (todayOnly) => {
    const today = todayDateKey();
    let bestIndex = -1;
    let bestStart = Infinity;
    state.sessionTasks.forEach((task, index) => {
      if (!task || task.completed || task.skipped || task.freeTime) return;
      if (!(task.limitMs > 0) || task.windowStartMinutes == null) return;
      if (todayOnly && isDateKey(task.scheduledDate) && task.scheduledDate !== today) return;
      if (task.windowStartMinutes < bestStart) {
        bestStart = task.windowStartMinutes;
        bestIndex = index;
      }
    });
    return bestIndex;
  };
  const todayIndex = pick(true);
  return todayIndex >= 0 ? todayIndex : pick(false);
}

function resumeSession() {
  const resumeTask = state.sessionTasks[state.focusTaskIndex];
  if (state.mode === 'focus') saveCurrentTaskProgress();
  const runningElapsed = resumeTask && !resumeTask.completed ? (resumeTask.elapsedMs || 0) : 0;
  const inserted = syncFreeTimeTasks();
  ensureActiveSessionRun(false);
  clearAllSkippedFlags();
  state.isRunning = false;

  const followSchedule = sprintUsesScheduleGaps() && firstScheduledFocusIndex() >= 0;
  if (followSchedule) {
    if (runningElapsed > 0) {
      state.sessionTasks.forEach((task) => {
        if (task === resumeTask || task.completed) return;
        if (Math.floor((task.elapsedMs || 0) / 1000) === Math.floor(runningElapsed / 1000)) {
          task.elapsedMs = 0;
          task.taskOvertimeMode = false;
        }
      });
    }
    const keepEarlyStart = resumeTask?.startedEarly
      && !resumeTask.completed
      && state.sessionTasks.includes(resumeTask)
      && !taskWindowContainsNow(resumeTask)
      && msUntilScheduledEnd(resumeTask) !== 0;
    if (keepEarlyStart) {
      skipFreeTimeBefore(resumeTask);
      state.focusTaskIndex = state.sessionTasks.indexOf(resumeTask);
    } else {
      const clockIndex = scheduleClockFocusIndex();
      const scheduledIndex = clockIndex >= 0 ? clockIndex : firstScheduledFocusIndex();
      state.focusTaskIndex = scheduledIndex >= 0 ? scheduledIndex : getNextFocusTaskIndex();
    }
  } else if (resumeTask && !resumeTask.freeTime && state.sessionTasks.includes(resumeTask) && !resumeTask.completed) {
    state.focusTaskIndex = state.sessionTasks.indexOf(resumeTask);
  } else if (!state.sessionTasks[state.focusTaskIndex] || state.sessionTasks[state.focusTaskIndex].completed || resumeTask?.freeTime) {
    state.focusTaskIndex = getNextFocusTaskIndex();
  }

  const current = getCurrentTask();
  if (current) {
    restoreTaskTimerFromTask(current);
  } else {
    resetTaskTimerState();
  }
  if (inserted || followSchedule) persist({ skipUndoCheckpoint: true });

  enterFocusMode();
}

function getIncompleteTasksMissingLimits() {
  return getIncompleteTasks().filter((task) => !task.freeTime && (!task.limitMs || task.limitMs <= 0));
}

function enterQueuedSessionFocus() {
  if (isSessionReadyToComplete()) {
    showDoneView({ playSound: true });
    return;
  }

  if (getIncompleteTasks().length === 0) return;

  if (isSessionInProgress()) {
    resumeSession();
    return;
  }

  beginFreshSession();
}

function startSlashing() {
  if (state.designSprintEnabled && isLabsFeatureEnabled('designSprints')) {
    const missing = getIncompleteTasksMissingLimits();
    if (missing.length > 0) {
      openSprintScheduleModal(missing.length);
      return;
    }
  }

  state.designSprintMode = resolveDesignSprintModeForSessionStart();
  const startingFresh = !isSessionInProgress();
  enterQueuedSessionFocus();
  if (state.designSprintMode) {
    requestAnimationFrame(() => {
      syncDesignSprintAfterLayout();
      if (startingFresh) openDesignSprintShortcutModal();
    });
  }
}

function backToEdit() {
  closeDesignSprintShortcutModal();
  closeSessionDrawer({ immediate: true });
  closeDesignSprintActionsModal({ syncInteraction: false });
  stopTimer();
  saveCurrentTaskProgress();
  state.isRunning = false;
  state.designSprintMode = false;
  state.limitExpired = false;
  state.limitExpiredKind = null;
  state.taskOvertimeMode = false;
  state.timerView = 'task';
  setExpiredUI(false);
  clearAllSkippedFlags();
  const removedFreeTime = removeIncompleteFreeTimeTasks();
  const restoredSchedule = restoreTodayScheduleAfterQuickStart();
  showView('edit');
  renderEditView();
  if (removedFreeTime || restoredSchedule) persist({ skipUndoCheckpoint: true });
  focusSessionAddInput();
}

planSessionBtn.addEventListener('click', handleNewSessionButtonClick);
newSessionMenu?.addEventListener('click', (event) => {
  const action = event.target.closest('[data-new-session-action]')?.dataset.newSessionAction;
  if (!action) return;
  hideNewSessionMenu();
  if (action === 'quick-start') openQuickStartModal();
  else createPlannedSession();
});
document.addEventListener('click', (event) => {
  if (!newSessionMenu || newSessionMenu.classList.contains('hidden')) return;
  if (newSessionMenu.contains(event.target)) return;
  if (event.target.closest?.('.plan-session-btn--icon')) return;
  hideNewSessionMenu();
});
quickStartCancelBtn?.addEventListener('click', closeQuickStartModal);
quickStartConfirmBtn?.addEventListener('click', startQuickStartSession);
quickStartDesignSprintBtn?.addEventListener('click', toggleQuickStartDesignSprint);
quickStartSchedulerBtn?.addEventListener('click', openQuickStartScheduler);
quickStartBillableBtn?.addEventListener('click', () => {
  if (!quickStartBillableDraft) quickStartBillableDraft = createQuickStartBillableDraft();
  openBillableModal(QUICK_START_SESSION_ID);
});
quickStartModal?.addEventListener('click', (e) => {
  if (e.target === quickStartModal) closeQuickStartModal();
  else handleQuickStartModalClick(e);
});
quickStartTaskList?.addEventListener('keydown', handleQuickStartTaskListKeydown, true);
quickStartTaskList?.addEventListener('input', updateQuickStartConfirmEnabled);
quickStartSessionNameInput?.addEventListener('keydown', handleQuickStartSessionNameKeydown, true);

startBtn.addEventListener('click', startSlashing);
designSprintToggleBtn?.addEventListener('click', toggleDesignSprintEnabled);
designSprintTrack?.addEventListener('click', handleDesignSprintTrackClick);
designSprintTrack?.addEventListener('keydown', handleDesignSprintTrackKeydown);
designSprintRestartBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  closeDesignSprintActionsModal();
  restartCurrentTask();
});
designSprintPauseBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  syncDesignSprintTaskMenuContent();
  toggleTimer();
  syncDesignSprintTaskMenuContent();
});
designSprintCompleteBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  closeDesignSprintActionsModal();
  completeCurrentTask();
});
earlyFinishNextBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  confirmEarlyFinishNext();
});
earlyFinishFreeBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  confirmEarlyFinishFreeTime();
});
designSprintExtendBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  openDesignSprintExtendModal({ source: 'menu' });
});
designSprintWrapUpExtendBtn?.addEventListener('click', () => {
  openDesignSprintExtendModal({ source: 'wrapUp' });
});
designSprintWrapUpContinueBtn?.addEventListener('click', continueDesignSprintWrapUpModal);
designSprintExtendConfirmBtn?.addEventListener('click', confirmDesignSprintExtendModal);
designSprintExtendCancelBtn?.addEventListener('click', cancelDesignSprintExtendModal);
designSprintShortcutOkBtn?.addEventListener('click', closeDesignSprintShortcutModal);
designSprintShortcutModal?.addEventListener('click', (event) => {
  if (event.target === designSprintShortcutModal) closeDesignSprintShortcutModal();
});
designSprintExtendInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    confirmDesignSprintExtendModal();
  }
});
designSprintTimeModal?.addEventListener('click', (e) => {
  if (e.target === designSprintTimeModal) {
    if (isDesignSprintTimeModalOpen() && !designSprintExtendStep?.classList.contains('hidden')) {
      cancelDesignSprintExtendModal();
    } else {
      continueDesignSprintWrapUpModal();
    }
  }
});
designSprintSkipBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  closeDesignSprintActionsModal();
  if (isPomodoroBreakActive()) {
    finishPomodoroBreak({ playSound: false });
    return;
  }
  skipCurrentTask();
});
designSprintEditBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  closeDesignSprintActionsModal();
  backToEdit();
});
designSprintSchedulerBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  openSchedulerFromFocus();
});
designSprintWrapUpToast?.querySelector('.design-sprint-wrap-up-toast-message')?.addEventListener('click', (event) => {
  event.stopPropagation();
  openDesignSprintWrapUpFromToast();
});
designSprintWrapUpToast?.querySelector('.design-sprint-wrap-up-toast-close')?.addEventListener('click', (event) => {
  event.stopPropagation();
  dismissDesignSprintWrapUpToast();
});
designSprintFullscreenBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintFullscreen();
});
designSprintColorsBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowColors();
});
designSprintEdgeBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  setDesignSprintEdgePanelOpen(!designSprintEdgePanelOpen);
});
designSprintEdgePanel?.addEventListener('click', (event) => {
  const edgeButton = event.target.closest('[data-design-sprint-edge]');
  if (edgeButton) {
    event.stopPropagation();
    setDesignSprintEdge(edgeButton.getAttribute('data-design-sprint-edge'));
    return;
  }
  const labelButton = event.target.closest('[data-design-sprint-labels]');
  if (!labelButton) return;
  event.stopPropagation();
  setDesignSprintLabelsInline(labelButton.getAttribute('data-design-sprint-labels') === 'inside');
});
designSprintFullscreenMenuBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintFullscreenOptions();
});
designSprintShowTimeBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowTime();
});
designSprintShowBigTimerBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowBigTimer();
});
designSprintShowLeftBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowLeft();
});
designSprintShowClockBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowClock();
});
designSprintShowPomodoroBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowPomodoro();
});
designSprintShowProgressBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowProgress();
});
designSprintShowColorsBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDesignSprintShowColors();
});
designSprintDashboardBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  goToDashboardFromSprint();
});
designSprintTaskMenu?.addEventListener('click', (event) => {
  event.stopPropagation();
  if (event.target.closest('#design-sprint-edge-btn, #design-sprint-edge-panel')) return;
  if (designSprintEdgePanelOpen) setDesignSprintEdgePanelOpen(false);
});
document.addEventListener('mousedown', handleDesignSprintDocumentPointerDown, true);
window.addEventListener('resize', () => {
  if (designSprintActionsMenuOpen && designSprintMenuAnchorSegment) {
    positionDesignSprintTaskMenu(designSprintMenuAnchorSegment);
  }
});

bindGanttZoomInput();

document.addEventListener('keydown', (event) => {
  if (isShortcutRecording() || state.mode !== 'focus') return;
  if (sprintSchedulerOpen || isDesignSprintShortcutModalOpen() || isDesignSprintTimeModalOpen() || isEarlyFinishModalOpen()) return;
  const direction = matchesShortcut(event, 'sprintPrevTask')
    ? -1
    : matchesShortcut(event, 'sprintNextTask')
      ? 1
      : 0;
  if (!direction) return;
  event.preventDefault();
  event.stopPropagation();
  handleDesignSprintTaskShortcut(direction);
}, true);
document.addEventListener('keydown', handleUndoRedoShortcuts, true);
document.addEventListener('keydown', handleEditModeEnterShortcuts, true);
document.addEventListener('keydown', handleEditModeShortcuts, true);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Meta' && !e.repeat) setMetaKeyHeld(true);
});
document.addEventListener('keyup', (e) => {
  if (e.key === 'Meta') setMetaKeyHeld(false);
});
window.addEventListener('blur', () => setMetaKeyHeld(false));

settingsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleSettingsMenu(settingsBtn);
});
ganttSettingsBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleSettingsMenu(ganttSettingsBtn);
});
settingsMenu?.addEventListener('click', (event) => {
  const category = event.target.closest('.settings-menu-category');
  if (!category || !settingsMenu.contains(category)) return;
  event.stopPropagation();
  const willOpen = category.getAttribute('aria-expanded') !== 'true';
  closeSettingsMenuGroups();
  if (willOpen) setSettingsMenuGroupOpen(category, true);
  positionSettingsMenu();
});
settingsDataBtn.addEventListener('click', openDataModal);
settingsInvoiceBtn.addEventListener('click', openInvoiceSettingsModal);
settingsLicenseBtn.addEventListener('click', () => openLicenseModal());
settingsCheckUpdatesBtn.addEventListener('click', () => {
  hideSettingsMenu();
  window.slashIt.checkForUpdates().catch((err) => {
    console.error('Manual update check failed:', err);
  });
});
settingsWhatsNewBtn.addEventListener('click', () => {
  hideSettingsMenu();
  openWhatsNewModal();
});
settingsTemplatesBtn.addEventListener('click', openTemplatesModal);
settingsLabsBtn?.addEventListener('click', openLabsModal);
settingsHistoryBtn.addEventListener('click', () => openHistoryModal());
settingsAnalyticsBtn?.addEventListener('click', () => openAnalyticsModal());
settingsPomodoroBtn?.addEventListener('click', openPomodoroModal);
settingsShortcutsBtn.addEventListener('click', openShortcutsModal);
settingsTutorialBtn.addEventListener('click', startTutorial);
settingsOnboardingBtn?.addEventListener('click', () => openOnboarding('settings'));
settingsSoundEffectsBtn.addEventListener('click', toggleSoundEffects);
shortcutsCloseBtn.addEventListener('click', closeShortcutsModal);
shortcutsResetBtn?.addEventListener('click', resetShortcutsToDefaults);
dataCloseBtn.addEventListener('click', closeDataModal);
invoiceSettingsDoneBtn.addEventListener('click', saveInvoiceSettingsModal);
invoiceSettingsCancelBtn.addEventListener('click', closeInvoiceSettingsModal);
invoiceSettingsAvatarBtn?.addEventListener('click', () => invoiceSettingsAvatarInput?.click());
invoiceSettingsAvatarInput?.addEventListener('change', handleInvoiceSettingsAvatarChange);
invoiceSettingsAvatarRemoveBtn?.addEventListener('click', handleInvoiceSettingsAvatarRemove);
invoiceSettingsRoundOptions?.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-option');
  if (!btn) return;
  const value = btn.dataset.roundMinutes;
  invoiceSettingsFormRoundMinutes = value === '' ? null : normalizeBillableRoundMinutes(Number(value));
  updateInvoiceSettingsRoundingUI();
});
invoiceSettingsRoundScopeOptions?.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-scope-option');
  if (!btn) return;
  invoiceSettingsFormRoundScope = normalizeBillableRoundScope(btn.dataset.roundScope);
  updateInvoiceSettingsRoundingUI();
});
invoiceSettingsModal.addEventListener('click', (e) => {
  if (e.target === invoiceSettingsModal) closeInvoiceSettingsModal();
});
licenseActivateBtn?.addEventListener('click', handleLicenseActivate);
licenseBuyBtn?.addEventListener('click', handleLicenseBuy);
licenseDeactivateBtn?.addEventListener('click', handleLicenseDeactivate);
licenseModal?.addEventListener('click', (e) => {
  if (e.target === licenseModal && isAppLicensed()) closeLicenseModal();
});
historyCloseBtn.addEventListener('click', closeHistoryModal);
historyTabSessionsBtn?.addEventListener('click', () => setHistoryModalTab('sessions'));
historyTabReportBtn?.addEventListener('click', () => setHistoryModalTab('report'));
historyTabArchiveBtn?.addEventListener('click', () => setHistoryModalTab('archive'));
historyDateToolbar?.addEventListener('click', handleHistoryDatePresetClick);
historyDateToolbar?.addEventListener('click', handleHistoryDateIconClick);
historyReportStartInput?.addEventListener('change', handleHistoryDateChange);
historyReportEndInput?.addEventListener('change', handleHistoryDateChange);
historyReportSessionTrigger?.addEventListener('click', handleHistoryReportSessionTriggerClick);
historyReportSessionMenu?.addEventListener('click', handleHistoryReportSessionOptionClick);
historyExportInvoiceBtn?.addEventListener('click', handleExportInvoicePdf);
historyExportPdfBtn?.addEventListener('click', handleExportEarningsReportPdf);
historyExportCsvBtn?.addEventListener('click', handleExportHistoryCsv);
analyticsCloseBtn?.addEventListener('click', closeAnalyticsModal);
analyticsModal?.addEventListener('click', (e) => {
  if (e.target === analyticsModal) closeAnalyticsModal();
});
analyticsModal?.querySelector('.analytics-range-presets')?.addEventListener('click', handleAnalyticsPresetClick);
analyticsRangeStartInput?.addEventListener('change', handleAnalyticsCustomDateChange);
analyticsRangeEndInput?.addEventListener('change', handleAnalyticsCustomDateChange);
analyticsSessionTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  openAnalyticsSessionMenu();
});
analyticsSessionMenu?.addEventListener('click', (event) => {
  const option = event.target.closest('[data-analytics-session-filter]');
  if (!option) return;
  analyticsSessionFilter = option.getAttribute('data-analytics-session-filter') ?? '';
  closeAnalyticsSessionMenu();
  syncAnalyticsSessionFilterLabel();
  renderAnalyticsModal();
});
analyticsDailyMetricSelect?.addEventListener('change', () => {
  analyticsDailyMetric = analyticsDailyMetricSelect.value === 'time' ? 'time' : 'tasks';
  renderAnalyticsModal();
});
analyticsSessionMetricSelect?.addEventListener('change', () => {
  analyticsSessionMetric = analyticsSessionMetricSelect.value === 'time' ? 'time' : 'tasks';
  renderAnalyticsModal();
});
analyticsCompletedGroupingSelect?.addEventListener('change', () => {
  analyticsCompletedGrouping = analyticsCompletedGroupingSelect.value === 'session' ? 'session' : 'none';
  renderAnalyticsModal();
});
historyList.addEventListener('click', handleHistoryListClick);
historyArchiveList?.addEventListener('click', handleArchiveListClick);
historyList.addEventListener('change', handleHistoryEntryDateInput);
historyList.addEventListener('blur', handleHistoryDurationInput, true);
historyList.addEventListener('keydown', handleHistoryDurationInput, true);
templatesCloseBtn.addEventListener('click', closeTemplatesModal);
templatesModalBody.addEventListener('click', handleTemplatesModalClick);
templatesModal.addEventListener('click', (e) => {
  if (e.target === templatesModal) closeTemplatesModal();
});
labsCloseBtn?.addEventListener('click', closeLabsModal);
labsModal?.addEventListener('click', (e) => {
  if (e.target === labsModal) closeLabsModal();
  else handleLabsModalClick(e);
});
labsModal?.addEventListener('focusout', (event) => {
  if (event.target.matches?.('[data-schedule-api-url]')) commitScheduleApiUrl(event.target.value);
  if (event.target.matches?.('[data-schedule-api-token]')) commitScheduleApiToken(event.target);
});
labsModal?.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const field = event.target.closest?.('[data-schedule-api-url], [data-schedule-api-token]');
  if (!field) return;
  event.preventDefault();
  event.stopPropagation();
  if (field.matches('[data-schedule-api-url]')) commitScheduleApiUrl(field.value);
  if (field.matches('[data-schedule-api-token]')) commitScheduleApiToken(field);
});
pomodoroCloseBtn?.addEventListener('click', closePomodoroModal);
pomodoroModal?.addEventListener('click', (event) => {
  if (event.target === pomodoroModal) {
    closePomodoroModal();
    return;
  }
  const breakMode = event.target.closest('[data-pomodoro-break-mode]');
  if (!breakMode || !pomodoroModal.contains(breakMode)) return;
  setPomodoroBreakPausesTask(breakMode.dataset.pomodoroBreakMode !== 'spend');
});
pomodoroModal?.addEventListener('focusout', (event) => {
  const input = event.target.closest('[data-pomodoro-field]');
  if (!input || !pomodoroModal.contains(input)) return;
  commitPomodoroField(input);
});
pomodoroModal?.addEventListener('keydown', (event) => {
  const input = event.target.closest('[data-pomodoro-field]');
  if (!input) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    input.blur();
  }
});
saveTemplateConfirmBtn.addEventListener('click', confirmSaveTemplateModal);
saveTemplateCancelBtn.addEventListener('click', closeSaveTemplateModal);
saveTemplateModal.addEventListener('click', (e) => {
  if (e.target === saveTemplateModal) closeSaveTemplateModal();
});
createSessionFilterConfirmBtn?.addEventListener('click', confirmCreateSessionFilterModal);
createSessionFilterDeleteBtn?.addEventListener('click', openDeleteSessionFilterModal);
createSessionFilterCancelBtn?.addEventListener('click', closeCreateSessionFilterModal);
createSessionFilterModal?.addEventListener('click', (e) => {
  if (e.target === createSessionFilterModal) closeCreateSessionFilterModal();
});
createSessionFilterTypeOptions?.addEventListener('click', handleCreateSessionFilterTypeClick);
createSessionFilterSessionList?.addEventListener('click', handleCreateSessionFilterSessionListClick);
createSessionFilterNameInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') confirmCreateSessionFilterModal();
  if (e.key === 'Escape') closeCreateSessionFilterModal();
});
createSessionFilterPhraseInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') confirmCreateSessionFilterModal();
  if (e.key === 'Escape') closeCreateSessionFilterModal();
});
deleteSessionFilterConfirmBtn?.addEventListener('click', confirmDeleteSessionFilterModal);
deleteSessionFilterCancelBtn?.addEventListener('click', closeDeleteSessionFilterModal);
deleteSessionFilterModal?.addEventListener('click', (e) => {
  if (e.target === deleteSessionFilterModal) closeDeleteSessionFilterModal();
});
plannedSessionsCollapseAllBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleCollapseExpandAllSessions();
});
saveTemplateNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') confirmSaveTemplateModal();
  if (e.key === 'Escape') closeSaveTemplateModal();
});
templateAutocomplete.addEventListener('click', handleTemplateAutocompleteClick);
dataBackupNowBtn.addEventListener('click', handleBackupNow);
dataRestoreBtn.addEventListener('click', handleRestoreFromBackup);
dataOpenFolderBtn.addEventListener('click', handleOpenBackupFolder);
shortcutsModal.addEventListener('click', (e) => {
  if (e.target === shortcutsModal) closeShortcutsModal();
});
dataModal.addEventListener('click', (e) => {
  if (e.target === dataModal) closeDataModal();
});
sessionList.addEventListener('click', (event) => {
  const back = event.target.closest('[data-queue-back]');
  if (back) {
    event.stopPropagation();
    moveQueueSessionBack(back.dataset.queueBack);
    return;
  }
  const clear = event.target.closest('[data-queue-clear]');
  if (!clear) return;
  event.stopPropagation();
  openClearSessionModal(clear.dataset.queueClear);
});
clearSessionAllBtn.addEventListener('click', clearAllSessionTasks);
clearSessionCompletedBtn.addEventListener('click', clearCompletedSessionTasks);
clearSessionCancelBtn.addEventListener('click', closeClearSessionModal);
clearSessionModal.addEventListener('click', (e) => {
  if (e.target === clearSessionModal) closeClearSessionModal();
});

tutorialDoneBtn.addEventListener('click', stopTutorial);
tutorialSkipBtn?.addEventListener('click', advanceTutorial);

archiveSessionConfirmBtn.addEventListener('click', confirmArchivePlannedSession);
archiveSessionDeleteBtn.addEventListener('click', openDeletePlannedSessionForeverFromArchiveModal);
archiveSessionCancelBtn.addEventListener('click', closeArchiveSessionModal);
archiveSessionModal.addEventListener('click', (e) => {
  if (e.target === archiveSessionModal) closeArchiveSessionModal();
});
deleteSessionForeverConfirmBtn.addEventListener('click', confirmDeleteSessionForever);
deleteSessionForeverCancelBtn.addEventListener('click', closeDeleteSessionForeverModal);
deleteSessionForeverModal.addEventListener('click', (e) => {
  if (e.target === deleteSessionForeverModal) closeDeleteSessionForeverModal();
});
deleteHistoryConfirmBtn.addEventListener('click', confirmDeleteHistoryEntry);
deleteHistoryCancelBtn.addEventListener('click', closeDeleteHistoryModal);
deleteHistoryModal.addEventListener('click', (e) => {
  if (e.target === deleteHistoryModal) closeDeleteHistoryModal();
});
sprintScheduleConfirmBtn?.addEventListener('click', applySprintLimitAndStart);
sprintScheduleSchedulerBtn?.addEventListener('click', openSchedulerForSprintLimits);
sprintScheduleLimitInput?.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  applySprintLimitAndStart();
});
sprintScheduleCancelBtn?.addEventListener('click', closeSprintScheduleModal);
sprintScheduleModal?.addEventListener('click', (e) => {
  if (e.target === sprintScheduleModal) closeSprintScheduleModal();
});
appAlertOkBtn.addEventListener('click', closeAppAlert);
appAlertModal.addEventListener('click', (e) => {
  if (e.target === appAlertModal) closeAppAlert();
});
whatsNewPrevBtn.addEventListener('click', goWhatsNewPrev);
whatsNewNextBtn.addEventListener('click', goWhatsNewNext);
whatsNewDoneBtn.addEventListener('click', closeWhatsNewModal);
whatsNewBrowseBtn?.addEventListener('click', showWhatsNewHistory);
whatsNewHistoryList?.addEventListener('click', handleWhatsNewHistoryItemClick);
whatsNewModal.addEventListener('click', (e) => {
  if (e.target === whatsNewModal) closeWhatsNewModal();
});
window.slashIt.onFlushTimerProgress(() => {
  const pending = state.isRunning
    ? persist({ skipUndoCheckpoint: true })
    : Promise.resolve();
  Promise.resolve(pending).finally(() => window.slashIt.notifyTimerProgressFlushed());
});
window.slashIt.onOpenWhatsNew(() => openWhatsNewModal());
window.slashIt.onAppUndo?.(() => performAppUndo());
window.slashIt.onAppRedo?.(() => performAppRedo());
window.slashIt.onDesignSprintShortcut(() => handleDesignSprintShortcut());
window.slashIt.onDesignSprintSchedulerShortcut(() => handleDesignSprintSchedulerShortcut());
window.slashIt.onDesignSprintPauseShortcut(() => handleDesignSprintPauseShortcut());
window.slashIt.onDesignSprintTaskShortcut((direction) => handleDesignSprintTaskShortcut(direction));
window.slashIt.onDesignSprintFullscreenShortcut(() => handleDesignSprintFullscreenShortcut());
window.slashIt.onDesignSprintDashboardShortcut(() => handleDesignSprintDashboardShortcut());
window.slashIt.onDesignSprintCompleteShortcut(() => handleDesignSprintCompleteShortcut());
window.slashIt.onUpdateInstallPending(() => {
  if (!whatsNewModal.classList.contains('hidden')) {
    dismissWhatsNewModalWithoutSaving();
  }
});

billableToggleBtn.addEventListener('click', () => {
  const session = getBillableModalTarget();
  if (!session) return;
  if (session.hourlyRateEnabled) {
    commitBillableRateFromInput();
  }
  session.hourlyRateEnabled = !session.hourlyRateEnabled;
  if (session.hourlyRateEnabled) applyProfileBillableDefaults(session);
  updateBillableModalUI(session);
  if (session.hourlyRateEnabled) {
    requestAnimationFrame(() => {
      billableRateInput.focus();
      billableRateInput.select();
    });
  }
});

billableRoundOptions.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-option');
  if (!btn) return;
  const value = btn.dataset.roundMinutes;
  setBillableRoundMinutes(value === '' ? null : Number(value));
});

billableRoundScopeOptions.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-scope-option');
  if (!btn) return;
  setBillableRoundScope(btn.dataset.roundScope);
});

billableDoneBtn.addEventListener('click', saveBillableModal);
billableCancelBtn.addEventListener('click', () => closeBillableModal(true));
billableModal.addEventListener('click', (e) => {
  if (e.target === billableModal) closeBillableModal(true);
});

sessionWindowDoneBtn.addEventListener('click', saveSessionWindowModal);
sessionWindowClearBtn.addEventListener('click', clearSessionWindowModal);
sessionWindowCancelBtn.addEventListener('click', closeSessionWindowModal);
sessionWindowModal.addEventListener('click', (e) => {
  if (e.target === sessionWindowModal) closeSessionWindowModal();
});
sessionWindowStartInput.addEventListener('input', updateSessionWindowFit);
sessionWindowEndInput.addEventListener('input', updateSessionWindowFit);
sessionWindowStartInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    saveSessionWindowModal();
  }
});
sessionWindowEndInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    saveSessionWindowModal();
  }
});
setupGanttInteractions();
billableRateInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    saveBillableModal();
  }
});

completeTaskConfirmBtn.addEventListener('click', confirmCompleteTaskModal);
completeTaskCancelBtn.addEventListener('click', closeCompleteTaskModal);
completeTaskModal.addEventListener('click', (e) => {
  if (e.target === completeTaskModal) closeCompleteTaskModal();
});
completeTaskDurationInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    confirmCompleteTaskModal();
  }
});

taskDetailDoneBtn.addEventListener('click', () => closeTaskDetailModal());
taskDetailModal.addEventListener('click', (e) => {
  if (e.target === taskDetailModal) closeTaskDetailModal();
});
taskDetailBillableBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  handleTaskDetailBillableClick();
});
taskDetailBillableRoundOptions?.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-option');
  if (!btn) return;
  const value = btn.dataset.roundMinutes;
  setTaskDetailBillableRoundMinutes(value === '' ? null : Number(value));
});
taskDetailBillableRoundScopeOptions?.addEventListener('click', (e) => {
  const btn = e.target.closest('.billable-round-scope-option');
  if (!btn) return;
  setTaskDetailBillableRoundScope(btn.dataset.roundScope);
});
taskDetailBillableRateInput?.addEventListener('change', () => {
  const target = getTaskDetailTarget();
  if (!target) return;
  applyTaskDetailBillableChanges(target.listId, target.task);
  persist();
});
taskDetailMenuBtn.addEventListener('click', handleTaskDetailMenuBtnClick);
taskDetailOverflowMenu.addEventListener('click', (e) => e.stopPropagation());
taskDetailMoveTrigger.addEventListener('click', handleTaskDetailMoveTriggerClick);
taskDetailMoveMenu.addEventListener('click', handleTaskDetailMoveOptionClick);
taskDetailTemplateTrigger.addEventListener('click', handleTaskDetailTemplateTriggerClick);
taskDetailTemplateMenu.addEventListener('click', handleTaskDetailTemplateOptionClick);
wireTaskDetailTextInput(taskDetailNameInput);
wireTaskDetailTextInput(taskDetailLimitInput);
wireTaskDetailTextInput(taskDetailBillableRateInput);
wireTaskDetailTextInput(taskDetailNotesInput);
taskDetailNotesInput.addEventListener('input', scheduleTaskDetailLinkPreviews);
let subtaskDragId = null;

function clearSubtaskDropIndicator() {
  taskDetailSubtasksList?.querySelector('.task-detail-subtask-drop')?.remove();
}

function subtaskInsertIndex(clientY) {
  const rows = [...taskDetailSubtasksList.querySelectorAll(':scope > .task-detail-subtask')];
  for (let i = 0; i < rows.length; i += 1) {
    const rect = rows[i].getBoundingClientRect();
    if (clientY < rect.top + rect.height / 2) return i;
  }
  return rows.length;
}

function showSubtaskDropIndicator(clientY) {
  const rows = [...taskDetailSubtasksList.querySelectorAll(':scope > .task-detail-subtask')];
  const insertAt = subtaskInsertIndex(clientY);
  let top = 0;
  if (rows.length && insertAt >= rows.length) {
    const last = rows[rows.length - 1];
    top = last.offsetTop + last.offsetHeight + 2;
  } else if (rows[insertAt]) {
    top = rows[insertAt].offsetTop - 2;
  }
  let indicator = taskDetailSubtasksList.querySelector('.task-detail-subtask-drop');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'task-detail-subtask-drop';
    indicator.setAttribute('aria-hidden', 'true');
    taskDetailSubtasksList.appendChild(indicator);
  }
  indicator.style.top = `${top}px`;
}

function removeTaskDetailSubtask(task, id) {
  task.subtasks = (task.subtasks || []).filter((subtask) => subtask.id !== id);
  commitTaskSubtasks(task);
  renderTaskDetailSubtasks(task);
}

taskDetailSubtasksList?.addEventListener('click', (event) => {
  const more = event.target.closest('.task-detail-subtask-more');
  if (more && taskDetailSubtasksList.contains(more)) {
    event.stopPropagation();
    openTaskDetailSubtaskMenu(more);
    return;
  }
  const remove = event.target.closest('[data-subtask-delete]');
  if (remove && taskDetailSubtasksList.contains(remove)) {
    const id = remove.closest('[data-subtask-id]')?.dataset.subtaskId;
    const task = getTaskDetailTarget()?.task;
    if (!task || !id) return;
    removeTaskDetailSubtask(task, id);
    return;
  }
  const check = event.target.closest('.task-detail-subtask-check');
  if (!check || !taskDetailSubtasksList.contains(check)) return;
  const id = check.closest('[data-subtask-id]')?.dataset.subtaskId;
  const task = getTaskDetailTarget()?.task;
  const item = task?.subtasks?.find((subtask) => subtask.id === id);
  if (!item || !String(item.text || '').trim()) return;
  item.done = !item.done;
  moveSubtaskForDoneState(task, item);
  commitTaskSubtasks(task);
  renderTaskDetailSubtasks(task);
});
taskDetailSubtasksList?.addEventListener('focusout', (event) => {
  if (subtaskEnterAdvance) return;
  const input = event.target.closest?.('.task-detail-subtask-name');
  if (!input || !taskDetailSubtasksList.contains(input)) return;
  const id = input.closest('[data-subtask-id]')?.dataset.subtaskId;
  const task = getTaskDetailTarget()?.task;
  const item = task?.subtasks?.find((subtask) => subtask.id === id);
  if (!item) return;
  const text = input.value.trim();
  if (!text) {
    removeTaskDetailSubtask(task, id);
    return;
  }
  if (text === item.text) return;
  item.text = text;
  commitTaskSubtasks(task);
});
taskDetailSubtasksList?.addEventListener('keydown', (event) => {
  const isEnter = event.key === 'Enter' || event.code === 'NumpadEnter';
  if (!isEnter || !event.target.classList?.contains('task-detail-subtask-name')) return;
  event.preventDefault();
  event.stopPropagation();
  const input = event.target;
  const id = input.closest('[data-subtask-id]')?.dataset.subtaskId;
  const task = getTaskDetailTarget()?.task;
  const item = task?.subtasks?.find((subtask) => subtask.id === id);
  if (!item) return;
  const text = input.value.trim();
  if (!text) return;
  subtaskEnterAdvance = true;
  try {
    if (text !== item.text) item.text = text;
    commitTaskSubtasks(task);
    insertTaskDetailSubtaskAfter(task, id);
  } finally {
    subtaskEnterAdvance = false;
  }
});
taskDetailSubtasksList?.addEventListener('dragstart', (event) => {
  const grip = event.target.closest?.('.task-detail-subtask-grip');
  if (!grip || !taskDetailSubtasksList.contains(grip)) return;
  const row = grip.closest('[data-subtask-id]');
  subtaskDragId = row?.dataset.subtaskId || null;
  if (!subtaskDragId) return;
  row.classList.add('task-detail-subtask--dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', subtaskDragId);
});
taskDetailSubtasksList?.addEventListener('dragover', (event) => {
  if (!subtaskDragId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  showSubtaskDropIndicator(event.clientY);
});
taskDetailSubtasksList?.addEventListener('drop', (event) => {
  if (!subtaskDragId) return;
  event.preventDefault();
  const task = getTaskDetailTarget()?.task;
  const rows = [...taskDetailSubtasksList.querySelectorAll(':scope > .task-detail-subtask')];
  const fromIndex = rows.findIndex((row) => row.dataset.subtaskId === subtaskDragId);
  let insertAt = subtaskInsertIndex(event.clientY);
  clearSubtaskDropIndicator();
  if (!task || fromIndex < 0) return;
  if (fromIndex < insertAt) insertAt -= 1;
  if (fromIndex === insertAt) return;
  const [item] = task.subtasks.splice(fromIndex, 1);
  task.subtasks.splice(insertAt, 0, item);
  commitTaskSubtasks(task);
  renderTaskDetailSubtasks(task);
});
taskDetailSubtasksList?.addEventListener('dragend', () => {
  taskDetailSubtasksList.querySelector('.task-detail-subtask--dragging')?.classList.remove('task-detail-subtask--dragging');
  clearSubtaskDropIndicator();
  subtaskDragId = null;
});
document.addEventListener('click', (event) => {
  if (event.target.closest?.('.task-detail-subtask-more, .task-detail-subtask-menu')) return;
  closeTaskDetailSubtaskMenus();
});
taskDetailSubtaskAdd?.addEventListener('click', () => {
  const task = getTaskDetailTarget()?.task;
  if (!task) return;
  if (!Array.isArray(task.subtasks)) task.subtasks = [];
  const blank = task.subtasks.find((item) => item && !String(item.text || '').trim());
  if (blank) {
    renderTaskDetailSubtasks(task);
    focusTaskDetailSubtask(blank.id);
    return;
  }
  const id = crypto.randomUUID();
  task.subtasks.push({ id, text: '', done: false });
  renderTaskDetailSubtasks(task);
  focusTaskDetailSubtask(id);
});
taskDetailAddAttachmentBtn.addEventListener('click', () => {
  void addTaskDetailAttachments();
});
taskDetailDeleteBtn.addEventListener('click', () => {
  const target = getTaskDetailTarget();
  if (!target) return;
  const { listId, taskIndex } = target;
  closeTaskDetailOverflowMenu();
  closeTaskDetailModal({ save: false });
  void removeTaskWithAttachments(listId, taskIndex);
});
taskDetailDuplicateBtn.addEventListener('click', () => {
  const target = getTaskDetailTarget();
  if (!target) return;
  closeTaskDetailOverflowMenu();
  void (async () => {
    const newIndex = await duplicateTaskWithAttachments(target.listId, target.taskIndex);
    if (Number.isInteger(newIndex)) {
      openTaskDetailModal(target.listId, newIndex);
    }
  })();
});
taskDetailMoveBtn.addEventListener('click', () => {
  const target = getTaskDetailTarget();
  if (!target) return;
  const toList = taskDetailMoveListId;
  if (!toList || toList === target.listId) return;
  applyTaskDetailModalChanges();
  const refreshed = getTaskDetailTarget();
  if (!refreshed) return;
  const fromList = refreshed.listId;
  const fromIndex = refreshed.taskIndex;
  closeTaskDetailModal({ save: false });
  moveTasks([{ list: fromList, index: fromIndex }], toList, getTasksForList(toList).length);
});
taskDetailAddTemplateBtn.addEventListener('click', () => {
  if (!taskDetailTemplateId) return;
  void (async () => {
    const added = await appendTaskToListTemplate(taskDetailTemplateId);
    if (added) {
      showAppAlert('Task added to template.', { title: 'Template updated' });
      populateTaskDetailTemplateSelect();
    }
  })();
});
taskDetailNewTemplateBtn.addEventListener('click', () => {
  const target = getTaskDetailTarget();
  if (!target) return;
  applyTaskDetailModalChanges();
  const refreshed = getTaskDetailTarget();
  if (!refreshed) return;
  openSaveTemplateModal({
    defaultName: refreshed.task.text,
    tasks: [normalizeBraindumpTask(refreshed.task)],
  });
});
taskDetailNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    closeTaskDetailModal();
  }
});

taskContextEditDetailsBtn.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  openTaskDetailModal(listId, taskIndex);
});

taskContextCompleteBtn.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  if (state.selectedTasks.size > 1) {
    completeSelectedTasks();
    return;
  }
  openCompleteTaskModal(listId, taskIndex);
});

taskContextIncompleteBtn?.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  if (state.selectedTasks.size > 1) {
    uncompleteSelectedTasks();
    return;
  }
  uncompleteTaskFromDashboard(listId, taskIndex);
});

taskContextDuplicateBtn.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  duplicateTask(listId, taskIndex);
});

taskContextConvertSessionBtn.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  convertTaskToSession(listId, taskIndex);
});

taskContextDeleteBtn.addEventListener('click', () => {
  if (!taskContextMenuTarget) return;
  const { listId, taskIndex } = taskContextMenuTarget;
  hideTaskContextMenu();
  if (state.selectedTasks.size > 1) {
    removeSelectedTasks();
    return;
  }
  removeTask(listId, taskIndex);
});

sessionContextSaveTemplateBtn.addEventListener('click', () => {
  if (!sessionContextMenuTarget) return;
  const { sessionId } = sessionContextMenuTarget;
  hideSessionContextMenu();
  saveSessionAsTemplateFromContext(sessionId);
});

sessionContextFocusBtn?.addEventListener('click', () => {
  if (!sessionContextMenuTarget) return;
  const { sessionId } = sessionContextMenuTarget;
  hideSessionContextMenu();
  if (sessionFocusId === sessionId) {
    exitSessionFocus();
  } else {
    enterSessionFocus(sessionId);
  }
});

sessionContextPinBtn?.addEventListener('click', () => {
  if (!sessionContextMenuTarget) return;
  const { sessionId } = sessionContextMenuTarget;
  hideSessionContextMenu();
  toggleSessionPin(sessionId);
});

sessionContextSaveLaterBtn?.addEventListener('click', () => {
  if (!sessionContextMenuTarget) return;
  const { sessionId } = sessionContextMenuTarget;
  const session = getPlannedSession(sessionId);
  hideSessionContextMenu();
  setSessionSavedForLater(sessionId, !isSessionSavedForLater(session));
});

plannedSessionsSavedBtn?.addEventListener('click', () => {
  setSavedForLaterView(!savedForLaterView);
});

plannedSessionsFilterBtn?.addEventListener('click', handlePlannedSessionsFilterTriggerClick);
plannedSessionsFilterMenu?.addEventListener('click', handlePlannedSessionsFilterOptionClick);

document.addEventListener('click', (e) => {
  if (!taskContextMenu.classList.contains('hidden')
    && !taskContextMenu.contains(e.target)) {
    hideTaskContextMenu();
  }
  if (!sessionContextMenu.classList.contains('hidden')
    && !sessionContextMenu.contains(e.target)) {
    hideSessionContextMenu();
  }
  if (!templateAutocomplete.classList.contains('hidden')
    && !templateAutocomplete.contains(e.target)
    && !e.target.closest('.session-add-task-input')) {
    hideTemplateAutocomplete();
  }
  if (!settingsMenu.classList.contains('hidden')
    && !settingsMenu.contains(e.target)
    && !settingsMenuAnchors().some((btn) => btn.contains(e.target))) {
    hideSettingsMenu();
  }
  if (state.mode === 'edit'
    && !e.target.closest('.task-item')
    && !e.target.closest('#task-context-menu')
    && !e.target.closest('#session-context-menu')
    && e.target.closest('#edit-view')) {
    clearSelection();
  }
});

document.addEventListener('keydown', (e) => {
  if (sideEventHelpModal && !sideEventHelpModal.classList.contains('hidden')) {
    if (e.key === 'Escape' || e.key === 'Enter') {
      e.preventDefault();
      closeSideEventHelp();
    }
    return;
  }
  if (sprintScheduleModal && !sprintScheduleModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSprintScheduleModal();
    }
    return;
  }
  if (!appAlertModal.classList.contains('hidden')) {
    if (e.key === 'Escape' || e.key === 'Enter') {
      e.preventDefault();
      closeAppAlert();
    }
    return;
  }
  if (isShortcutRecording()) return;

  if (e.key === 'Escape') {
    if (ganttSideMenu && !ganttSideMenu.classList.contains('hidden')) {
      e.preventDefault();
      hideSideEventMenu();
      return;
    }
    if (newSessionMenu && !newSessionMenu.classList.contains('hidden')) {
      e.preventDefault();
      hideNewSessionMenu();
      return;
    }
    if (isEarlyFinishModalOpen()) {
      e.preventDefault();
      return;
    }
    if (isOnboardingOpen()) {
      e.preventDefault();
      if (onboardingStepIndex > 0) backOnboarding();
      else if (onboardingCanDismiss()) closeOnboarding();
      return;
    }
    hideAllContextMenus();
    hideTemplateAutocomplete();
    if (!taskDetailModal.classList.contains('hidden')) {
      if (taskDetailOverflowMenuOpen || taskDetailMoveMenuOpen || taskDetailTemplateMenuOpen || taskDetailSubtaskMenuIsOpen()) {
        closeAllTaskDetailMenus();
        return;
      }
      closeTaskDetailModal();
      return;
    }
    if (!saveTemplateModal.classList.contains('hidden')) {
      closeSaveTemplateModal();
      return;
    }
    if (!createSessionFilterModal.classList.contains('hidden')) {
      if (deleteSessionFilterModal && !deleteSessionFilterModal.classList.contains('hidden')) {
        closeDeleteSessionFilterModal();
        return;
      }
      closeCreateSessionFilterModal();
      return;
    }
    if (!completeTaskModal.classList.contains('hidden')) {
      closeCompleteTaskModal();
      return;
    }
    if (isDesignSprintShortcutModalOpen()) {
      closeDesignSprintShortcutModal();
      return;
    }
    if (designSprintTimeModal && !designSprintTimeModal.classList.contains('hidden')) {
      if (!designSprintExtendStep?.classList.contains('hidden')) {
        cancelDesignSprintExtendModal();
      } else {
        continueDesignSprintWrapUpModal();
      }
      return;
    }
    if (!templatesModal.classList.contains('hidden')) {
      if (templateEditorState) {
        templateEditorState = null;
        renderTemplatesModal();
        return;
      }
      closeTemplatesModal();
      return;
    }
    if (designSprintTaskMenu && !designSprintTaskMenu.classList.contains('hidden')) {
      closeDesignSprintActionsModal();
      return;
    }
    if (designSprintFullscreenOptionsOpen) {
      closeDesignSprintFullscreenOptions();
      return;
    }
    if (isDesignSprintFullscreen()) {
      exitDesignSprintFullscreen();
      return;
    }
    if (isDesignSprintFocus() && extendPanel && !extendPanel.classList.contains('hidden')) {
      hideExtendPanel();
      return;
    }
    if (labsModal && !labsModal.classList.contains('hidden')) {
      closeLabsModal();
      return;
    }
    if (pomodoroModal && !pomodoroModal.classList.contains('hidden')) {
      closePomodoroModal();
      return;
    }
    if (!shortcutsModal.classList.contains('hidden')) {
      closeShortcutsModal();
      return;
    }
    if (!dataModal.classList.contains('hidden')) {
      closeDataModal();
      return;
    }
    if (!invoiceSettingsModal.classList.contains('hidden')) {
      closeInvoiceSettingsModal();
      return;
    }
    if (!deleteSessionForeverModal.classList.contains('hidden')) {
      closeDeleteSessionForeverModal();
      return;
    }
    if (!deleteHistoryModal.classList.contains('hidden')) {
      closeDeleteHistoryModal();
      return;
    }
    if (historyReportSessionMenuOpen) {
      closeHistoryReportSessionMenu();
      return;
    }
    if (plannedSessionsFilterMenuOpen) {
      closePlannedSessionsFilterMenu();
      return;
    }
    if (isSessionFocusActive()) {
      exitSessionFocus();
      return;
    }
    if (analyticsModal && !analyticsModal.classList.contains('hidden')) {
      if (analyticsSessionMenuOpen) {
        closeAnalyticsSessionMenu();
        return;
      }
      closeAnalyticsModal();
      return;
    }
    if (!historyModal.classList.contains('hidden')) {
      closeHistoryModal();
      return;
    }
    if (isTutorialActive()) {
      e.preventDefault();
      stopTutorial();
      return;
    }
    if (!settingsMenu.classList.contains('hidden')) {
      hideSettingsMenu();
      return;
    }
    if (!archiveSessionModal.classList.contains('hidden')) {
      closeArchiveSessionModal();
      return;
    }
    if (!billableModal.classList.contains('hidden')) {
      closeBillableModal(true);
      return;
    }
    if (!sessionWindowModal.classList.contains('hidden')) {
      closeSessionWindowModal();
      return;
    }
    if (ganttWindowModal && !ganttWindowModal.classList.contains('hidden')) {
      e.preventDefault();
      closeGanttWindowModal({ restoreFocus: true });
      return;
    }
    if (!ganttModal.classList.contains('hidden')) {
      if (ganttCreateDraft) {
        cancelGanttCreateDraft();
        return;
      }
      if (!ganttColorMenu.classList.contains('hidden')) {
        hideGanttColorMenu();
        return;
      }
      if (workspaceScheduleTabActive()) return;
      closeGanttChart();
      return;
    }
    if (!quickStartModal?.classList.contains('hidden')) {
      closeQuickStartModal();
      return;
    }
    if (!whatsNewModal.classList.contains('hidden')) {
      handleWhatsNewEscape();
      return;
    }
    if (!clearSessionModal.classList.contains('hidden')) {
      closeClearSessionModal();
    }
  }

  if (state.mode !== 'edit') return;
  if (!matchesShortcut(e, 'deleteSelected')) return;
  if (isTaskInputFocused()) return;
  if (isTaskDetailModalOpen()) return;
  if (state.selectedTasks.size === 0) return;

  e.preventDefault();
  removeSelectedTasks();
});

document.addEventListener('contextmenu', (e) => {
  const onTask = e.target.closest('.task-item');
  const onSessionHeader = e.target.closest('.planned-session-header');
  if (onTask || onSessionHeader) return;

  if (!taskContextMenu.classList.contains('hidden')) {
    hideTaskContextMenu();
  }
  if (!sessionContextMenu.classList.contains('hidden')) {
    hideSessionContextMenu();
  }
});

backToEditBtn.addEventListener('click', goToDashboardFromSprint);
timerSchedulerBtn?.addEventListener('click', () => {
  if (sprintSchedulerOpen) closeGanttChart();
  else openSchedulerFromFocus();
});
fullscreenTaskToggleBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleFullscreenTaskPanel();
});
timerSizeBtn.addEventListener('click', toggleTimerBarSize);
timerHideBtn.addEventListener('click', hideTimerBar);
pauseBtn.addEventListener('click', toggleTimer);
timerActionsToggle?.addEventListener('click', () => {
  setTimerActionsOpen(!timerBar.classList.contains('timer-actions-open'));
});
timerActionsGroup?.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button || button.disabled || !timerActionsGroup.contains(button)) return;
  setTimerActionsOpen(false);
});
timerDisplay.addEventListener('click', toggleTimerView);

window.slashIt.onFocusPositionChanged(({ x, y }) => {
  state.focusPosition = { x, y };
  state.focusPositionCustomized = true;
  persist();
  if (drawerOpen && state.mode === 'focus') {
    window.slashIt.showSessionDrawer(getDrawerPayload());
  }
});

window.slashIt.onFocusWindowRestoreRequest(() => {
  if (state.mode === 'focus' && state.timerBarSize === 'hidden') {
    restoreTimerBarFromHide();
  }
});
timerTaskZone.addEventListener('mouseenter', handleFocusStackMouseEnter);
timerTaskZone.addEventListener('mouseleave', handleFocusHoverMouseLeave);
timerBar.addEventListener('mouseleave', handleTimerBarMouseLeave);
focusView.addEventListener('mouseleave', handleFocusViewMouseLeave);
window.slashIt.onDrawerPointerEnter(() => {
  clearTimeout(drawerCloseTimer);
});
window.slashIt.onDrawerPointerLeave(() => {
  scheduleCloseSessionDrawer();
});
window.slashIt.onDrawerSelectTask((index) => switchToTask(index));
window.slashIt.onDrawerAddTask((payload) => {
  appendTaskFromTray(payload || {});
});
window.slashIt.onDrawerAddFormOpen((open) => {
  setDrawerAddFormOpen(!!open);
});

sessionDrawerAddTrigger?.addEventListener('click', (e) => {
  e.stopPropagation();
  openFullscreenDrawerAddForm();
});
sessionDrawerAddForm?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    closeFullscreenDrawerAddForm();
    return;
  }
  if (!matchesShortcut(e, 'addTask')) return;
  e.preventDefault();
  e.stopPropagation();
  submitFullscreenDrawerAddTask();
});
sessionDrawerAddForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const binding = getShortcutBinding('addTask');
  const bareEnter = binding
    && binding.key === 'Enter'
    && !binding.command
    && !binding.meta
    && !binding.ctrl
    && !binding.shift
    && !binding.alt;
  if (bareEnter) submitFullscreenDrawerAddTask();
});
completeBtn.addEventListener('click', completeCurrentTask);
skipBtn.addEventListener('click', skipCurrentTask);
restartTaskBtn?.addEventListener('click', restartCurrentTask);
expiredCompleteBtn.addEventListener('click', completeCurrentTask);
expiredRestartBtn?.addEventListener('click', restartCurrentTask);
extendBtn.addEventListener('click', extendTime);
extendConfirmBtn.addEventListener('click', confirmExtend);
extendCancelBtn.addEventListener('click', hideExtendPanel);
extendInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') confirmExtend();
  if (e.key === 'Escape') hideExtendPanel();
});
celebrateBtn.addEventListener('click', launchCelebration);
viewHistoryBtn.addEventListener('click', () => openHistoryModal(state.activeSessionRunId));
resetBtn.addEventListener('click', () => {
  window.slashIt.stopCelebration();
  retainCompletedSchedule(state.sessionTasks.filter((task) => task.completed), true);
  state.sessionTasks = state.sessionTasks.filter((t) => !t.completed);
  restoreTodayScheduleAfterQuickStart();
  resetSessionProgressState();
  resetTaskTimerState();
  showView('edit');
  renderEditView();
  focusSessionAddInput();
  persist();
});

setupListDropZone(sessionList, 'session');
setupListSelectionClear(sessionList);

// Intentional: always start collapsed on load. Expansion is session-only and is not restored from saved data.
function loadExpandedSessionIds(_saved) {
  state.expandedSessionIds = new Set();
}

function loadArchivedPlannedSessionsFromSaved(saved) {
  state.archivedPlannedSessions = Array.isArray(saved.archivedPlannedSessions)
    ? saved.archivedPlannedSessions.map(normalizeArchivedPlannedSession)
    : [];
}

function loadPlannedSessionsFromSaved(saved) {
  if (Array.isArray(saved.plannedSessions) && saved.plannedSessions.length > 0) {
    state.plannedSessions = saved.plannedSessions.map(normalizePlannedSession);
    ensureBraindumpSession();
    normalizePlannedSessionOrder();
    loadExpandedSessionIds(saved);
    return;
  }

  state.plannedSessions = [{
    id: BRAINDUMP_SESSION_ID,
    name: 'Braindump',
    tasks: (saved.braindumpTasks || []).map(normalizeBraindumpTask),
  }];
  normalizePlannedSessionOrder();
  state.expandedSessionIds = new Set();
}

const ONBOARDING_STEPS = [
  { id: 'welcome', title: 'Welcome to SupaSlash', kicker: 'Welcome' },
  { id: 'work', title: 'How you want to work', kicker: '2 of 4' },
  { id: 'you', title: 'You, only if it matters', kicker: '3 of 4' },
  { id: 'session', title: 'First session', kicker: '4 of 4' },
];
const ONBOARDING_DEFAULT_SESSION_NAME = 'First session';
const ONBOARDING_STARTER_TASKS = 3;

const ONBOARDING_FADE_MS = 240;
let onboardingMode = null;
let onboardingStepIndex = 0;
let onboardingDraft = null;
let onboardingFading = false;
let onboardingFadeToken = 0;
let allowOnboardingPreview = false;
let onboardingCompletedNeedsPersist = false;

function installHasBeenUsed(saved) {
  if (!saved || typeof saved !== 'object') return false;
  const tasks = saved.sessionTasks || saved.tasks || [];
  if (tasks.length > 0) return true;
  if (Array.isArray(saved.sessionHistory) && saved.sessionHistory.length > 0) return true;
  if (Array.isArray(saved.archivedPlannedSessions) && saved.archivedPlannedSessions.length > 0) return true;
  if (Array.isArray(saved.listTemplates) && saved.listTemplates.length > 0) return true;
  if (saved.activeSessionRunId) return true;
  const planned = Array.isArray(saved.plannedSessions) ? saved.plannedSessions : [];
  if (planned.some((session) => {
    if (!session) return false;
    if (session.id === BRAINDUMP_SESSION_ID || session.id === CALENDAR_SESSION_ID) {
      return Array.isArray(session.tasks) && session.tasks.length > 0;
    }
    return true;
  })) return true;
  const invoice = saved.invoiceSettings;
  if (invoice && typeof invoice === 'object') {
    if (invoice.name || invoice.businessName || invoice.email || invoice.address || invoice.logoDataUrl || invoice.defaultHourlyRate) {
      return true;
    }
  }
  return false;
}

function isOnboardingOpen() {
  return !!onboardingModal && !onboardingModal.classList.contains('hidden');
}

function onboardingCanDismiss() {
  return onboardingMode === 'settings' || onboardingMode === 'preview';
}

function createOnboardingDraft(mode) {
  if (mode === 'settings') {
    const rateSettings = normalizeQuickStartRateSettings(state.quickStartRateSettings);
    return {
      designSprint: isLabsFeatureEnabled('designSprints'),
      profileSkipped: true,
      name: state.invoiceSettings.name || '',
      billable: !!rateSettings.hourlyRateEnabled,
      rate: rateSettings.hourlyRate,
    };
  }
  return {
    designSprint: true,
    profileSkipped: true,
    name: '',
    billable: false,
    rate: null,
  };
}

function syncOnboardingSwitch(button, on, onLabel, offLabel) {
  if (!button) return;
  button.classList.toggle('labs-feature-toggle', true);
  button.setAttribute('aria-checked', on ? 'true' : 'false');
  button.textContent = on ? onLabel : offLabel;
}

function syncOnboardingSprintControl() {
  syncOnboardingSwitch(onboardingSprintBtn, !!onboardingDraft?.designSprint, 'On', 'Off');
}

function syncOnboardingBillableControl() {
  const on = !!onboardingDraft?.billable;
  syncOnboardingSwitch(onboardingBillableBtn, on, 'On', 'Off');
  onboardingRateRow?.classList.toggle('hidden', !on);
}

function syncOnboardingTimeFields() {
  const show = !!onboardingDraft?.designSprint;
  onboardingTimeHint?.classList.toggle('hidden', !show);
  onboardingTaskList?.querySelectorAll('.template-editor-task-limit').forEach((input) => {
    input.classList.toggle('hidden', !show);
  });
}

function onboardingTaskRowMarkup() {
  const showTime = !!onboardingDraft?.designSprint;
  return `
    <div class="template-editor-row" data-task-row>
      <input class="template-editor-input template-editor-task-text" type="text" value="" placeholder="Task" autocomplete="off" />
      <input class="template-editor-input template-editor-limit template-editor-task-limit${showTime ? '' : ' hidden'}" type="text" value="" placeholder="20m" autocomplete="off" />
      <button type="button" class="template-row-btn template-row-btn--danger" data-onboarding-remove-task aria-label="Remove task">×</button>
    </div>
  `;
}

function resetOnboardingTaskList() {
  if (!onboardingTaskList) return;
  onboardingTaskList.innerHTML = Array.from({ length: ONBOARDING_STARTER_TASKS }, () => onboardingTaskRowMarkup()).join('');
}

function appendOnboardingTaskRow({ focus = true } = {}) {
  if (!onboardingTaskList) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = onboardingTaskRowMarkup().trim();
  const row = wrapper.firstElementChild;
  onboardingTaskList.appendChild(row);
  if (focus) row.querySelector('.template-editor-task-text')?.focus();
  updateOnboardingStartEnabled();
}

function collectOnboardingTasks() {
  if (!onboardingTaskList) return [];
  return [...onboardingTaskList.querySelectorAll('[data-task-row]')].map((row) => {
    const text = row.querySelector('.template-editor-task-text')?.value || '';
    const limitValue = onboardingDraft?.designSprint
      ? (row.querySelector('.template-editor-task-limit')?.value || '')
      : '';
    const parsed = parseTaskInput(text, limitValue);
    return { text: parsed.text, limitMs: parsed.limitMs };
  }).filter((task) => task.text);
}

function updateOnboardingStartEnabled() {
  if (!onboardingNextBtn) return;
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step || step.id !== 'session') {
    onboardingNextBtn.disabled = false;
    return;
  }
  onboardingNextBtn.disabled = collectOnboardingTasks().length === 0;
}

function fillOnboardingForm() {
  if (onboardingNameInput) onboardingNameInput.value = onboardingDraft?.name || '';
  if (onboardingRateInput) onboardingRateInput.value = formatHourlyRateField(onboardingDraft?.rate);
  if (onboardingSessionNameInput) onboardingSessionNameInput.value = '';
  resetOnboardingTaskList();
  syncOnboardingSprintControl();
  syncOnboardingBillableControl();
}

function onboardingStepElement(stepId) {
  if (stepId === 'welcome') return onboardingStepWelcome;
  if (stepId === 'work') return onboardingStepWork;
  if (stepId === 'you') return onboardingStepYou;
  if (stepId === 'session') return onboardingStepSession;
  return null;
}

function paintOnboardingStep(step, { focus = true } = {}) {
  if (onboardingKicker) onboardingKicker.textContent = step.kicker;
  if (onboardingTitle) onboardingTitle.textContent = step.title;
  onboardingStepWelcome?.classList.toggle('hidden', step.id !== 'welcome');
  onboardingStepWork?.classList.toggle('hidden', step.id !== 'work');
  onboardingStepYou?.classList.toggle('hidden', step.id !== 'you');
  onboardingStepSession?.classList.toggle('hidden', step.id !== 'session');
  onboardingBackBtn?.classList.toggle('hidden', onboardingStepIndex === 0);
  onboardingSkipBtn?.classList.toggle('hidden', step.id === 'session');
  onboardingDismissBtn?.classList.toggle('hidden', !onboardingCanDismiss());
  if (onboardingNextBtn) {
    if (step.id === 'session') onboardingNextBtn.textContent = 'Start Session';
    else if (step.id === 'welcome') onboardingNextBtn.textContent = "Let's go";
    else onboardingNextBtn.textContent = 'Continue';
  }
  if (step.id === 'session') syncOnboardingTimeFields();
  updateOnboardingStartEnabled();
  if (focus) requestAnimationFrame(() => focusOnboardingStep());
}

function finishOnboardingFade(token) {
  if (token !== onboardingFadeToken) return;
  onboardingFading = false;
  onboardingModal?.querySelector('.onboarding-card')?.classList.remove('is-fading');
  onboardingStage?.classList.remove('is-animating');
  if (onboardingStage) onboardingStage.style.height = '';
  onboardingModal?.querySelectorAll('.onboarding-step').forEach((stepEl) => {
    stepEl.classList.remove('onboarding-step--out', 'onboarding-step--in');
  });
  focusOnboardingStep();
}

function renderOnboardingStep({ animate = true } = {}) {
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step || !onboardingModal) return;

  const nextEl = onboardingStepElement(step.id);
  const currentEl = onboardingModal.querySelector('.onboarding-step:not(.hidden)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canFade = animate
    && !reduceMotion
    && isOnboardingOpen()
    && currentEl
    && nextEl
    && currentEl !== nextEl;

  if (!canFade) {
    onboardingFadeToken += 1;
    onboardingFading = false;
    finishOnboardingFade(onboardingFadeToken);
    paintOnboardingStep(step);
    return;
  }

  const token = ++onboardingFadeToken;
  onboardingFading = true;
  const card = onboardingModal.querySelector('.onboarding-card');
  card?.classList.add('is-fading');
  currentEl.classList.add('onboarding-step--out');

  window.setTimeout(() => {
    if (token !== onboardingFadeToken) return;
    currentEl.classList.add('hidden');
    currentEl.classList.remove('onboarding-step--out');
    nextEl.classList.add('onboarding-step--in');
    paintOnboardingStep(step, { focus: false });

    requestAnimationFrame(() => {
      if (token !== onboardingFadeToken) return;
      nextEl.classList.remove('onboarding-step--in');
      card?.classList.remove('is-fading');
    });

    window.setTimeout(() => finishOnboardingFade(token), ONBOARDING_FADE_MS + 40);
  }, ONBOARDING_FADE_MS);
}

function focusOnboardingStep() {
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step) return;
  if (step.id === 'welcome' || step.id === 'work') onboardingNextBtn?.focus();
  else if (step.id === 'you') onboardingNameInput?.focus();
  else onboardingTaskList?.querySelector('.template-editor-task-text')?.focus();
}

function mountOnboardingVisuals() {
  onboardingModal?.querySelectorAll('.onboarding-visual').forEach((figure) => {
    if (figure.dataset.visualReady === 'true') return;
    figure.dataset.visualReady = 'true';
    const img = figure.querySelector('.onboarding-visual-img');
    const placeholder = figure.querySelector('.onboarding-visual-placeholder');
    if (!img) return;
    const showImage = () => {
      if (!img.naturalWidth) return;
      img.classList.remove('hidden');
      placeholder?.classList.add('hidden');
    };
    const showPlaceholder = () => {
      img.classList.add('hidden');
      placeholder?.classList.remove('hidden');
    };
    img.addEventListener('load', showImage);
    img.addEventListener('error', showPlaceholder);
    if (img.complete) {
      if (img.naturalWidth > 0) showImage();
      else showPlaceholder();
    }
  });
}

function openOnboarding(mode) {
  if (!onboardingModal) return;
  if (state.mode !== 'edit') backToEdit();
  if (isTutorialActive()) stopTutorial();
  if (whatsNewModal && !whatsNewModal.classList.contains('hidden')) {
    dismissWhatsNewModalWithoutSaving();
  }
  hideSettingsMenu();
  onboardingMode = mode;
  onboardingStepIndex = 0;
  onboardingDraft = createOnboardingDraft(mode);
  fillOnboardingForm();
  mountOnboardingVisuals();
  onboardingModal.classList.remove('hidden');
  renderOnboardingStep({ animate: false });
  onboardingModal.setAttribute('aria-hidden', 'false');
}

function closeOnboarding() {
  if (!onboardingModal) return;
  onboardingFadeToken += 1;
  onboardingFading = false;
  finishOnboardingFade(onboardingFadeToken);
  onboardingModal.classList.add('hidden');
  onboardingModal.setAttribute('aria-hidden', 'true');
  onboardingMode = null;
}

function maybeOpenFirstRunOnboarding() {
  if (isInitializing || state.onboardingCompleted || !isAppLicensed()) return;
  if (licenseModal && !licenseModal.classList.contains('hidden')) return;
  if (isOnboardingOpen()) return;
  openOnboarding('first-run');
}

function toggleOnboardingSprint() {
  if (!onboardingDraft) return;
  onboardingDraft.designSprint = !onboardingDraft.designSprint;
  syncOnboardingSprintControl();
  syncOnboardingTimeFields();
}

function toggleOnboardingBillable() {
  if (!onboardingDraft) return;
  onboardingDraft.billable = !onboardingDraft.billable;
  syncOnboardingBillableControl();
  if (onboardingDraft.billable) onboardingRateInput?.focus();
}

function rememberOnboardingProfile() {
  if (!onboardingDraft) return false;
  const billable = !!onboardingDraft.billable;
  const rate = parseHourlyRate(onboardingRateInput?.value);
  if (billable && !(rate > 0)) {
    showAppAlert('Enter an hourly rate, or turn billable off.', { title: 'Hourly rate' });
    onboardingRateInput?.focus();
    return false;
  }
  onboardingDraft.profileSkipped = false;
  onboardingDraft.name = (onboardingNameInput?.value || '').trim();
  onboardingDraft.billable = billable;
  onboardingDraft.rate = billable ? rate : null;
  return true;
}

function advanceOnboarding() {
  if (onboardingFading) return;
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step) return;
  if (step.id === 'you' && !rememberOnboardingProfile()) return;
  if (step.id === 'session') {
    startOnboardingSession();
    return;
  }
  onboardingStepIndex += 1;
  renderOnboardingStep();
}

function skipOnboardingStep() {
  if (onboardingFading) return;
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step || step.id === 'session') return;
  if (step.id === 'you' && onboardingDraft) onboardingDraft.profileSkipped = true;
  onboardingStepIndex += 1;
  renderOnboardingStep();
}

function backOnboarding() {
  if (onboardingFading || onboardingStepIndex === 0) return;
  onboardingStepIndex -= 1;
  renderOnboardingStep();
}

function handleOnboardingTaskListClick(event) {
  const removeBtn = event.target.closest('[data-onboarding-remove-task]');
  if (!removeBtn || !onboardingTaskList) return;
  const row = removeBtn.closest('[data-task-row]');
  if (!row) return;
  const rows = onboardingTaskList.querySelectorAll('[data-task-row]');
  if (rows.length <= 1) {
    const textInput = row.querySelector('.template-editor-task-text');
    const limitInput = row.querySelector('.template-editor-task-limit');
    if (textInput) textInput.value = '';
    if (limitInput) limitInput.value = '';
    updateOnboardingStartEnabled();
    textInput?.focus();
    return;
  }
  row.remove();
  updateOnboardingStartEnabled();
}

function handleOnboardingFieldKeydown(event) {
  if (event.key !== 'Enter' && event.code !== 'NumpadEnter') return;
  const step = ONBOARDING_STEPS[onboardingStepIndex];
  if (!step || step.id !== 'session') return;
  const target = event.target;
  if (!target.matches?.('.template-editor-task-text, .template-editor-task-limit, #onboarding-session-name')) return;

  event.preventDefault();
  if (event.shiftKey) {
    if (!onboardingNextBtn?.disabled) startOnboardingSession();
    return;
  }

  if (target.id === 'onboarding-session-name') {
    onboardingTaskList?.querySelector('.template-editor-task-text')?.focus();
    return;
  }

  const row = target.closest('[data-task-row]');
  const next = row?.nextElementSibling;
  if (next) {
    next.querySelector('.template-editor-task-text')?.focus();
    return;
  }
  const text = row?.querySelector('.template-editor-task-text')?.value?.trim();
  if (text) appendOnboardingTaskRow({ focus: true });
}

function applyOnboardingWorkStyle(enabled) {
  state.labsFeatures = {
    ...normalizeLabsFeatures(state.labsFeatures),
    designSprints: !!enabled,
  };
  writeLabsFeaturesToStorage(state.labsFeatures);
  state.designSprintEnabled = !!enabled;
  if (!enabled) {
    state.designSprintFullscreen = false;
    state.designSprintMode = false;
  }
  updateDesignSprintToggleVisibility();
  updateDesignSprintToggleUi();
  updateQuickStartDesignSprintUi();
}

function startOnboardingSession() {
  const tasks = collectOnboardingTasks();
  if (tasks.length === 0) return;

  const asDesignSprint = !!onboardingDraft?.designSprint;
  if (asDesignSprint) {
    const missing = tasks.filter((task) => !task.limitMs || task.limitMs <= 0);
    if (missing.length > 0) {
      showAppAlert('Add a time on every task before starting a Sprint.', { title: 'Sprint' });
      return;
    }
  }

  applyOnboardingWorkStyle(asDesignSprint);

  const profileSkipped = onboardingDraft?.profileSkipped !== false;
  if (!profileSkipped) {
    state.invoiceSettings = normalizeInvoiceSettings({
      ...state.invoiceSettings,
      name: onboardingDraft.name || '',
    });
    state.quickStartRateSettings = normalizeQuickStartRateSettings({
      ...state.quickStartRateSettings,
      hourlyRateEnabled: !!onboardingDraft.billable,
      hourlyRate: onboardingDraft.billable
        ? onboardingDraft.rate
        : state.quickStartRateSettings.hourlyRate,
    });
  }

  const billable = !profileSkipped && !!onboardingDraft.billable && onboardingDraft.rate > 0;
  const name = (onboardingSessionNameInput?.value || '').trim() || ONBOARDING_DEFAULT_SESSION_NAME;
  const id = crypto.randomUUID();

  if (state.sessionListFilter !== 'all') {
    state.sessionListFilter = 'all';
    closePlannedSessionsFilterMenu();
    updatePlannedSessionsFilterButtonState();
  }
  savedForLaterView = false;

  state.plannedSessions.push(normalizePlannedSession({
    id,
    name,
    tasks: [],
    hourlyRateEnabled: billable,
    hourlyRate: billable ? onboardingDraft.rate : null,
    billableRoundMinutes: null,
    billableRoundScope: 'session',
  }));
  normalizePlannedSessionOrder();
  state.expandedSessionIds.add(id);

  if (hasArchivableProgress()) {
    archiveCurrentSession('abandoned');
  }

  retainCompletedSchedule(state.sessionTasks.filter((task) => task.completed), true);
  parkIncompleteQueueTasks();

  state.designSprintMode = asDesignSprint;
  const startedAt = Date.now();
  const sourceMeta = { sourceSessionId: id, sourceSessionName: name };
  state.sessionTasks = tasks.map((task, index) => toSessionTaskFromBraindump({
    ...task,
    createdAt: startedAt + index,
  }, sourceMeta));
  state.currentIndex = 0;
  resetSessionProgressState();
  clearSelection();
  state.onboardingCompleted = true;
  closeOnboarding();
  persist();
  beginFreshSession();
  if (state.designSprintMode) {
    requestAnimationFrame(() => {
      syncDesignSprintAfterLayout();
      openDesignSprintShortcutModal();
    });
  }
}

function isOnboardingPreviewShortcut(event) {
  if (!allowOnboardingPreview || event.repeat) return false;
  const meta = event.metaKey || event.ctrlKey;
  return meta && event.altKey && event.shiftKey && event.code === 'KeyO';
}

onboardingSprintBtn?.addEventListener('click', toggleOnboardingSprint);
onboardingBillableBtn?.addEventListener('click', toggleOnboardingBillable);
onboardingBackBtn?.addEventListener('click', backOnboarding);
onboardingSkipBtn?.addEventListener('click', skipOnboardingStep);
onboardingNextBtn?.addEventListener('click', advanceOnboarding);
onboardingDismissBtn?.addEventListener('click', closeOnboarding);
onboardingAddTaskBtn?.addEventListener('click', () => appendOnboardingTaskRow({ focus: true }));
onboardingTaskList?.addEventListener('input', updateOnboardingStartEnabled);
onboardingTaskList?.addEventListener('click', handleOnboardingTaskListClick);
onboardingModal?.addEventListener('keydown', handleOnboardingFieldKeydown);
onboardingNameInput?.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.code !== 'NumpadEnter') return;
  event.preventDefault();
  advanceOnboarding();
});
onboardingRateInput?.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.code !== 'NumpadEnter') return;
  event.preventDefault();
  advanceOnboarding();
});
onboardingModal?.addEventListener('click', (event) => {
  if (event.target === onboardingModal && onboardingCanDismiss()) closeOnboarding();
});

// Dev-only replay. Unpackaged builds only, so the shortcut stays out of the release.
document.addEventListener('keydown', (event) => {
  if (!isOnboardingPreviewShortcut(event)) return;
  event.preventDefault();
  event.stopPropagation();
  if (isOnboardingOpen()) {
    closeOnboarding();
    return;
  }
  openOnboarding('preview');
}, true);

const APP_PRELOADER_MIN_MS = 200;

function dismissAppPreloader() {
  const preloader = document.getElementById('app-preloader');
  if (!preloader) return;
  preloader.classList.add('app-preloader--fade-out');
  preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
}

async function init() {
  const sprintShortcutsReady = pushSprintShortcutConfig({ suspended: false });
  const initStartedAt = performance.now();
  const [saved, cachedLicense] = await Promise.all([
    window.slashIt.loadData(),
    window.slashIt.license.getCachedStatus(),
    sprintShortcutsReady,
  ]);
  applyLicenseStatus(cachedLicense);
  applySavedData(saved);
  const launchMode = saved.mode;
  routeToSavedMode(saved);
  updateShortcutSurfaces();
  isInitializing = false;
  startTodayScheduleSyncWatch();

  if (state.mode === 'edit') {
    const synced = syncTodayScheduleIntoQueue();
    if (synced) {
      persist({ skipUndoCheckpoint: true });
      renderEditView();
    }
  }

  if (launchMode === 'focus' && saved.designSprintMode && state.mode === 'edit') {
    persist();
  }

  const elapsed = performance.now() - initStartedAt;
  if (elapsed < APP_PRELOADER_MIN_MS) {
    await new Promise((resolve) => setTimeout(resolve, APP_PRELOADER_MIN_MS - elapsed));
  }
  dismissAppPreloader();

  if (onboardingCompletedNeedsPersist) {
    persist({ skipUndoCheckpoint: true });
    onboardingCompletedNeedsPersist = false;
  }

  try {
    allowOnboardingPreview = !(await window.slashIt.isPackaged());
  } catch {
    allowOnboardingPreview = false;
  }

  maybeOpenFirstRunOnboarding();
  void refreshLicenseStatus();
  void requestCalendarSync();
  if (!isOnboardingOpen()) void maybeAutoShowWhatsNew();
}

window.addEventListener('resize', () => {
  if (isDesignSprintFocus()) renderDesignSprintBar();
});

init();
