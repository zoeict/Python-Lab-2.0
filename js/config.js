// =========================================================================
// PYTHON LAB v7.1 — CONFIG, CONSTANTS & GLOBAL STATE
// =========================================================================
const APP_TERM = 't2';
const APP_VERSION = '2026.12.04-t2-v9.12.1';
const APP_VERSION_LABEL = 'Python Lab V3';
const APP_UPDATED_AT = '2026-12-04  19:02:00';

// ⚠️ 請將下方換成「下學期專用 Google Sheet」部署後的新 Apps Script Web App 網址
const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwAduJfNWUg6I2fxL0-wPoYDPzWs6QqK9CFg_V0F2r_yfoiC_mQa1UsrRDpCr5v5N8LsA/exec";
const GOOGLE_CLIENT_ID = "13333491283-9l610elv8e5vqglneb26nq9risf8i11a.apps.googleusercontent.com";
const ALLOWED_DOMAIN = "frcss.edu.hk";

const TEACHER_EMAILS = ['cot@frcss.edu.hk'];
const ALLOWED_STUDENT_WHITELIST = { 'co.zoee@gmail.com': '周同學' };

const ACTIVE_USER_KEY = 'hkdse_py_t2_user';
const GAS_URL_KEY = 'hkdse_py_t2_gas_url';
const GOOGLE_CID_KEY = 'hkdse_py_t2_google_cid';
const ALLOWED_DOM_KEY = 'hkdse_py_t2_allowed_dom';
const THEME_KEY = 'pl_t2_theme';
const SIDEBAR_KEY = 'pl_t2_desktop_sidebar_open';
const SESSION_LOGIN_AT_KEY = 'hkdse_py_t2_login_at';
const SESSION_DURATION_MS = 2 * 60 * 60 * 1000;
const SESSION_WARN_BEFORE_MS = 5 * 60 * 1000;

function getGasUrl() {
  return GAS_WEBAPP_URL;
}
function getGoogleClientId() {
  return GOOGLE_CLIENT_ID;
}
function getAllowedDomain() {
  return ALLOWED_DOMAIN;
}

const LESSON_SHORT_TITLES = {
  1: "順序結構與變量交換",
  2: "條件判斷與多分支",
  2.5: "進階嵌套選擇與縮排",
  3: "條件循環與結束值",
  4: "計數循環與累加器",
  5: "一維陣列與反轉",
  6: "平行列表與頻數統計",
  7: "線性檢索",
  8: "極值與排序檢查",
  9: "陣列刪除與插入",
  10: "一維陣列綜合",
  11: "程式錯誤與除錯",
  12: "嵌套循環與效率",
  13: "二維陣列基礎",
  14: "二維陣列綜合實戰",
  15: "子程式與模組化",
  16: "變量範圍與參數傳遞",
  17: "堆疊結構",
  18: "線性與循環隊列",
  19: "鏈表結構",
  20: "對分檢索",
  21: "冒泡與選擇排序",
  22: "插入排序與列表合併",
  23: "字串處理與檔案讀寫"
};

const PRACTICE_TAXONOMY = [
  { catNum: 3, catKey: "TOPIC_C_2D", catTitle: "二維陣列與巢狀循環", subs: [["3.1", "二維陣列概念"], ["3.3", "巢狀循環找輸出"]] },
  { catNum: 4, catKey: "TOPIC_C_SUB", catTitle: "子程式與模組化", subs: [["4.1", "參數與作用域"], ["4.3", "子程式找輸出"]] },
  { catNum: 5, catKey: "TOPIC_C_DS", catTitle: "數據結構", subs: [["5.1", "堆疊隊列與鏈表"], ["5.3", "數據結構找輸出"]] },
  { catNum: 6, catKey: "TOPIC_C_SORT_FILE", catTitle: "檢索、排序與檔案", subs: [["6.1", "檢索與三大排序"], ["6.2", "檢索排序實作"], ["6.3", "字串與檔案讀寫"]] }
];

