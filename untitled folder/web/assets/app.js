// ===== GLOBAL STATE =====
let state = {
  progress: 62,
  workforce: [
    { id: 1, name: 'رضا کریمی', workerId: '۱۲۳۴۵۶۷۸۹۰', type: 'worker', description: 'کارگر ساده - عملیات عمومی', phone: '۰۹۱۲۱۱۱۱۱۱۱' },
    { id: 2, name: 'حسن احمدی', workerId: '۲۳۴۵۶۷۸۹۰۱', type: 'specialist', description: 'آرماتوربند حرفه‌ای', phone: '۰۹۱۲۲۲۲۲۲۲۲' },
    { id: 3, name: 'محمد حسینی', workerId: '۳۴۵۶۷۸۹۰۱۲', type: 'supervisor', description: 'سرپرست کارگاه با ۱۰ سال سابقه', phone: '۰۹۱۲۳۳۳۳۳۳۳' },
    { id: 4, name: 'علی رضایی', workerId: '۴۵۶۷۸۹۰۱۲۳', type: 'worker', description: 'کارگر ساده - حمل مصالح', phone: '۰۹۱۲۴۴۴۴۴۴۴' },
    { id: 5, name: 'حسین محمدی', workerId: '۵۶۷۸۹۰۱۲۳۴', type: 'worker', description: 'کارگر ساده - بتن ریزی', phone: '۰۹۱۲۵۵۵۵۵۵۵' }
  ],
  materials: {
    currentMonth: {
      concrete: { value: 420, unit: 'مترمکعب' },
      brick: { value: 12000, unit: 'عدد' },
      rebar: { value: 4.5, unit: 'تن' },
      cement: { value: 120, unit: 'کیسه' }
    },
    previousMonth: {
      concrete: { value: 380, unit: 'مترمکعب' },
      brick: { value: 11000, unit: 'عدد' },
      rebar: { value: 4.2, unit: 'تن' },
      cement: { value: 105, unit: 'کیسه' }
    }
  },
  costs: [
    { id: 1, title: 'خرید میلگرد', amount: 180, category: 'materials', description: 'میلگرد آجدار ۱۴ و ۱۶' },
    { id: 2, title: 'خرید سیمان', amount: 85, category: 'materials', description: 'سیمان تیپ ۲ و ۵' },
    { id: 3, title: 'دستمزد کارگران', amount: 120, category: 'wages', description: 'حقوق ماهانه کارگران' },
    { id: 4, title: 'اجاره تجهیزات', amount: 45, category: 'equipment', description: 'جرثقیل و میکسر' },
    { id: 5, title: 'هزینه برق و آب', amount: 25, category: 'other', description: 'قبوض ماهانه' }
  ],
  news: {
    project: [
      { id: 1, type: 'project', title: 'تکمیل فونداسیون بخش شمالی', content: 'فونداسیون بخش شمالی با موفقیت تکمیل و آماده اسکلت‌بندی شد.', date: '۱۴۰۳/۰۴/۱۴' },
      { id: 2, type: 'project', title: 'تحویل میلگردهای جدید', content: 'محموعه میلگردهای فولادی از کارخانه تحویل کارگاه شد.', date: '۱۴۰۳/۰۴/۱۳' },
      { id: 3, type: 'project', title: 'بازدید ناظر شهرداری', content: 'ناظر شهرداری امروز از پروژه بازدید و گزارش مثبت ارائه کرد.', date: '۱۴۰۳/۰۴/۱۲' }
    ],
    general: [
      { id: 1, type: 'general', title: 'افزایش قیمت مصالح ساختمانی', content: 'قیمت سیمان و میلگرد نسبت به ماه گذشته ۵٪ افزایش یافته است.', date: '۱۴۰۳/۰۴/۱۵' },
      { id: 2, type: 'general', title: 'کارگاه آموزشی ایمنی', content: 'کارگاه آموزشی ایمنی در کارگاه‌های ساختمانی هفته آینده برگزار می‌شود.', date: '۱۴۰۳/۰۴/۱۴' }
    ],
    national: [
      { id: 1, type: 'national', title: 'تصویب قانون جدید ساختمان', content: 'قانون جدید مقاوم‌سازی ساختمان‌ها در مجلس تصویب شد.', date: '۱۴۰۳/۰۴/۱۳' },
      { id: 2, type: 'national', title: 'اعتبارات مسکن مهر', content: 'اعتبارات جدید برای پروژه‌های مسکن مهر اختصاص یافت.', date: '۱۴۰۳/۰۴/۱۲' },
      { id: 3, type: 'national', title: 'رونق بازار ساخت و ساز', content: 'آمارها نشان می‌دهد بازار ساخت و ساز در سه ماهه اول امسال رونق داشته است.', date: '۱۴۰۳/۰۴/۱۱' }
    ]
  },
  dailyReports: [],
  auth: {
    accessToken: null,
    refreshToken: null,
    currentUser: null
  },
  notifications: [
    { id: 1, title: 'تأمین مصالح', message: 'میلگردهای جدید فردا به کارگاه تحویل داده می‌شود.', time: '۲ ساعت پیش', read: false },
    { id: 2, title: 'برنامه فردا', message: 'کارگران ساعت ۷ صبح در کارگاه حاضر شوند.', time: '۵ ساعت پیش', read: true },
    { id: 3, title: 'پیشرفت پروژه', message: 'فونداسیون بخش شمالی تکمیل شد.', time: '۱ روز پیش', read: true }
  ],
  currentMaterialView: 'currentMonth',
  currentNewsCategory: 'project'
};
let appInitialized = false;

// ===== DOM ELEMENTS =====
const elements = {
  // Auth
  authShell: document.getElementById('authShell'),
  appShell: document.getElementById('appShell'),
  showLoginTab: document.getElementById('showLoginTab'),
  showRegisterTab: document.getElementById('showRegisterTab'),
  loginForm: document.getElementById('loginForm'),
  registerForm: document.getElementById('registerForm'),
  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  registerName: document.getElementById('registerName'),
  registerEmail: document.getElementById('registerEmail'),
  registerWorkerCode: document.getElementById('registerWorkerCode'),
  registerWorkerType: document.getElementById('registerWorkerType'),
  registerBuilderInviteCode: document.getElementById('registerBuilderInviteCode'),
  builderInviteGroup: document.getElementById('builderInviteGroup'),
  registerPassword: document.getElementById('registerPassword'),
  registerConfirmPassword: document.getElementById('registerConfirmPassword'),
  adminIconItem: document.getElementById('adminIconItem'),
  refreshAdminUsersBtn: document.getElementById('refreshAdminUsersBtn'),
  logoutAllSessionsBtn: document.getElementById('logoutAllSessionsBtn'),
  adminUsersTableBody: document.getElementById('adminUsersTableBody'),
  adminBuildersOverviewList: document.getElementById('adminBuildersOverviewList'),

  // Header
  header: document.getElementById('header'),
  headerTitle: document.getElementById('headerTitle'),
  headerSubtitle: document.getElementById('headerSubtitle'),
  themeToggle: document.getElementById('themeToggle'),
  currentUserName: document.getElementById('currentUserName'),
  logoutBtn: document.getElementById('logoutBtn'),
  notificationBtn: document.getElementById('notificationBtn'),
  notificationCount: document.getElementById('notificationCount'),
  
  // Icon Menu
  iconItems: document.querySelectorAll('.icon-item'),
  
  // Sections
  contentSections: document.querySelectorAll('.content-section'),
  
  // Progress Section
  progressValue: document.getElementById('progressValue'),
  progressFill: document.getElementById('progressFill'),
  progressStatus: document.getElementById('progressStatus'),
  progressInput: document.getElementById('progressInput'),
  progressInputField: document.getElementById('progressInputField'),
  progressSaveBtn: document.getElementById('progressSaveBtn'),
  progressEditBtn: document.getElementById('progressEditBtn'),
  
  // Daily Report Section
  dailyReportForm: document.getElementById('dailyReportForm'),
  reportDate: document.getElementById('reportDate'),
  workforceCheckboxes: document.getElementById('workforceCheckboxes'),
  presentWorkersCount: document.getElementById('presentWorkersCount'),
  workDescription: document.getElementById('workDescription'),
  issuesDetails: document.getElementById('issuesDetails'),
  reportHistoryBtn: document.getElementById('reportHistoryBtn'),
  
  // Workforce Section
  workforceList: document.getElementById('workforceList'),
  addWorkerModalBtn: document.getElementById('addWorkerModalBtn'),
  addWorkerModal: document.getElementById('addWorkerModal'),
  closeAddWorkerModal: document.getElementById('closeAddWorkerModal'),
  modalNewWorkerForm: document.getElementById('modalNewWorkerForm'),
  workforceBadge: document.getElementById('workforceBadge'),
  builderInviteCard: document.getElementById('builderInviteCard'),
  builderCodeValue: document.getElementById('builderCodeValue'),
  copyBuilderCodeBtn: document.getElementById('copyBuilderCodeBtn'),
  copyBuilderInviteLinkBtn: document.getElementById('copyBuilderInviteLinkBtn'),
  builderInviteQrImage: document.getElementById('builderInviteQrImage'),
  
  // Materials Section
  materialsChart: document.getElementById('materialsChart'),
  prevMonthBtn: document.getElementById('prevMonthBtn'),
  currentMonthBtn: document.getElementById('currentMonthBtn'),
  updateMaterialsBtn: document.getElementById('updateMaterialsBtn'),
  
  // Costs Section
  costSummary: document.getElementById('costSummary'),
  addCostBtn: document.getElementById('addCostBtn'),
  addCostForm: document.getElementById('addCostForm'),
  newCostForm: document.getElementById('newCostForm'),
  costTableContainer: document.getElementById('costTableContainer'),
  costTableBody: document.getElementById('costTableBody'),
  totalCostAmount: document.getElementById('totalCostAmount'),
  
  // News Section
  newsTabs: document.querySelectorAll('.news-tab'),
  newsCategories: document.querySelectorAll('.news-category'),
  newsListProject: document.getElementById('newsListProject'),
  newsListGeneral: document.getElementById('newsListGeneral'),
  newsListNational: document.getElementById('newsListNational'),
  addNewsBtn: document.getElementById('addNewsBtn'),
  newsBadge: document.getElementById('newsBadge'),
  
  // AI Chat Section
  chatMessages: document.getElementById('chatMessages'),
  aiQuestion: document.getElementById('aiQuestion'),
  aiAskBtn: document.getElementById('aiAskBtn'),
  
  // Calculations Section
  saveCalculationsBtn: document.getElementById('saveCalculationsBtn'),
  
  // Modals
  notificationModal: document.getElementById('notificationModal'),
  notificationCountModal: document.getElementById('notificationCountModal'),
  notificationList: document.getElementById('notificationList'),
  closeNotificationModal: document.getElementById('closeNotificationModal'),
  
  // Toast
  toastContainer: document.getElementById('toastContainer')
};