const state = {
  pyodide: null,
  pyodideReady: false,
  theme: (() => { try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; } })(),
  desktopSidebarOpen: (() => { try { return localStorage.getItem(SIDEBAR_KEY) !== '0'; } catch (e) { return true; } })(),
  tab: 'home', // 'home' | 'graded' | 'textbook' | 'extra' | 'sandbox'
  filter: 'all', // 'all' | 'todo' | 'passed'
  bookFilter: '全部',
  drawerSearch: '',
  dryRunVisible: false,
  student: null,
  completed: {},
  passedCode: {},
  attempts: {},
  xp: 0,
  penalty: 0,
  tabSwitches: 0,
  awaySeconds: 0,
  hiddenAt: null,
  soundOn: true,
  term2OpenByTeacher: false,
  teacherShowAnswer: false,
  lastPasteBlocked: false,
  activeId: { graded: '', textbook: '', extra: '' },
  userPicked: { graded: false, textbook: false, extra: false },
  activeSubCode: '3.1',
  dqStep: 1,
  dqPartADone: false,
  selectedMcq: null,
  selectedMcqB: null,
  selectedExtraOpt: '',
  extraAiFlags: {},
  extraBusy: false,
  teacherAnsCache: {},
  teacherProfilesMap: null,
  selectedTargetEmail: ''
};

// Module state stores (textbook & extra practice)
const tbState = { done: {} };
const practiceState = { done: {}, attempts: {} };