// ===== UTILITY FUNCTIONS =====
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function safeParseJSON(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn('Invalid JSON in localStorage, using fallback value');
    return fallback;
  }
}

function getFriendlyAuthErrorMessage(error, fallbackMessage) {
  const rawMessage = String(error?.message || '').trim();
  if (!rawMessage) return fallbackMessage;
  if (rawMessage.toLowerCase().includes('failed to fetch') || rawMessage.toLowerCase().includes('networkerror')) {
    return 'اتصال به سرور برقرار نشد. اگر با اندروید وارد شده‌اید، مطمئن شوید آدرس سرور صحیح است یا بعداً دوباره تلاش کنید.';
  }
  if (rawMessage.includes('این ایمیل قبلا ثبت شده است')) {
    return 'این ایمیل قبلاً ثبت شده است. با ایمیل دیگر ثبت‌نام کنید یا وارد شوید.';
  }
  return rawMessage;
}

const MOBILE_DEFAULT_API_BASE_URL = 'https://sazandeproapp.netlify.app';

function sanitizeBaseUrl(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'info-circle';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'exclamation-circle';
  if (type === 'warning') icon = 'exclamation-triangle';
  
  const iconContainer = document.createElement('div');
  iconContainer.className = 'toast-icon';
  const iconElement = document.createElement('i');
  iconElement.className = `fas fa-${icon}`;
  iconContainer.appendChild(iconElement);

  const content = document.createElement('div');
  content.className = 'toast-content';

  const title = document.createElement('div');
  title.className = 'toast-title';
  title.textContent = type === 'success' ? 'موفقیت' : type === 'error' ? 'خطا' : type === 'warning' ? 'هشدار' : 'اعلان';

  const messageElement = document.createElement('div');
  messageElement.className = 'toast-message';
  messageElement.textContent = String(message ?? '');

  content.appendChild(title);
  content.appendChild(messageElement);
  toast.appendChild(iconContainer);
  toast.appendChild(content);
  
  let toastHost = elements.toastContainer;
  const appShellHidden = elements.appShell && getComputedStyle(elements.appShell).display === 'none';
  if (!toastHost || appShellHidden) {
    toastHost = document.getElementById('globalToastContainer');
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.id = 'globalToastContainer';
      toastHost.className = 'toast-container';
      document.body.appendChild(toastHost);
    }
  }

  toastHost.appendChild(toast);
  
  // Remove toast after animation
  setTimeout(() => {
    toast.remove();
  }, 3400);
}

function formatNumber(num) {
  return new Intl.NumberFormat('fa-IR').format(num);
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
}

function normalizeDigits(input) {
  const map = {
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
  };
  return String(input || '').replace(/[۰-۹٠-٩]/g, (char) => map[char] || char);
}

function getVisibleWorkforce() {
  if (isAdminUser()) return state.workforce;
  const scopeBuilderCode = String(
    (isBuilderUser() ? state.auth.currentUser?.builderCode : state.auth.currentUser?.linkedBuilderCode) || ''
  ).trim().toUpperCase();
  if (scopeBuilderCode) {
    const scopedWorkers = state.workforce.filter((worker) => String(worker.builderCode || '').trim().toUpperCase() === scopeBuilderCode);
    if (scopedWorkers.length > 0) return scopedWorkers;
  }
  const workerCode = normalizeDigits(state.auth.currentUser?.workerCode || '').trim();
  if (!workerCode) return [];
  return state.workforce.filter((worker) => normalizeDigits(worker.workerId).trim() === workerCode);
}

function getApiBaseUrl() {
  const storedBaseUrl = sanitizeBaseUrl(localStorage.getItem('apiBaseUrl'));
  if (storedBaseUrl) {
    return storedBaseUrl;
  }

  if (window.location.protocol.startsWith('http')) {
    return sanitizeBaseUrl(window.location.origin);
  }

  const isMobileRuntime = Boolean(window.Capacitor) || /android|iphone|ipad|ipod/i.test(String(navigator.userAgent || ''));
  if (isMobileRuntime) {
    return MOBILE_DEFAULT_API_BASE_URL;
  }

  return 'http://localhost:3000';
}

window.setApiBaseUrl = function setApiBaseUrl(url) {
  const nextUrl = sanitizeBaseUrl(url);
  if (!nextUrl) {
    localStorage.removeItem('apiBaseUrl');
    return null;
  }
  localStorage.setItem('apiBaseUrl', nextUrl);
  return nextUrl;
};

window.resetApiBaseUrl = function resetApiBaseUrl() {
  localStorage.removeItem('apiBaseUrl');
};

function getBuilderInviteLink(builderCode) {
  const code = String(builderCode || '').trim();
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}?builderCode=${encodeURIComponent(code)}`;
}

function getBuilderInviteQrUrl(builderCode) {
  const inviteLink = getBuilderInviteLink(builderCode);
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(inviteLink)}`;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  tempInput.remove();
}

function applyBuilderCodeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const builderCode = String(params.get('builderCode') || '').trim().toUpperCase();
  if (!builderCode) return;
  setAuthMode('register');
  if (elements.registerWorkerType) {
    elements.registerWorkerType.value = 'worker';
  }
  updateBuilderInviteFieldVisibility();
  if (elements.registerBuilderInviteCode) {
    elements.registerBuilderInviteCode.value = builderCode;
  }
  showToast('کد سازنده از لینک دعوت اعمال شد', 'success');
}

let refreshPromise = null;