// In-memory drafts
const _memDrafts = {};
function saveDraft(scope, id, val) {
  if (!id) return;
  _memDrafts[`${scope}_${id}`] = String(val == null ? '' : val);
}
function loadDraft(scope, id) {
  if (!id) return null;
  const k = `${scope}_${id}`;
  return Object.prototype.hasOwnProperty.call(_memDrafts, k) ? _memDrafts[k] : null;
}
function clearDraft(scope, id) {
  if (!id) return;
  delete _memDrafts[`${scope}_${id}`];
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isTeacherUser() {
  return Boolean(
    state.student &&
    state.student.verifiedGoogle &&
    TEACHER_EMAILS.includes(String(state.student.email || '').trim().toLowerCase())
  );
}

function getIdToken() {
  if (state.student && state.student.idToken) return state.student.idToken;
  try { return sessionStorage.getItem('hkdse_py_id_token') || ''; } catch (e) { return ''; }
}

function getVisiblePracticeBank() {
  return (typeof PRACTICE_BANK !== 'undefined' && Array.isArray(PRACTICE_BANK))
    ? PRACTICE_BANK.filter((q) => !q.hidden || isTeacherUser())
    : [];
}

function getChapterStats(ch) {
  const items = (typeof LEVELS !== 'undefined' ? LEVELS : []).filter((l) => Number(l.ch) === Number(ch));
  const done = items.filter((l) => state.completed[l.id]).length;
  return { total: items.length, done, cleared: done === items.length && items.length > 0 };
}

function isTerm1AllCleared() {
  const t1Chs = (typeof LESSONS !== 'undefined' ? LESSONS : []).filter((l) => l.term === 1).map((l) => l.ch);
  return t1Chs.length > 0 && t1Chs.every((c) => getChapterStats(c).cleared);
}

function isTerm2UnlockedForStudent() {
  if (isTeacherUser()) return true;
  return Boolean(state.term2OpenByTeacher) && isTerm1AllCleared();
}

function getLessonByCh(ch) {
  return (typeof LESSONS !== 'undefined' && Array.isArray(LESSONS))
    ? (LESSONS.find((l) => Number(l.ch) === Number(ch)) || null)
    : null;
}

function isChapterUnlocked(ch) {
  const list = (typeof LESSONS !== 'undefined' && Array.isArray(LESSONS)) ? LESSONS : [];
  const idx = list.findIndex((l) => Number(l.ch) === Number(ch));
  if (idx <= 0) return true;
  if (isTeacherUser()) return true;
  return getChapterStats(list[idx - 1].ch).cleared;
}

function getClearedLessonCount() {
  const list = (typeof LESSONS !== 'undefined' && Array.isArray(LESSONS)) ? LESSONS : [];
  let c = 0;
  for (let i = 0; i < list.length; i++) {
    if (getChapterStats(list[i].ch).cleared) c++;
  }
  return c;
}

// Pick the first uncompleted question for any module
function pickFirstTodoId(mod) {
  if (mod === 'quest' || mod === 'graded') {
    const list = (typeof LEVELS !== 'undefined' && Array.isArray(LEVELS)) ? LEVELS : [];
    if (!list.length) return '';
    const todo = list.find((q) => isChapterUnlocked(q.ch) && !state.completed[q.id]);
    return (todo || list[0]).id;
  }
  if (mod === 'textbook') {
    const list = (typeof TEXTBOOK_EXAMPLES !== 'undefined' && Array.isArray(TEXTBOOK_EXAMPLES)) ? TEXTBOOK_EXAMPLES : [];
    if (!list.length) return '';
    const todo = list.find((q) => !tbState.done[q.id]);
    return (todo || list[0]).id;
  }
  if (mod === 'practice' || mod === 'extra') {
    const list = getVisiblePracticeBank();
    if (!list.length) return '';
    const todo = list.find((q) => !practiceState.done[q.id]);
    const pick = todo || list[0];
    if (pick && pick.subCode) state.activeSubCode = pick.subCode;
    return pick.id;
  }
  return '';
}

const TEXTBOOK_STRUCT_CATS = ["全部", "嵌套 if", "while／for 循環", "2D List", "子程式 (def)", "數據結構", "檢索與排序", "字串與檔案"];
const TEXTBOOK_STRUCT_MAP = {"XC-CP-3.1": "嵌套 if", "XC-01": "while／for 循環", "XC-02": "while／for 循環", "XC-03": "while／for 循環", "WB-XC1": "while／for 循環", "WB-XC3": "while／for 循環", "XC-CP-1.2": "while／for 循環", "XC-CP-1.4a": "while／for 循環", "XC-CP-1.4b": "while／for 循環", "XC-EX-1.1": "while／for 循環", "XC-04": "2D List", "XC-05": "2D List", "XC-06": "2D List", "XC-CP-1.8": "2D List", "XC-CP-3.2": "2D List", "XC-CP-3.3a": "2D List", "XC-EX-3.5": "2D List", "XC-07": "子程式 (def)", "XC-08": "子程式 (def)", "XC-CP-4.3": "子程式 (def)", "XC-EX-4.3": "子程式 (def)", "XC-EX-4.4": "子程式 (def)", "WB-XC9": "子程式 (def)", "XC-09": "數據結構", "XC-10": "數據結構", "XC-11": "數據結構", "XC-12": "數據結構", "WB-XC5": "數據結構", "XC-EX-5.1": "數據結構", "XC-EX-5.3": "數據結構", "XC-EX-5.5": "數據結構", "XC-13": "檢索與排序", "XC-14": "檢索與排序", "XC-15": "檢索與排序", "XC-16": "檢索與排序", "WB-XC6": "檢索與排序", "XC-CP-3.4": "檢索與排序", "XC-CP-6.1": "檢索與排序", "XC-CP-6.2": "檢索與排序", "XC-17": "字串與檔案", "XC-CP-1.6": "字串與檔案", "XC-CP-7.1": "字串與檔案", "XC-CP-7.2": "字串與檔案", "XC-EX-7.4": "字串與檔案"};
function getTextbookStructCat(ex) {
  if (!ex) return TEXTBOOK_STRUCT_CATS[1] || '其他';
  if (TEXTBOOK_STRUCT_MAP[ex.id]) return TEXTBOOK_STRUCT_MAP[ex.id];
  const txt = `${ex.title || ''} ${ex.concept || ''}`;
  if (/二維|2D/i.test(txt)) return TEXTBOOK_STRUCT_CATS.includes('2D List') ? '2D List' : 'List 列表';
  if (/嵌套.*if|嵌套條件/i.test(txt)) return '嵌套 if';
  if (/while/i.test(txt)) return TEXTBOOK_STRUCT_CATS.includes('while 循環') ? 'while 循環' : 'while／for 循環';
  if (/for/i.test(txt)) return TEXTBOOK_STRUCT_CATS.includes('for 循環') ? 'for 循環' : 'while／for 循環';
  if (/列表|陣列|List/i.test(txt)) return TEXTBOOK_STRUCT_CATS.includes('List 列表') ? 'List 列表' : '數據結構';
  if (/if|條件|選擇/i.test(txt)) return TEXTBOOK_STRUCT_CATS.includes('if 條件') ? 'if 條件' : '嵌套 if';
  return TEXTBOOK_STRUCT_CATS[1] || '其他';
}