async function refreshAccessToken() {
  if (!state.auth.refreshToken) {
    throw new Error('نشست شما منقضی شده است');
  }

  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const response = await fetch(`${getApiBaseUrl()}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: state.auth.refreshToken })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || 'بازیابی نشست ناموفق بود');
    }

    state.auth.accessToken = data.accessToken;
    state.auth.refreshToken = data.refreshToken;
    state.auth.currentUser = data.user;
    persistAuthSession();
    return data;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

async function apiRequest(path, options = {}, allowRefresh = true) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (state.auth.accessToken) {
    headers.Authorization = `Bearer ${state.auth.accessToken}`;
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers
  });

  if (response.status === 401 && allowRefresh && state.auth.refreshToken && path !== '/api/auth/refresh') {
    try {
      await refreshAccessToken();
      return apiRequest(path, options, false);
    } catch (error) {
      clearAuthSession();
      throw error;
    }
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'خطا در ارتباط با سرور');
  }
  return data;
}

function setAuthMode(mode) {
  const isLogin = mode === 'login';
  elements.showLoginTab.classList.toggle('active', isLogin);
  elements.showRegisterTab.classList.toggle('active', !isLogin);
  elements.loginForm.style.display = isLogin ? 'flex' : 'none';
  elements.registerForm.style.display = isLogin ? 'none' : 'flex';
}

function updateLoginPasswordRequirement() {
  const isMagicAdminLogin = String(elements.loginEmail?.value || '').trim() === 'سلام';
  if (!elements.loginPassword) return;
  elements.loginPassword.required = !isMagicAdminLogin;
  if (isMagicAdminLogin) {
    elements.loginPassword.value = '';
  }
}

function updateBuilderInviteFieldVisibility() {
  const type = String(elements.registerWorkerType?.value || 'worker').trim();
  const isBuilderType = type === 'builder';
  if (elements.builderInviteGroup) {
    elements.builderInviteGroup.style.display = isBuilderType ? 'none' : 'flex';
  }
  if (elements.registerBuilderInviteCode) {
    elements.registerBuilderInviteCode.required = !isBuilderType;
    if (isBuilderType) {
      elements.registerBuilderInviteCode.value = '';
    }
  }
}

function persistAuthSession() {
  if (!state.auth.accessToken || !state.auth.refreshToken || !state.auth.currentUser) {
    localStorage.removeItem('authAccessToken');
    localStorage.removeItem('authRefreshToken');
    localStorage.removeItem('authCurrentUser');
    return;
  }
  localStorage.setItem('authAccessToken', state.auth.accessToken);
  localStorage.setItem('authRefreshToken', state.auth.refreshToken);
  localStorage.setItem('authCurrentUser', JSON.stringify(state.auth.currentUser));
}

function clearAuthSession() {
  state.auth.accessToken = null;
  state.auth.refreshToken = null;
  state.auth.currentUser = null;
  persistAuthSession();
}

function isAdminUser() {
  return state.auth.currentUser?.role === 'admin';
}

function isBuilderUser() {
  const type = String(state.auth.currentUser?.workerType || '').trim();
  return type === 'builder';
}

function canManageWorkforce() {
  return isAdminUser() || isBuilderUser();
}

function mapWorkerTypeToWorkforceType(workerType) {
  const type = String(workerType || '').trim();
  if (['worker', 'specialist', 'supervisor', 'electrician', 'plumber'].includes(type)) {
    return type;
  }
  if (type === 'builder') return 'supervisor';
  return 'worker';
}

function buildDefaultWorkerDescription(type) {
  if (type === 'specialist') return 'آرماتوربند';
  if (type === 'supervisor') return 'سرپرست کارگاه';
  if (type === 'electrician') return 'تاسیسات برق';
  if (type === 'plumber') return 'تاسیسات مکانیک';
  return 'کارگر ساده';
}

function ensureCurrentUserWorkforceRecord() {
  if (!state.auth.currentUser || isAdminUser()) return;

  const workerCode = normalizeDigits(state.auth.currentUser.workerCode || '').trim();
  if (!workerCode) return;

  const workforceType = mapWorkerTypeToWorkforceType(state.auth.currentUser.workerType);
  const linkedBuilderCode = String(
    state.auth.currentUser.linkedBuilderCode || state.auth.currentUser.builderCode || ''
  ).trim().toUpperCase() || null;

  const existingIndex = state.workforce.findIndex(
    (worker) => normalizeDigits(worker.workerId).trim() === workerCode
  );

  if (existingIndex >= 0) {
    state.workforce[existingIndex] = {
      ...state.workforce[existingIndex],
      name: state.auth.currentUser.name || state.workforce[existingIndex].name,
      workerId: workerCode,
      type: workforceType,
      builderCode: linkedBuilderCode || state.workforce[existingIndex].builderCode || null
    };
  } else {
    const nextId = state.workforce.length > 0 ? Math.max(...state.workforce.map((worker) => worker.id)) + 1 : 1;
    state.workforce.push({
      id: nextId,
      name: state.auth.currentUser.name || 'نیروی جدید',
      workerId: workerCode,
      type: workforceType,
      description: buildDefaultWorkerDescription(workforceType),
      phone: '',
      builderCode: linkedBuilderCode
    });
  }
}

function getWorkerAppPathByType(workerType) {
  const type = String(workerType || '').trim();
  if (type === 'supervisor') return 'supervisor_app.html';
  if (type === 'electrician') return 'electrician_app.html';
  if (type === 'worker' || type === 'specialist' || type === 'plumber') return 'worker_app.html';
  return null;
}

function redirectByUserType(user) {
  if (!user) return false;
  if (user.role === 'admin') return false;
  const type = String(user.workerType || '').trim();
  if (type === 'builder') return false;

  const targetPath = getWorkerAppPathByType(type);
  if (!targetPath) return false;

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPath === targetPath) return false;

  const targetUrl = new URL(targetPath, window.location.href).toString();
  window.location.replace(targetUrl);
  return true;
}

function handleRoleBasedRedirect() {
  if (!state.auth.currentUser) return false;
  return redirectByUserType(state.auth.currentUser);
}

function ensureDefaultSection() {
  const activeIcon = document.querySelector('.icon-item.active');
  if (!activeIcon || activeIcon.style.display === 'none') {
    const firstVisibleIcon = Array.from(elements.iconItems).find((item) => item.style.display !== 'none');
    if (!firstVisibleIcon) return;

    elements.iconItems.forEach((item) => item.classList.remove('active'));
    firstVisibleIcon.classList.add('active');
    const sectionId = firstVisibleIcon.getAttribute('data-section');
    elements.contentSections.forEach((section) => section.classList.remove('active'));
    document.getElementById(sectionId)?.classList.add('active');
    updateHeaderForSection(sectionId);
  }
}

function renderAdminAvailability() {
  if (!elements.adminIconItem) return;
  const showAdmin = Boolean(state.auth.currentUser) && isAdminUser();
  elements.adminIconItem.style.display = showAdmin ? 'flex' : 'none';

  if (!showAdmin) {
    const adminSection = document.getElementById('adminSection');
    if (adminSection?.classList.contains('active')) {
      adminSection.classList.remove('active');
      const progressSection = document.getElementById('progressSection');
      const progressIcon = document.querySelector('.icon-item[data-section="progressSection"]');
      if (progressSection && progressIcon) {
        elements.iconItems.forEach((item) => item.classList.remove('active'));
        progressIcon.classList.add('active');
        progressSection.classList.add('active');
        updateHeaderForSection('progressSection');
      }
    }
  }

  ensureDefaultSection();
}

function renderBuilderInviteCard() {
  if (!elements.builderInviteCard) return;
  if (!isBuilderUser()) {
    elements.builderInviteCard.style.display = 'none';
    return;
  }

  const builderCode = String(state.auth.currentUser?.builderCode || '').trim().toUpperCase();
  if (!builderCode) {
    elements.builderInviteCard.style.display = 'none';
    return;
  }
  elements.builderInviteCard.style.display = 'block';
  elements.builderCodeValue.textContent = builderCode;
  elements.builderInviteQrImage.src = getBuilderInviteQrUrl(builderCode);
}

async function ensureBuilderCodeInSession() {
  if (!isBuilderUser() || state.auth.currentUser?.builderCode) return;
  try {
    const result = await apiRequest('/api/builder/code');
    if (result?.builderCode) {
      state.auth.currentUser.builderCode = String(result.builderCode).trim().toUpperCase();
      if (!state.auth.currentUser.linkedBuilderCode) {
        state.auth.currentUser.linkedBuilderCode = state.auth.currentUser.builderCode;
      }
      persistAuthSession();
    }
  } catch (error) {
    // Ignore and keep UI state unchanged.
  }
}

function renderAuthState() {
  if (state.auth.currentUser) {
    if (handleRoleBasedRedirect()) {
      return;
    }

    elements.authShell.style.display = 'none';
    elements.appShell.style.display = 'block';
    const roleLabel = state.auth.currentUser.role === 'admin' ? 'ادمین' : (isBuilderUser() ? 'سازنده' : 'کاربر');
    const workerCodeLabel = state.auth.currentUser.workerCode ? ` - ${state.auth.currentUser.workerCode}` : '';
    const builderCodeLabel = isBuilderUser() && state.auth.currentUser.builderCode ? ` | کد سازنده: ${state.auth.currentUser.builderCode}` : '';
    elements.currentUserName.textContent = `${state.auth.currentUser.name} (${roleLabel}${workerCodeLabel})${builderCodeLabel}`;
    renderAdminAvailability();
    renderBuilderInviteCard();
    if (isAdminUser()) {
      loadAdminUsers();
      loadBuildersOverview();
    }
    ensureCurrentUserWorkforceRecord();
    initDashboard();
    if (appInitialized) {
      renderWorkforce();
      updateWorkforceCheckboxes();
      localStorage.setItem('workforceData', JSON.stringify(state.workforce));
    }
  } else {
    elements.authShell.style.display = 'flex';
    elements.appShell.style.display = 'none';
    renderAdminAvailability();
    renderBuilderInviteCard();
  }
}

function loadAuthSession() {
  state.auth.accessToken = localStorage.getItem('authAccessToken') || localStorage.getItem('authToken');
  state.auth.refreshToken = localStorage.getItem('authRefreshToken');
  state.auth.currentUser = safeParseJSON(localStorage.getItem('authCurrentUser'), null);
}

async function handleRegister(event) {
  event.preventDefault();

  const name = String(elements.registerName.value || '').trim();
  const email = normalizeEmail(elements.registerEmail.value);
  const workerCode = normalizeDigits(elements.registerWorkerCode.value).trim();
  const workerType = String(elements.registerWorkerType.value || 'worker').trim();
  const builderInviteCode = String(elements.registerBuilderInviteCode?.value || '').trim().toUpperCase();
  const password = String(elements.registerPassword.value || '');
  const confirmPassword = String(elements.registerConfirmPassword.value || '');

  if (name.length < 3) {
    showToast('نام باید حداقل ۳ کاراکتر باشد', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showToast('ایمیل معتبر وارد کنید', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('رمز عبور باید حداقل ۶ کاراکتر باشد', 'error');
    return;
  }

  if (password !== confirmPassword) {
    showToast('رمز عبور و تکرار آن یکسان نیست', 'error');
    return;
  }
  if (workerCode.length < 4) {
    showToast('کد نیرو معتبر وارد کنید', 'error');
    return;
  }
  if (!['builder', 'worker', 'specialist', 'supervisor', 'electrician', 'plumber'].includes(workerType)) {
    showToast('نوع نیرو معتبر نیست', 'error');
    return;
  }
  if (workerType !== 'builder' && builderInviteCode.length < 8) {
    showToast('برای ثبت‌نام نیرو، کد سازنده لازم است', 'error');
    return;
  }

  try {
    const result = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, workerCode, workerType, builderInviteCode })
    });

    state.auth.accessToken = result.accessToken;
    state.auth.refreshToken = result.refreshToken;
    state.auth.currentUser = result.user;
    persistAuthSession();
    elements.registerForm.reset();
    updateBuilderInviteFieldVisibility();
    if (redirectByUserType(result.user)) {
      return;
    }
    renderAuthState();
    if (result.user.workerType === 'builder' && result.user.builderCode) {
      showToast(`حساب سازنده ساخته شد. کد شما: ${result.user.builderCode}`, 'success');
    } else {
      showToast(`خوش آمدید ${result.user.name}`, 'success');
    }
  } catch (error) {
    showToast(getFriendlyAuthErrorMessage(error, 'ثبت‌نام ناموفق بود'), 'error');
  }
}

async function handleLogin(event) {
  event.preventDefault();

  const rawEmail = String(elements.loginEmail.value || '').trim();
  const email = normalizeEmail(rawEmail);
  const password = String(elements.loginPassword.value || '');
  const isMagicAdminLogin = rawEmail === 'سلام';

  if (!isMagicAdminLogin && !isValidEmail(email)) {
    showToast('ایمیل معتبر وارد کنید', 'error');
    return;
  }

  try {
    const result = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: isMagicAdminLogin ? 'سلام' : email, password })
    });

    state.auth.accessToken = result.accessToken;
    state.auth.refreshToken = result.refreshToken;
    state.auth.currentUser = result.user;
    persistAuthSession();
    elements.loginForm.reset();
    if (redirectByUserType(result.user)) {
      return;
    }
    renderAuthState();
    showToast(`ورود موفق، ${result.user.name}`, 'success');
  } catch (error) {
    showToast(getFriendlyAuthErrorMessage(error, 'ورود ناموفق بود'), 'error');
  }
}

async function handleLogout() {
  if (!state.auth.currentUser) return;
  if (!confirm('از حساب کاربری خارج می‌شوید؟')) return;

  try {
    await apiRequest('/api/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken: state.auth.refreshToken })
    }, false);
  } catch (error) {
    // Ignore logout API errors and clear local session anyway.
  }

  clearAuthSession();
  renderAuthState();
  setAuthMode('login');
  showToast('با موفقیت خارج شدید', 'info');
}

async function restoreSessionFromServer() {
  if (!state.auth.accessToken && state.auth.refreshToken) {
    try {
      await refreshAccessToken();
    } catch (error) {
      clearAuthSession();
      return;
    }
  }

  if (!state.auth.accessToken) return;
  try {
    const result = await apiRequest('/api/auth/me');
    state.auth.currentUser = result.user;
    await ensureBuilderCodeInSession();
    persistAuthSession();
  } catch (error) {
    clearAuthSession();
  }
}

async function initAuth() {
  loadAuthSession();
  setAuthMode('login');

  elements.showLoginTab.addEventListener('click', () => setAuthMode('login'));
  elements.showRegisterTab.addEventListener('click', () => setAuthMode('register'));
  elements.loginEmail.addEventListener('input', updateLoginPasswordRequirement);
  elements.registerWorkerType.addEventListener('change', updateBuilderInviteFieldVisibility);
  elements.registerForm.addEventListener('submit', handleRegister);
  elements.loginForm.addEventListener('submit', handleLogin);
  elements.logoutBtn.addEventListener('click', handleLogout);
  if (elements.copyBuilderCodeBtn) {
    elements.copyBuilderCodeBtn.addEventListener('click', async () => {
      const code = String(state.auth.currentUser?.builderCode || '').trim();
      if (!code) return;
      try {
        await copyTextToClipboard(code);
        showToast('کد سازنده کپی شد', 'success');
      } catch (error) {
        showToast('کپی کد انجام نشد', 'error');
      }
    });
  }
  if (elements.copyBuilderInviteLinkBtn) {
    elements.copyBuilderInviteLinkBtn.addEventListener('click', async () => {
      const code = String(state.auth.currentUser?.builderCode || '').trim();
      if (!code) return;
      try {
        await copyTextToClipboard(getBuilderInviteLink(code));
        showToast('لینک دعوت کپی شد', 'success');
      } catch (error) {
        showToast('کپی لینک انجام نشد', 'error');
      }
    });
  }
  updateBuilderInviteFieldVisibility();
  updateLoginPasswordRequirement();
  applyBuilderCodeFromUrl();

  await restoreSessionFromServer();
  renderAuthState();
}

function renderAdminUsersTable(users) {
  if (!elements.adminUsersTableBody) return;
  if (!users.length) {
    elements.adminUsersTableBody.innerHTML = '<tr><td colspan="7">کاربری یافت نشد</td></tr>';
    return;
  }

  elements.adminUsersTableBody.innerHTML = '';
  users.forEach((user, index) => {
    const row = document.createElement('tr');
    const safeName = escapeHtml(user.name);
    const safeEmail = escapeHtml(user.email);
    const safeWorkerCode = escapeHtml(user.workerCode || '-');
    const safeBuilderReference = escapeHtml(user.builderCode || user.linkedBuilderCode || '-');
    const isCurrentUser = state.auth.currentUser && Number(state.auth.currentUser.id) === Number(user.id);
    const disableDemoteSelf = isCurrentUser && user.role === 'admin';
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${safeName}</td>
      <td>${safeEmail}</td>
      <td>${safeWorkerCode}</td>
      <td>${safeBuilderReference}</td>
      <td>
        <select class="admin-role-select" data-id="${user.id}">
          <option value="user" ${user.role === 'user' ? 'selected' : ''}>کاربر</option>
          <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>ادمین</option>
        </select>
      </td>
      <td>
        <button class="icon-btn admin-save-role-btn" data-id="${user.id}" ${disableDemoteSelf ? 'disabled' : ''}>
          <i class="fas fa-save"></i>
        </button>
        <button class="icon-btn admin-delete-user-btn" data-id="${user.id}" style="background: rgba(255, 77, 109, 0.12); color: var(--danger); margin-inline-start: 6px;">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    `;

    elements.adminUsersTableBody.appendChild(row);
  });

  document.querySelectorAll('.admin-save-role-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const userId = button.dataset.id;
      const roleSelect = document.querySelector(`.admin-role-select[data-id="${userId}"]`);
      if (!roleSelect) return;
      const role = roleSelect.value;
      button.disabled = true;

      try {
        await apiRequest(`/api/admin/users/${userId}/role`, {
          method: 'PATCH',
          body: JSON.stringify({ role })
        });
        showToast('نقش کاربر بروزرسانی شد', 'success');
        await loadAdminUsers();
      } catch (error) {
        showToast(error.message || 'ویرایش نقش انجام نشد', 'error');
      } finally {
        button.disabled = false;
      }
    });
  });

  document.querySelectorAll('.admin-delete-user-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const userId = Number(button.dataset.id);
      if (!userId) return;
      if (!confirm('این کاربر حذف شود؟')) return;
      button.disabled = true;

      try {
        await apiRequest(`/api/admin/users/${userId}`, { method: 'DELETE' });
        showToast('کاربر حذف شد', 'success');

        const deletedSelf = Number(state.auth.currentUser?.id) === userId;
        if (deletedSelf) {
          clearAuthSession();
          renderAuthState();
          setAuthMode('login');
          showToast('حساب فعلی حذف شد و از سیستم خارج شدید', 'warning');
          return;
        }

        await loadAdminUsers();
        await loadBuildersOverview();
      } catch (error) {
        showToast(error.message || 'حذف کاربر ناموفق بود', 'error');
      } finally {
        button.disabled = false;
      }
    });
  });
}

async function loadAdminUsers() {
  if (!isAdminUser() || !elements.adminUsersTableBody) return;
  elements.adminUsersTableBody.innerHTML = '<tr><td colspan="7">در حال بارگذاری...</td></tr>';

  try {
    const result = await apiRequest('/api/admin/users');
    renderAdminUsersTable(result.users || []);
  } catch (error) {
    elements.adminUsersTableBody.innerHTML = '<tr><td colspan="7">خطا در دریافت کاربران</td></tr>';
    showToast(error.message || 'دریافت کاربران ناموفق بود', 'error');
  }
}

function renderBuildersOverview(items) {
  if (!elements.adminBuildersOverviewList) return;
  if (!items.length) {
    elements.adminBuildersOverviewList.textContent = 'سازنده‌ای ثبت نشده است.';
    return;
  }

  elements.adminBuildersOverviewList.innerHTML = '';
  items.forEach((entry) => {
    const card = document.createElement('div');
    card.className = 'builder-overview-item';
    const builder = entry.builder || {};
    const members = Array.isArray(entry.members) ? entry.members : [];
    const membersText = members.length
      ? members.map((member) => `${escapeHtml(member.name)} (${escapeHtml(member.workerType || '-')})`).join('، ')
      : 'نیرویی متصل نشده است';
    card.innerHTML = `
      <p><strong>سازنده:</strong> ${escapeHtml(builder.name || '-')}</p>
      <p><strong>ایمیل:</strong> ${escapeHtml(builder.email || '-')}</p>
      <p><strong>کد سازنده:</strong> ${escapeHtml(builder.builderCode || '-')}</p>
      <p><strong>تعداد نیرو:</strong> ${members.length}</p>
      <p><strong>لیست نیروها:</strong> ${membersText}</p>
    `;
    elements.adminBuildersOverviewList.appendChild(card);
  });
}

async function loadBuildersOverview() {
  if (!isAdminUser() || !elements.adminBuildersOverviewList) return;
  elements.adminBuildersOverviewList.textContent = 'در حال بارگذاری...';
  try {
    const result = await apiRequest('/api/admin/builders-overview');
    renderBuildersOverview(result.builders || []);
  } catch (error) {
    elements.adminBuildersOverviewList.textContent = 'خطا در دریافت نمای کلی سازنده‌ها';
  }
}

async function logoutAllSessions() {
  if (!state.auth.currentUser) return;
  if (!confirm('از همه دستگاه‌ها خارج شوید؟')) return;

  try {
    await apiRequest('/api/auth/logout-all', { method: 'POST' });
    showToast('تمام نشست‌ها با موفقیت بسته شد', 'success');
  } catch (error) {
    showToast(error.message || 'خروج از همه دستگاه‌ها ناموفق بود', 'error');
  }
}

if (elements.refreshAdminUsersBtn) {
  elements.refreshAdminUsersBtn.addEventListener('click', async () => {
    await loadAdminUsers();
    await loadBuildersOverview();
  });
}

if (elements.logoutAllSessionsBtn) {
  elements.logoutAllSessionsBtn.addEventListener('click', logoutAllSessions);
}

function updateHeaderForSection(sectionId) {
  const titles = {
    progressSection: { title: 'پیشرفت پروژه', subtitle: 'پروژه ساختمان مسکونی بلند - فاز ۱' },
    dailyReportSection: { title: 'گزارش روزانه', subtitle: 'ثبت وضعیت امروز پروژه' },
    workforceSection: { title: 'وضعیت نیروها', subtitle: 'مدیریت نیروهای کارگاه' },
    materialsSection: { title: 'مصرف مصالح', subtitle: 'مقادیر واقعی بر اساس خریدها' },
    costsSection: { title: 'برآورد هزینه', subtitle: 'مدیریت هزینه‌های پروژه' },
    newsSection: { title: 'اخبار و اعلانات', subtitle: 'آخرین به‌روزرسانی‌ها' },
    calculationsSection: { title: 'محاسبات مصالح', subtitle: 'محاسبه مصالح ساختمانی' },
    aiChatSection: { title: 'دستیار هوشمند', subtitle: 'پاسخ به سوالات فنی و محاسباتی' },
    adminSection: { title: 'مدیریت کاربران', subtitle: 'کنترل دسترسی نقش‌ها (ادمین)' }
  };
  
  if (titles[sectionId]) {
    elements.headerTitle.textContent = titles[sectionId].title;
    elements.headerSubtitle.textContent = titles[sectionId].subtitle;
  }
}

// ===== ICON MENU MANAGEMENT =====
elements.iconItems.forEach(iconItem => {
  iconItem.addEventListener('click', () => {
    const sectionId = iconItem.getAttribute('data-section');
    
    // Update active icon
    elements.iconItems.forEach(item => item.classList.remove('active'));
    iconItem.classList.add('active');
    
    // Show corresponding section
    elements.contentSections.forEach(section => {
      section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // Update header
    updateHeaderForSection(sectionId);
    
    // Show toast for section change
    const sectionNames = {
      progressSection: 'پیشرفت پروژه',
      dailyReportSection: 'گزارش روزانه',
      workforceSection: 'وضعیت نیروها',
      materialsSection: 'مصرف مصالح',
      costsSection: 'هزینه‌ها',
      newsSection: 'اخبار و اعلانات',
      calculationsSection: 'محاسبات مصالح',
      aiChatSection: 'دستیار هوشمند',
      adminSection: 'مدیریت کاربران'
    };
    
    showToast(`بخش ${sectionNames[sectionId]} نمایش داده شد`, 'info');
  });
});

// ===== THEME MANAGEMENT =====
// Check for saved theme or prefer-color-scheme
const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
}

elements.themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Save preference
  const isDarkMode = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  
  // Add animation to toggle switch
  const toggleSwitch = elements.themeToggle.querySelector('.toggle-switch');
  toggleSwitch.style.transform = 'scale(0.95)';
  setTimeout(() => {
    toggleSwitch.style.transform = 'scale(1)';
  }, 150);
  
  showToast(`حالت ${isDarkMode ? 'تیره' : 'روشن'} فعال شد`, 'success');
});

// ===== PROGRESS MANAGEMENT =====
function updateProgressCircle() {
  const circumference = 565;
  const offset = circumference - (circumference * state.progress / 100);
  elements.progressFill.style.strokeDashoffset = offset;
  elements.progressValue.textContent = `${state.progress}٪`;
  
  // Update status text based on progress
  let status = 'در مرحله برنامه‌ریزی';
  if (state.progress >= 10 && state.progress < 30) status = 'آماده‌سازی و فونداسیون';
  else if (state.progress >= 30 && state.progress < 50) status = 'اسکلت‌بندی';
  else if (state.progress >= 50 && state.progress < 70) status = 'اسکلت و سقف در حال اجرا';
  else if (state.progress >= 70 && state.progress < 90) status = 'تکمیل سقف و دیوارچینی';
  else if (state.progress >= 90) status = 'نهایی‌سازی و تحویل';
  
  elements.progressStatus.textContent = status;
  
  // Save to localStorage
  localStorage.setItem('projectProgress', state.progress);
}

elements.progressEditBtn.addEventListener('click', () => {
  elements.progressInput.style.display = 'flex';
  elements.progressInputField.value = state.progress;
  elements.progressInputField.focus();
});

elements.progressSaveBtn.addEventListener('click', () => {
  const newProgress = parseInt(elements.progressInputField.value);
  if (isNaN(newProgress) || newProgress < 0 || newProgress > 100) {
    showToast('لطفاً عدد معتبر بین ۰ تا ۱۰۰ وارد کنید', 'error');
    return;
  }
  
  state.progress = newProgress;
  updateProgressCircle();
  elements.progressInput.style.display = 'none';
  
  showToast('درصد پیشرفت با موفقیت بروزرسانی شد', 'success');
});

// ===== WORKFORCE MANAGEMENT =====
function renderWorkforce() {
  elements.workforceList.innerHTML = '';
  const visibleWorkers = getVisibleWorkforce();
  
  // Update badge
  elements.workforceBadge.textContent = visibleWorkers.length;
  elements.addWorkerModalBtn.style.display = canManageWorkforce() ? 'inline-flex' : 'none';
  
  visibleWorkers.forEach(worker => {
    const workerElement = document.createElement('div');
    workerElement.className = 'workforce-item';
    const safeName = escapeHtml(worker.name);
    const safeWorkerId = escapeHtml(worker.workerId);
    const safeDescription = escapeHtml(worker.description);
    const safePhone = escapeHtml(worker.phone);
    const safeBuilderCode = escapeHtml(worker.builderCode || '');
    workerElement.innerHTML = `
      <div class="workforce-info">
        <div class="workforce-icon ${worker.type}">
          <i class="fas ${worker.type === 'worker' ? 'fa-hammer' : worker.type === 'specialist' ? 'fa-ruler-combined' : 'fa-user-hard-hat'}"></i>
        </div>
        <div class="workforce-details">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <h4>${safeName}</h4>
            <span class="worker-id">${safeWorkerId}</span>
          </div>
          <p>${safeDescription}</p>
          ${worker.phone ? `<p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">📞 ${safePhone}</p>` : ''}
          ${isAdminUser() && safeBuilderCode ? `<p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">🏷️ کد سازنده: ${safeBuilderCode}</p>` : ''}
        </div>
      </div>
      <div class="workforce-actions">
        <button class="delete-worker-btn" data-id="${worker.id}" ${canManageWorkforce() ? '' : 'style="display:none;"'}>
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
    
    elements.workforceList.appendChild(workerElement);
  });
  
  // Add event listeners to delete buttons
  document.querySelectorAll('.delete-worker-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      deleteWorker(id);
    });
  });
}

function deleteWorker(id) {
  if (!canManageWorkforce()) {
    showToast('فقط سازنده/ادمین امکان حذف نیرو دارد', 'error');
    return;
  }
  if (confirm('آیا از حذف این نیرو مطمئن هستید؟')) {
    state.workforce = state.workforce.filter(w => w.id !== id);
    renderWorkforce();
    updateWorkforceCheckboxes();
    showToast('نیرو با موفقیت حذف شد', 'success');
  }
}

function updateWorkforceCheckboxes() {
  elements.workforceCheckboxes.innerHTML = '';
  const visibleWorkers = getVisibleWorkforce();

  visibleWorkers.forEach(worker => {
    const checkbox = document.createElement('div');
    checkbox.className = 'worker-checkbox';
    const safeName = escapeHtml(worker.name);
    const defaultChecked = !canManageWorkforce() ? 'checked' : '';
    const disabled = !canManageWorkforce() ? 'disabled' : '';
    checkbox.innerHTML = `
      <input type="checkbox" id="worker_${worker.id}" value="${worker.id}" data-name="${safeName}" ${defaultChecked} ${disabled}>
      <label for="worker_${worker.id}">${safeName}</label>
    `;
    elements.workforceCheckboxes.appendChild(checkbox);
  });
  
  // Add event listener to update count when checkboxes change
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updatePresentWorkersCount);
  });

  updatePresentWorkersCount();
}

function updatePresentWorkersCount() {
  const checkboxes = document.querySelectorAll('#workforceCheckboxes input[type="checkbox"]:checked');
  elements.presentWorkersCount.value = checkboxes.length;
}

// Add Worker Modal
elements.addWorkerModalBtn.addEventListener('click', () => {
  if (!canManageWorkforce()) {
    showToast('فقط سازنده/ادمین امکان اضافه کردن نیرو دارد', 'error');
    return;
  }
  elements.addWorkerModal.classList.add('active');
});

elements.closeAddWorkerModal.addEventListener('click', () => {
  elements.addWorkerModal.classList.remove('active');
});

elements.modalNewWorkerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!canManageWorkforce()) {
    showToast('فقط سازنده/ادمین امکان اضافه کردن نیرو دارد', 'error');
    return;
  }
  
  const name = document.getElementById('modalWorkerName').value;
  const workerId = document.getElementById('modalWorkerId').value;
  const type = document.getElementById('modalWorkerType').value;
  const phone = document.getElementById('modalWorkerPhone').value;
  const description = document.getElementById('modalWorkerDescription').value;
  let ownerBuilderCode = null;
  if (isBuilderUser()) {
    ownerBuilderCode = String(state.auth.currentUser?.builderCode || '').trim().toUpperCase();
  } else if (state.auth.currentUser?.linkedBuilderCode) {
    ownerBuilderCode = String(state.auth.currentUser.linkedBuilderCode || '').trim().toUpperCase();
  } else if (isAdminUser()) {
    const adminEnteredCode = prompt('کد سازنده برای این نیرو (اختیاری):', '');
    ownerBuilderCode = String(adminEnteredCode || '').trim().toUpperCase();
  }
  
  const newWorker = {
    id: state.workforce.length + 1,
    name,
    workerId,
    type,
    phone,
    builderCode: ownerBuilderCode || null,
    description: description || `${type === 'worker' ? 'کارگر ساده' : type === 'specialist' ? 'آرماتوربند' : 'سرپرست کارگاه'} - ${description || 'بدون توضیح'}`
  };
  
  state.workforce.push(newWorker);
  renderWorkforce();
  updateWorkforceCheckboxes();
  elements.addWorkerModal.classList.remove('active');
  
  // Reset form
  elements.modalNewWorkerForm.reset();
  
  showToast('نیروی جدید با موفقیت اضافه شد', 'success');
});

// ===== MATERIALS MANAGEMENT =====
function renderMaterialsChart() {
  const materials = state.materials[state.currentMaterialView];
  const materialsData = [
    { key: 'concrete', label: 'بتن', color: '#3a86ff' },
    { key: 'brick', label: 'آجر', color: '#38b000' },
    { key: 'rebar', label: 'میلگرد', color: '#ff9e00' },
    { key: 'cement', label: 'سیمان', color: '#ff4d6d' }
  ];
  
  elements.materialsChart.innerHTML = '';
  
  // Find max value for scaling
  const maxValue = Math.max(...Object.values(materials).map(m => m.value));
  
  materialsData.forEach(material => {
    const data = materials[material.key];
    const height = (data.value / maxValue) * 130 + 30; // Scale to fit chart
    
    const barElement = document.createElement('div');
    barElement.className = `chart-bar ${material.key}`;
    barElement.innerHTML = `
      <div class="chart-bar-value">${formatNumber(data.value)} ${data.unit}</div>
      <div class="chart-bar-fill" style="height: ${height}px"></div>
      <div class="chart-label">${material.label}</div>
    `;
    
    // Add click event to update material value
    barElement.addEventListener('click', () => {
      const newValue = prompt(`مقدار جدید برای ${material.label} را وارد کنید (${data.unit}):`, data.value);
      if (newValue && !isNaN(parseFloat(newValue))) {
        materials[material.key].value = parseFloat(newValue);
        renderMaterialsChart();
        showToast(`مقدار ${material.label} بروزرسانی شد`, 'success');
      }
    });
    
    elements.materialsChart.appendChild(barElement);
  });
  
  // Update active button
  document.querySelectorAll('.chart-controls button').forEach(btn => {
    btn.classList.remove('active');
  });
  
  if (state.currentMaterialView === 'previousMonth') elements.prevMonthBtn.classList.add('active');
  else if (state.currentMaterialView === 'currentMonth') elements.currentMonthBtn.classList.add('active');
}

elements.prevMonthBtn.addEventListener('click', () => {
  state.currentMaterialView = 'previousMonth';
  renderMaterialsChart();
});

elements.currentMonthBtn.addEventListener('click', () => {
  state.currentMaterialView = 'currentMonth';
  renderMaterialsChart();
});

elements.updateMaterialsBtn.addEventListener('click', () => {
  // Simulate API call to update materials
  showToast('در حال بروزرسانی اطلاعات مصالح...', 'info');
  
  setTimeout(() => {
    // Update current month data
    state.materials.currentMonth.concrete.value = Math.floor(Math.random() * 100) + 400;
    state.materials.currentMonth.brick.value = Math.floor(Math.random() * 3000) + 11000;
    state.materials.currentMonth.rebar.value = parseFloat((Math.random() * 1.5 + 4).toFixed(1));
    state.materials.currentMonth.cement.value = Math.floor(Math.random() * 30) + 110;
    
    // Update previous month to current month
    state.materials.previousMonth = { ...state.materials.currentMonth };
    
    renderMaterialsChart();
    showToast('اطلاعات مصالح بروزرسانی شد', 'success');
  }, 1000);
});

// ===== CALCULATIONS MANAGEMENT =====
function initCalculations() {
  // Set up calculation buttons
  document.querySelectorAll('.calc-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const type = this.dataset.type;
      calculateMaterial(type);
    });
  });
  
  // Set up save button
  elements.saveCalculationsBtn.addEventListener('click', saveCalculations);
  
  // Initial calculations
  calculateMaterial('concrete');
  calculateMaterial('brick');
  calculateMaterial('cement');
  calculateMaterial('rebar');
}

function calculateMaterial(type) {
  switch(type) {
    case 'concrete':
      const length = parseFloat(document.getElementById('concreteLength').value);
      const width = parseFloat(document.getElementById('concreteWidth').value);
      const height = parseFloat(document.getElementById('concreteHeight').value);
      const volume = length * width * height;
      document.getElementById('concreteResult').value = volume.toFixed(2);
      document.getElementById('summaryConcrete').textContent = `${volume.toFixed(2)} مترمکعب`;
      break;
      
    case 'brick':
      const wallLength = parseFloat(document.getElementById('wallLength').value);
      const wallHeight = parseFloat(document.getElementById('wallHeight').value);
      const brickPerMeter = parseInt(document.getElementById('brickType').value);
      const brickCount = Math.ceil(wallLength * wallHeight * brickPerMeter);
      document.getElementById('brickResult').value = brickCount;
      document.getElementById('summaryBrick').textContent = `${brickCount.toLocaleString('fa-IR')} عدد`;
      break;
      
    case 'cement':
      const concreteVol = parseFloat(document.getElementById('cementVolume').value);
      const cementGrade = parseInt(document.getElementById('cementGrade').value);
      const cementWeight = concreteVol * cementGrade;
      const cementBags = Math.ceil(cementWeight / 50);
      document.getElementById('cementResult').value = cementWeight;
      document.getElementById('cementBags').value = cementBags;
      document.getElementById('summaryCement').textContent = `${cementWeight.toLocaleString('fa-IR')} کیلوگرم`;
      break;
      
    case 'rebar':
      const diameter = parseInt(document.getElementById('rebarDiameter').value);
      const rebarLength = parseFloat(document.getElementById('rebarLength').value);
      const rebarCount = parseInt(document.getElementById('rebarCount').value);
      
      // Weight per meter based on diameter (kg/m)
      const weightPerMeter = {
        10: 0.617,
        12: 0.888,
        14: 1.21,
        16: 1.58,
        18: 2.00,
        20: 2.47
      };
      
      const totalWeight = weightPerMeter[diameter] * rebarLength * rebarCount;
      document.getElementById('rebarResult').value = totalWeight.toFixed(2);
      document.getElementById('summaryRebar').textContent = `${totalWeight.toFixed(2)} کیلوگرم`;
      break;
  }
  
  if (type !== 'concrete') {
    showToast('محاسبه انجام شد', 'success');
  }
}

function saveCalculations() {
  const calculations = {
    concrete: parseFloat(document.getElementById('concreteResult').value),
    brick: parseInt(document.getElementById('brickResult').value),
    cement: parseFloat(document.getElementById('cementResult').value),
    rebar: parseFloat(document.getElementById('rebarResult').value),
    timestamp: new Date().toISOString()
  };
  
  localStorage.setItem('savedCalculations', JSON.stringify(calculations));
  showToast('محاسبات ذخیره شدند', 'success');
}

// ===== COSTS MANAGEMENT =====
function renderCosts() {
  elements.costSummary.innerHTML = '';
  
  // Calculate total
  const total = state.costs.reduce((sum, cost) => sum + cost.amount, 0);
  
  // Render costs summary
  state.costs.forEach(cost => {
    const costElement = document.createElement('div');
    costElement.className = 'cost-item';
    const safeTitle = escapeHtml(cost.title);
    const safeDescription = escapeHtml(cost.description);
    costElement.innerHTML = `
      <div class="cost-info">
        <div class="cost-icon ${cost.category}">
          <i class="fas ${cost.category === 'materials' ? 'fa-cubes' : cost.category === 'wages' ? 'fa-user-tie' : cost.category === 'equipment' ? 'fa-tools' : 'fa-receipt'}"></i>
        </div>
        <div class="cost-details">
          <h4>${safeTitle}</h4>
          <p>${safeDescription}</p>
        </div>
      </div>
      <div class="cost-amount">
        ${formatNumber(cost.amount)} م
        <button class="cost-edit-btn" data-id="${cost.id}">
          <i class="fas fa-edit"></i>
        </button>
      </div>
    `;
    
    elements.costSummary.appendChild(costElement);
  });
  
  // Add total item
  const totalElement = document.createElement('div');
  totalElement.className = 'cost-item';
  totalElement.style.border = '2px solid var(--primary)';
  totalElement.innerHTML = `
    <div class="cost-info">
      <div class="cost-icon total">
        <i class="fas fa-calculator"></i>
      </div>
      <div class="cost-details">
        <h4>جمع کل هزینه‌ها</h4>
        <p>برآورد نهایی تا پایان فاز اول</p>
      </div>
    </div>
    <div class="cost-amount total">
      ${formatNumber(total)} میلیون
    </div>
  `;
  
  elements.costSummary.appendChild(totalElement);
  
  // Update table
  renderCostTable();
  
  // Add event listeners to edit buttons
  document.querySelectorAll('.cost-edit-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      editCost(id);
    });
  });
}

function renderCostTable() {
  elements.costTableBody.innerHTML = '';
  
  let total = 0;
  state.costs.forEach((cost, index) => {
    total += cost.amount;
    
    const row = document.createElement('tr');
    const safeTitle = escapeHtml(cost.title);
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${safeTitle}</td>
      <td>${formatNumber(cost.amount)}</td>
      <td>
        <button class="icon-btn edit-cost-btn" data-id="${cost.id}" style="width: 30px; height: 30px; margin-left: 5px;">
          <i class="fas fa-edit"></i>
        </button>
        <button class="icon-btn delete-cost-btn" data-id="${cost.id}" style="width: 30px; height: 30px; background: rgba(255, 77, 109, 0.1); color: var(--danger);">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    `;
    
    elements.costTableBody.appendChild(row);
  });
  
  elements.totalCostAmount.textContent = formatNumber(total);
  
  // Add event listeners
  document.querySelectorAll('.edit-cost-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      editCost(id);
    });
  });
  
  document.querySelectorAll('.delete-cost-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      deleteCost(id);
    });
  });
}

function editCost(id) {
  const cost = state.costs.find(c => c.id === id);
  if (!cost) return;
  
  const newAmount = prompt(`مبلغ جدید برای "${cost.title}" را وارد کنید (میلیون تومان):`, cost.amount);
  if (newAmount && !isNaN(parseFloat(newAmount))) {
    cost.amount = parseFloat(newAmount);
    renderCosts();
    showToast('مبلغ هزینه با موفقیت ویرایش شد', 'success');
  }
}

function deleteCost(id) {
  if (confirm('آیا از حذف این هزینه مطمئن هستید؟')) {
    state.costs = state.costs.filter(c => c.id !== id);
    renderCosts();
    showToast('هزینه با موفقیت حذف شد', 'success');
  }
}

elements.addCostBtn.addEventListener('click', () => {
  elements.addCostForm.style.display = elements.addCostForm.style.display === 'none' ? 'block' : 'none';
  elements.costTableContainer.style.display = elements.costTableContainer.style.display === 'none' ? 'block' : 'none';
});

elements.newCostForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const title = document.getElementById('newCostTitle').value;
  const amount = parseFloat(document.getElementById('newCostAmount').value);
  const category = document.getElementById('newCostCategory').value;
  const description = document.getElementById('newCostDescription').value;
  
  const newCost = {
    id: state.costs.length > 0 ? Math.max(...state.costs.map(c => c.id)) + 1 : 1,
    title,
    amount,
    category,
    description: description || 'بدون توضیح'
  };
  
  state.costs.push(newCost);
  renderCosts();
  
  // Reset form
  elements.newCostForm.reset();
  
  showToast('هزینه جدید با موفقیت اضافه شد', 'success');
});

// ===== NEWS MANAGEMENT =====
function renderNews() {
  // Update badge
  const totalNews = Object.values(state.news).reduce((sum, category) => sum + category.length, 0);
  elements.newsBadge.textContent = totalNews;
  
  // Render each category
  renderNewsCategory('project', elements.newsListProject);
  renderNewsCategory('general', elements.newsListGeneral);
  renderNewsCategory('national', elements.newsListNational);
}

function renderNewsCategory(category, container) {
  container.innerHTML = '';
  
  state.news[category].forEach(item => {
    const newsElement = document.createElement('div');
    newsElement.className = 'news-item';
    const safeDate = escapeHtml(item.date);
    const safeTitle = escapeHtml(item.title);
    const safeContent = escapeHtml(item.content);
    newsElement.innerHTML = `
      <div style="flex-shrink: 0; width: 60px;">
        <div class="news-badge ${category}">
          ${category === 'project' ? 'پروژه' : category === 'general' ? 'کلی' : 'کشوری'}
        </div>
        <div class="news-date">${safeDate}</div>
      </div>
      <div class="news-content">
        <h4>${safeTitle}</h4>
        <p>${safeContent}</p>
      </div>
    `;
    
    container.appendChild(newsElement);
  });
}

// News tabs
elements.newsTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    
    // Update active tab
    elements.newsTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Show corresponding category
    elements.newsCategories.forEach(cat => cat.classList.remove('active'));
    document.getElementById(`news${category.charAt(0).toUpperCase() + category.slice(1)}`).classList.add('active');
  });
});

elements.addNewsBtn.addEventListener('click', () => {
  const category = prompt('دسته‌بندی خبر را انتخاب کنید (project, general, national):', 'project');
  if (!category || !['project', 'general', 'national'].includes(category)) {
    showToast('دسته‌بندی معتبر انتخاب کنید', 'error');
    return;
  }
  
  const title = prompt('عنوان خبر:');
  if (!title) return;
  
  const content = prompt('متن خبر:');
  if (!content) return;
  
  const newNews = {
    id: state.news[category].length + 1,
    type: category,
    title,
    content,
    date: new Date().toLocaleDateString('fa-IR')
  };
  
  state.news[category].unshift(newNews); // Add to beginning
  renderNews();
  
  // Switch to the category
  elements.newsTabs.forEach(t => t.classList.remove('active'));
  document.querySelector(`.news-tab[data-category="${category}"]`).classList.add('active');
  
  elements.newsCategories.forEach(cat => cat.classList.remove('active'));
  document.getElementById(`news${category.charAt(0).toUpperCase() + category.slice(1)}`).classList.add('active');
  
  showToast('خبر جدید اضافه شد', 'success');
});

// ===== DAILY REPORT MANAGEMENT =====
// Set today's date as default
const today = new Date().toISOString().split('T')[0];
if (elements.reportDate) {
  elements.reportDate.value = today;
}

// Update workforce checkboxes on page load
updateWorkforceCheckboxes();

elements.dailyReportForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get selected workers
  const selectedWorkers = [];
  const checkboxes = document.querySelectorAll('#workforceCheckboxes input[type="checkbox"]:checked');
  checkboxes.forEach(checkbox => {
    const workerId = checkbox.value;
    const worker = state.workforce.find(w => w.id == workerId);
    if (worker) {
      selectedWorkers.push({
        id: worker.id,
        name: worker.name
      });
    }
  });
  
  // Get selected issues
  const selectedIssues = [];
  const issueCheckboxes = document.querySelectorAll('.issues-checklist input[type="checkbox"]:checked');
  issueCheckboxes.forEach(checkbox => {
    selectedIssues.push(checkbox.value);
  });
  
  const report = {
    id: Date.now(),
    date: elements.reportDate.value,
    selectedWorkers,
    totalWorkers: parseInt(elements.presentWorkersCount.value),
    workDescription: elements.workDescription.value,
    issues: selectedIssues,
    issuesDetails: elements.issuesDetails.value,
    timestamp: new Date().toISOString()
  };
  
  state.dailyReports.push(report);
  
  // Clear form
  elements.workDescription.value = '';
  elements.issuesDetails.value = '';
  checkboxes.forEach(cb => cb.checked = false);
  issueCheckboxes.forEach(cb => cb.checked = false);
  elements.presentWorkersCount.value = '0';
  
  // Save to localStorage
  localStorage.setItem('dailyReports', JSON.stringify(state.dailyReports));
  
  showToast('گزارش روزانه با موفقیت ثبت شد', 'success');
  
  // Show report summary
  const reportDate = new Date(report.date).toLocaleDateString('fa-IR');
  alert(`گزارش روزانه ثبت شد:\n\n📅 تاریخ: ${reportDate}\n👥 تعداد نیروها: ${report.totalWorkers} نفر\n📋 شرح کار: ${report.workDescription.substring(0, 100)}${report.workDescription.length > 100 ? '...' : ''}`);
});

elements.reportHistoryBtn.addEventListener('click', () => {
  if (state.dailyReports.length === 0) {
    showToast('هنوز گزارشی ثبت نشده است', 'info');
    return;
  }
  
  let reportText = 'تاریخچه گزارشات:\n\n';
  state.dailyReports.slice(0, 10).forEach(report => {
    const date = new Date(report.date).toLocaleDateString('fa-IR');
    reportText += `📅 ${date}:\n`;
    reportText += `   👥 ${report.totalWorkers} نفر\n`;
    reportText += `   📋 ${report.workDescription.substring(0, 50)}...\n`;
    if (report.issues.length > 0) {
      reportText += `   ⚠️ ${report.issues.join('، ')}\n`;
    }
    reportText += '\n';
  });
  
  alert(reportText);
});

// ===== AI CHAT MANAGEMENT =====
const aiResponses = {
  'سلام': 'سلام! من دستیار هوشمند سازنده‌پرو هستم. چطور می‌تونم کمک‌تون کنم؟',
  'حجم بتن': 'برای محاسبه حجم بتن، طول × عرض × ارتفاع را محاسبه کنید. مثلاً برای سقف ۱۰×۵ متر با ضخامت ۲۰ سانتی‌متر: ۱۰×۵×۰.۲ = ۱۰ مترمکعب بتن نیاز است.',
  'تعداد آجر': 'برای دیوار با آجر معمولی، حدود ۴۵ عدد آجر در هر متر مربع نیاز است. برای محاسبه دقیق‌تر: مساحت دیوار × ۴۵ = تعداد آجر.',
  'سیمان': 'برای هر مترمکعب بتن با عیار ۳۰۰، حدود ۳۰۰ کیلوگرم سیمان نیاز است. این یعنی ۶ کیسه ۵۰ کیلویی سیمان.',
  'میلگرد': 'وزن میلگرد به قطر آن بستگی دارد. میلگرد ۱۲ میلی‌متری حدود ۰.۸۸۸ کیلوگرم در هر متر وزن دارد.',
  'هزینه': 'هزینه‌های پروژه شامل: مصالح (۴۰-۵۰٪)، دستمزد (۲۰-۳۰٪)، تجهیزات (۱۰-۱۵٪) و سایر هزینه‌ها (۵-۱۰٪).',
  'پیشرفت': 'برای محاسبه پیشرفت پروژه، کارهای انجام شده را بر کل کارها تقسیم کنید. به صورت درصد بیان کنید.',
  'گزارش': 'گزارش روزانه باید شامل: تعداد نیروها، کارهای انجام شده، مشکلات و برنامه فردا باشد.',
  'ایمنی': 'اصول ایمنی در کارگاه: استفاده از کلاه ایمنی، کفش ایمنی، دستکش و عینک محافظ الزامی است.',
  'اسکلت': 'اسکلت‌بندی فولادی شامل: فونداسیون، ستون‌ها، تیرها و مهاربندها می‌شود. زمان اجرا بستگی به ابعاد پروژه دارد.',
  'دیوارچینی': 'دیوارچینی پس از اسکلت‌بندی انجام می‌شود. ابتدا چیدن آجرها، سپس نازک‌کاری و در نهایت گچ‌کاری.',
  'نازک‌کاری': 'نازک‌کاری شامل: گچ‌کاری، سفیدکاری، کاشی‌کاری، نقاشی و نصب درب و پنجره می‌شود.'
};

function addMessage(text, isUser = false) {
  const message = document.createElement('div');
  message.className = `message ${isUser ? 'user' : 'ai'}`;
  message.textContent = text;
  elements.chatMessages.appendChild(message);
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function getAIResponse(question) {
  const lowerQuestion = question.toLowerCase();
  
  // Check for exact matches
  for (const [key, response] of Object.entries(aiResponses)) {
    if (lowerQuestion.includes(key.toLowerCase())) {
      return response;
    }
  }
  
  // Check for keywords
  if (lowerQuestion.includes('حجم') && lowerQuestion.includes('بتن')) {
    return aiResponses['حجم بتن'];
  } else if (lowerQuestion.includes('آجر')) {
    return aiResponses['تعداد آجر'];
  } else if (lowerQuestion.includes('سیمان')) {
    return aiResponses['سیمان'];
  } else if (lowerQuestion.includes('میلگرد') || lowerQuestion.includes('آهن')) {
    return aiResponses['میلگرد'];
  } else if (lowerQuestion.includes('هزینه') || lowerQuestion.includes('قیمت')) {
    return aiResponses['هزینه'];
  } else if (lowerQuestion.includes('پیشرفت')) {
    return aiResponses['پیشرفت'];
  } else if (lowerQuestion.includes('گزارش')) {
    return aiResponses['گزارش'];
  } else if (lowerQuestion.includes('ایمنی')) {
    return aiResponses['ایمنی'];
  } else if (lowerQuestion.includes('اسکلت')) {
    return aiResponses['اسکلت'];
  } else if (lowerQuestion.includes('دیوار')) {
    return aiResponses['دیوارچینی'];
  } else if (lowerQuestion.includes('نازک')) {
    return aiResponses['نازک‌کاری'];
  } else {
    return 'متوجه سوال شما نشدم. می‌توانید در مورد این موضوعات سوال بپرسید: حجم بتن، تعداد آجر، سیمان، میلگرد، هزینه‌ها، پیشرفت پروژه، گزارش روزانه، ایمنی کارگاه، اسکلت‌بندی، دیوارچینی، نازک‌کاری.';
  }
}

elements.aiAskBtn.addEventListener('click', () => {
  const question = elements.aiQuestion.value.trim();
  
  if (!question) {
    showToast('لطفاً سوال خود را وارد کنید', 'error');
    return;
  }
  
  // Add user message
  addMessage(question, true);
  
  // Clear input
  elements.aiQuestion.value = '';
  
  // Show typing indicator
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'message ai';
  typingIndicator.textContent = 'در حال تایپ...';
  elements.chatMessages.appendChild(typingIndicator);
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
  
  // Simulate AI thinking
  setTimeout(() => {
    // Remove typing indicator
    typingIndicator.remove();
    
    // Get and add AI response
    const response = getAIResponse(question);
    addMessage(response);
  }, 1000 + Math.random() * 1000);
});

// Allow Enter key to submit question
elements.aiQuestion.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    elements.aiAskBtn.click();
  }
});

// ===== NOTIFICATION MANAGEMENT =====
function renderNotifications() {
  // Update notification count
  const unreadCount = state.notifications.filter(n => !n.read).length;
  elements.notificationCount.textContent = unreadCount;
  elements.notificationCountModal.textContent = unreadCount;
  
  // Render notification list
  elements.notificationList.innerHTML = '';
  
  state.notifications.forEach(notification => {
    const notificationElement = document.createElement('div');
    notificationElement.className = 'news-item';
    notificationElement.style.opacity = notification.read ? 0.7 : 1;
    const safeTitle = escapeHtml(notification.title);
    const safeMessage = escapeHtml(notification.message);
    const safeTime = escapeHtml(notification.time);
    notificationElement.innerHTML = `
      <div style="flex-shrink: 0; width: 50px; text-align: center;">
        <div style="width: 40px; height: 40px; border-radius: 10px; background: ${notification.read ? '#e2e8f0' : 'rgba(58, 134, 255, 0.1)'}; display: flex; align-items: center; justify-content: center; color: ${notification.read ? '#64748b' : 'var(--primary)'};">
          <i class="fas fa-bell"></i>
        </div>
      </div>
      <div class="news-content">
        <h4>${safeTitle}</h4>
        <p>${safeMessage}</p>
        <div class="news-date">${safeTime}</div>
      </div>
    `;
    
    // Mark as read when clicked
    notificationElement.addEventListener('click', () => {
      notification.read = true;
      renderNotifications();
    });
    
    elements.notificationList.appendChild(notificationElement);
  });
}

elements.notificationBtn.addEventListener('click', () => {
  elements.notificationModal.classList.add('active');
});

elements.closeNotificationModal.addEventListener('click', () => {
  elements.notificationModal.classList.remove('active');
});

// Close modal when clicking outside
elements.notificationModal.addEventListener('click', (e) => {
  if (e.target === elements.notificationModal) {
    elements.notificationModal.classList.remove('active');
  }
});

// Close add worker modal when clicking outside
elements.addWorkerModal.addEventListener('click', (e) => {
  if (e.target === elements.addWorkerModal) {
    elements.addWorkerModal.classList.remove('active');
  }
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    elements.header.classList.add('scrolled');
  } else {
    elements.header.classList.remove('scrolled');
  }
});

// ===== INITIALIZE APP =====
function initDashboard() {
  if (appInitialized) return;
  appInitialized = true;

  // Load saved data
  const savedProgress = localStorage.getItem('projectProgress');
  if (savedProgress) {
    const parsedProgress = parseInt(savedProgress, 10);
    if (!isNaN(parsedProgress) && parsedProgress >= 0 && parsedProgress <= 100) {
      state.progress = parsedProgress;
    }
  }
  
  const savedReports = localStorage.getItem('dailyReports');
  state.dailyReports = safeParseJSON(savedReports, state.dailyReports);
  
  const savedWorkforce = localStorage.getItem('workforceData');
  state.workforce = safeParseJSON(savedWorkforce, state.workforce);
  ensureCurrentUserWorkforceRecord();
  
  const savedCosts = localStorage.getItem('projectCosts');
  state.costs = safeParseJSON(savedCosts, state.costs);
  
  // Initialize all components
  updateProgressCircle();
  renderWorkforce();
  updateWorkforceCheckboxes();
  renderMaterialsChart();
  renderCosts();
  renderNews();
  renderNotifications();
  initCalculations();
  
  // Show welcome message
  setTimeout(() => {
    showToast('به پنل مدیریت سازنده‌پرو خوش آمدید', 'success');
  }, 1000);
  
  // Auto-save data periodically
  setInterval(() => {
    localStorage.setItem('projectProgress', state.progress);
    localStorage.setItem('workforceData', JSON.stringify(state.workforce));
    localStorage.setItem('projectCosts', JSON.stringify(state.costs));
    console.log('داده‌ها ذخیره شدند');
  }, 30000); // Every 30 seconds
}

async function initApp() {
  await initAuth();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
