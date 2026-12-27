// =========================================================
// 1. DATA & LOCALSTORAGE (Phone & PC Local Storage)
// =========================================================
const STORAGE_KEY = 'seba_class_x_android_v1';
const THEME_KEY = 'seba_dashboard_theme_v2';
const STREAK_KEY = 'seba_class_x_streak_v1';

function getStreak() {
  try {
    const s = JSON.parse(localStorage.getItem(STREAK_KEY) || '{}');
    return s.count || 1;
  } catch (e) { return 1; }
}

function bumpStreak() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const s = JSON.parse(localStorage.getItem(STREAK_KEY) || '{}');
    if (s.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.count = s.lastDate === yesterday ? (s.count || 0) + 1 : 1;
      s.lastDate = today;
      localStorage.setItem(STREAK_KEY, JSON.stringify(s));
    }
  } catch (e) {}
}

const makeItem = (id, group, title, marks = 5) => ({
  id, group, title, marks, learned: false, revised: false, notes: ''
});

function getDefaultData() {
  return [
    {
      id: 'bengali',
      name: 'Bengali (MIL)',
      shortName: 'Bengali',
      icon: 'book-a',
      topics: [
        makeItem('bn-1', 'গদ্যাংশ (Prose)', 'সাগর সঙ্গমে নবকুমার', 5),
        makeItem('bn-2', 'গদ্যাংশ (Prose)', 'নবযুগ বাংলার', 4),
        makeItem('bn-3', 'গদ্যাংশ (Prose)', 'বলাই', 5),
        makeItem('bn-4', 'গদ্যাংশ (Prose)', 'অরুনিমা সিনহা : আত্মবিশ্বাস ও সাহসের অন্য এক নাম', 6),
        makeItem('bn-5', 'গদ্যাংশ (Prose)', 'তোতা কাহিনী', 5),
        makeItem('bn-6', 'গদ্যাংশ (Prose)', 'কম্পিউটার কথা', 4),
        makeItem('bn-7', 'গদ্যাংশ (Prose)', 'ইন্টারনেট কথকতা', 4),
        makeItem('bn-8', 'গদ্যাংশ (Prose)', 'আদরিণী', 5),
        makeItem('bn-9', 'গদ্যাংশ (Prose)', 'এসো উদ্যোক্তা হই', 4),
        makeItem('bn-10', 'পদ্যাংশ (Poetry)', 'প্রার্থনা', 5),
        makeItem('bn-11', 'পদ্যাংশ (Poetry)', 'প্রতিনিধি', 4),
        makeItem('bn-12', 'পদ্যাংশ (Poetry)', 'গ্রাম্যছবি', 4),
        makeItem('bn-13', 'পদ্যাংশ (Poetry)', 'বিজয়া - দশমী', 5),
        makeItem('bn-14', 'পদ্যাংশ (Poetry)', 'আবার আসিব ফিরে', 5),
        makeItem('bn-15', 'ব্যাকরণ (Grammar)', 'বাক্য পরিবর্তন (সরল, যৌগিক, জটিল)', 4),
        makeItem('bn-16', 'ব্যাকরণ (Grammar)', 'বিরাম চিহ্নের ব্যবহার', 2),
        makeItem('bn-17', 'ব্যাকরণ (Grammar)', 'নত্ববিধি', 2),
        makeItem('bn-18', 'ব্যাকরণ (Grammar)', 'ষত্ববিধি', 2),
        makeItem('bn-19', 'ব্যাকরণ (Grammar)', 'প্রত্যয়', 3),
        makeItem('bn-20', 'ব্যাকরণ (Grammar)', 'বাকসংকোচন', 2),
        makeItem('bn-21', 'ব্যাকরণ (Grammar)', 'সমাস', 4),
        makeItem('bn-22', 'ব্যাকরণ (Grammar)', 'সন্ধি', 3),
        makeItem('bn-23', 'ব্যাকরণ (Grammar)', 'বাগ্ধারা', 2),
        makeItem('bn-24', 'Writing & Reading', 'ভাব সম্প্রসারণ / আবেদন পত্র লেখন', 6),
        makeItem('bn-25', 'Writing & Reading', 'রচনা', 10),
        makeItem('bn-26', 'Writing & Reading', 'দ্রুত পঠন', 5),
        makeItem('bn-27', 'Writing & Reading', 'অপঠিত গদ্যাংশ', 8),
        makeItem('bn-28', 'Group B (Final)', 'অরণ্য প্রেমিক: লবটুলিয়ার কাহিনি', 5),
        makeItem('bn-29', 'Group B (Final)', 'জীবন সংগীত', 5),
        makeItem('bn-30', 'Group B (Final)', 'কাণ্ডারী হুছিয়ার', 5),
        makeItem('bn-31', 'Group B (Final)', 'বিপরীত শব্দ', 2),
        makeItem('bn-32', 'Group B (Final)', 'বচন', 2),
        makeItem('bn-33', 'Group B (Final)', 'প্রবাদ-প্রবচন', 2),
        makeItem('bn-34', 'Group B (Final)', 'অশুদ্ধি সংশোধন', 2),
        makeItem('bn-35', 'Group B (Final)', 'বাগ্বিধি', 2),
      ]
    },
    {
      id: 'english',
      name: 'English (2nd Lang)',
      shortName: 'English',
      icon: 'languages',
      topics: [
        makeItem('en-1', 'Reading', 'Reading Comprehension - Seen Passage', 10),
        makeItem('en-2', 'Reading', 'Reading Comprehension - Unseen Passage', 10),
        makeItem('en-3', 'Writing', 'Translation / Substance Writing (Prose)', 6),
        makeItem('en-4', 'Writing', 'Essay / Story Writing', 8),
        makeItem('en-5', 'Writing', 'Letter Writing / Report Writing', 6),
        makeItem('en-6', 'Grammar', 'Determiners', 2),
        makeItem('en-7', 'Grammar', 'Tense Forms', 3),
        makeItem('en-8', 'Grammar', 'Voice', 2),
        makeItem('en-9', 'Grammar', 'Narration', 2),
        makeItem('en-10', 'Grammar', 'Preposition', 2),
        makeItem('en-11', 'Grammar', 'Vocabulary', 2),
        makeItem('en-12', 'Grammar', 'Synthesis of Sentences', 2),
        makeItem('en-13', 'Grammar', 'Verb Phrases', 2),
        makeItem('en-14', 'Grammar', 'Sentence Correction (Clauses, Modals, etc.)', 3),
        makeItem('en-15', 'Prose (First Flight)', '1. A Letter to God', 6),
        makeItem('en-16', 'Prose (First Flight)', '2. Nelson Mandela: Long Walk to Freedom', 6),
        makeItem('en-17', 'Prose (First Flight)', '3. Glimpses of India (Coorg)', 4),
        makeItem('en-18', 'Prose (First Flight)', '3. Glimpses of India (Tea from Assam)', 4),
        makeItem('en-19', 'Prose (First Flight)', '4. Madam Rides the Bus', 5),
        makeItem('en-20', 'Poetry (First Flight)', '1. A Tiger in the Zoo', 3),
        makeItem('en-21', 'Poetry (First Flight)', '2. Amanda!', 3),
        makeItem('en-22', 'Poetry (First Flight)', '3. Animals', 3),
        makeItem('en-23', 'Poetry (First Flight)', '4. The Ball Poem', 3),
        makeItem('en-24', 'Poetry (First Flight)', '5. The Tale of Custard the Dragon', 3),
        makeItem('en-25', 'Supplementary', '1. The Midnight Visitor', 4),
        makeItem('en-26', 'Supplementary', '2. A Question of Trust', 4),
        makeItem('en-27', 'Supplementary', '3. Footprints without Feet', 4),
        makeItem('en-28', 'Supplementary', '4. The Hack Driver', 4),
        makeItem('en-29', 'Internal Assessment', 'Spoken English (10 Marks)', 10),
      ]
    },
    {
      id: 'maths',
      name: 'General Mathematics',
      shortName: 'Maths',
      icon: 'calculator',
      topics: [
        makeItem('mt-0', 'Chapters', 'Revision Chapter', 3),
        makeItem('mt-1', 'Chapters', '1. Real Number', 5),
        makeItem('mt-2', 'Chapters', '2. Polynomials', 5),
        makeItem('mt-3', 'Chapters', '3. Pair of Linear Equations in Two Variables', 7),
        makeItem('mt-4', 'Chapters', '4. Quadratic Equations', 7),
        makeItem('mt-5', 'Chapters', '5. Arithmetic Progressions', 6),
        makeItem('mt-6', 'Chapters', '6. Triangles', 8),
        makeItem('mt-7', 'Chapters', '7. Coordinate Geometry', 6),
        makeItem('mt-8', 'Chapters', '8. Introduction to Trigonometry', 8),
        makeItem('mt-9', 'Chapters', '9. Some Applications of Trigonometry', 5),
        makeItem('mt-10', 'Chapters', '10. Circles', 6),
        makeItem('mt-11', 'Chapters', '11. Areas Related to Circles', 5),
        makeItem('mt-12', 'Chapters', '12. Surface Area and Volume', 8),
        makeItem('mt-13', 'Chapters', '13. Statistics', 7),
        makeItem('mt-14', 'Chapters', '14. Probability', 4),
      ]
    },
    {
      id: 'science',
      name: 'Science',
      shortName: 'Science',
      icon: 'flask-conical',
      topics: [
        makeItem('sc-1', 'Chemistry', '1. Chemical Reactions and Equations', 6),
        makeItem('sc-2', 'Chemistry', '2. Acids, Bases and Salts', 6),
        makeItem('sc-3', 'Chemistry', '3. Metals and Non-metals', 6),
        makeItem('sc-4', 'Chemistry', '4. Carbon and its Compounds', 7),
        makeItem('sc-5', 'Chemistry', '5. Periodic Classification of Elements', 5),
        makeItem('sc-6', 'Biology', '6. Life Processes', 8),
        makeItem('sc-7', 'Biology', '7. Control and Coordination', 5),
        makeItem('sc-8', 'Biology', '8. How do Organisms Reproduce?', 6),
        makeItem('sc-9', 'Biology', '9. Heredity and Evolution', 5),
        makeItem('sc-10', 'Physics', '10. Light – Reflection and Refraction', 7),
        makeItem('sc-11', 'Physics', '11. Human Eye and Colourful World', 5),
        makeItem('sc-12', 'Physics', '12. Electricity', 7),
        makeItem('sc-13', 'Physics', '13. Magnetic Effects of Electric Current', 6),
        makeItem('sc-14', 'Environment & Energy', '14. Sources of Energy', 4),
        makeItem('sc-15', 'Environment & Energy', '15. Our Environment', 4),
        makeItem('sc-16', 'Environment & Energy', '16. Sustainable Management of Natural Resources', 3),
        makeItem('sc-17', 'Practicals / Internal', 'Practical Activities & Record Book (10 Marks)', 10),
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      shortName: 'Social Sc.',
      icon: 'globe',
      topics: [
        makeItem('ss-1', 'History', '1. Partition of Bengal & Swadeshi Movement', 8),
        makeItem('ss-2', 'History', '2. Rise of Gandhi Era & Freedom Movement', 10),
        makeItem('ss-3', 'History', '3. Anti-British Uprising in Assam - Agrarian Revolutions', 6),
        makeItem('ss-4', 'History', '4. Role of Assam in Freedom Movement', 7),
        makeItem('ss-5', 'History', '5. Cultural Heritage of India and North-East', 6),
        makeItem('ss-6', 'Geography', '1. Economic Geography', 7),
        makeItem('ss-7', 'Geography', '2. Environment and Environmental Problems', 6),
        makeItem('ss-8', 'Geography', '3. Geography of the World', 8),
        makeItem('ss-9', 'Geography', '4. Geography of Assam', 8),
        makeItem('ss-10', 'Political Science', '1. Indian Democracy', 6),
        makeItem('ss-11', 'Political Science', '2. International Organisations - World Peace and Human Rights', 6),
        makeItem('ss-12', 'Economics', '1. Financial Literacy', 6),
        makeItem('ss-13', 'Economics', '2. Economic Development', 6),
        makeItem('ss-14', 'Internal Assessment', 'Environmental Project (10 Marks)', 10),
      ]
    },
    {
      id: 'computer',
      name: 'Computer Science (E)',
      shortName: 'Computer',
      icon: 'cpu',
      topics: [
        makeItem('cs-1', 'Theory', 'Chapter 1: Introduction to Computer Network', 6),
        makeItem('cs-2', 'Theory', 'Chapter 2 (Part-I): HTML and CSS3', 7),
        makeItem('cs-3', 'Theory', 'Chapter 2 (Part-II): Lists, Tables and Images', 6),
        makeItem('cs-4', 'Theory', 'Chapter 2 (Part-III): Links, Frames and Forms', 6),
        makeItem('cs-5', 'Theory', 'Chapter 3: Database Part-II - MySQL', 8),
        makeItem('cs-6', 'Theory', 'Chapter 4: Introduction to Loops', 6),
        makeItem('cs-7', 'Theory', 'Chapter 5: Nested Loops in C', 6),
        makeItem('cs-8', 'Theory', 'Chapter 6: Arrays in C', 7),
        makeItem('cs-9', 'Theory', 'Chapter 7: Functions in C', 7),
        makeItem('cs-10', 'Theory', 'Chapter 8: Pointers in C', 6),
        makeItem('cs-11', 'Theory', 'Chapter 10: An Introduction to Object Oriented Programming', 5),
        makeItem('cs-12', 'Practical', 'Practical 1: HTML', 8),
        makeItem('cs-13', 'Practical', 'Practical 2: C Programs', 10),
        makeItem('cs-14', 'Practical', 'Practical 3: MySQL', 7),
        makeItem('cs-15', 'Practical', 'Practical 4: Viva', 5),
      ]
    }
  ];
}

let subjects = loadData();
let mainView = 'chapters';
let activeSubject = 'all';
let currentFilter = 'all';
let searchQuery = '';
let editingNoteRef = null;

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('seba_class_x_clean_v4');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { console.error(e); }
  return getDefaultData();
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
  } catch (e) {
    showToast('Could not save locally.', 'error');
  }
}

// =========================================================
// 2. ANDROID BACK BUTTON NAVIGATION (History API)
// =========================================================
function pushNavState(view, subject, modalOpen = false) {
  history.pushState({ view, subject, modalOpen }, '');
}

window.addEventListener('popstate', (event) => {
  if (editingNoteRef !== null) {
    closeNotes(true);
    return;
  }
  if (event.state) {
    mainView = event.state.view || 'chapters';
    activeSubject = event.state.subject || 'all';
    renderAll();
  } else {
    if (mainView !== 'chapters' || activeSubject !== 'all') {
      mainView = 'chapters';
      activeSubject = 'all';
      renderAll();
    }
  }
});

// =========================================================
// 3. HELPERS
// =========================================================
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const cls = type === 'error' ? 'bg-rose-600' : 'bg-slate-800 dark:bg-slate-700';
  el.className = `pointer-events-auto px-4 py-2 rounded-full shadow-lg text-xs font-semibold text-white ${cls} transition-all duration-300`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 2000);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function calcStats(list) {
  const total = list.length;
  let learned = 0, revised = 0;
  list.forEach(t => {
    if (t.learned) learned++;
    if (t.revised) revised++;
  });
  const maxChecks = total * 2;
  const doneChecks = learned + revised;
  const pct = maxChecks > 0 ? Math.round((doneChecks / maxChecks) * 100) : 0;
  return { total, learned, revised, doneChecks, maxChecks, pct };
}

function getAllTopicsFlat() {
  const arr = [];
  subjects.forEach(sub => {
    sub.topics.forEach(t => arr.push({ ...t, subjectId: sub.id, subjectName: sub.shortName }));
  });
  return arr;
}

function syncThemeMeta() {
  const isDark = document.documentElement.classList.contains('dark');
  document.getElementById('meta-theme-color').setAttribute('content', isDark ? '#020617' : '#f8fafc');
}

function haptic(ms = 12) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

function spawnConfetti() {
  const colors = ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = `${20 + Math.random() * 60}vw`;
    p.style.top = `${28 + Math.random() * 20}vh`;
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = `${0.65 + Math.random() * 0.45}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}

// =========================================================
// 4. RENDERING
// =========================================================
function renderAll() {
  updateNavStates();
  const overall = calcStats(getAllTopicsFlat());

  // Mobile header badges
  const badge = document.getElementById('header-pct-badge');
  if (badge) badge.textContent = `${overall.pct}% Done`;
  const liveBar = document.getElementById('header-live-bar');
  if (liveBar) liveBar.style.width = `${overall.pct}%`;
  const streakBadge = document.getElementById('header-streak-badge');
  if (streakBadge) streakBadge.textContent = `🔥 ${getStreak()}d`;

  // PC Sidebar & Top Bar badges
  const pcSidebarPct = document.getElementById('pc-sidebar-pct');
  if (pcSidebarPct) pcSidebarPct.textContent = `${overall.pct}%`;
  const pcSidebarBar = document.getElementById('pc-sidebar-bar');
  if (pcSidebarBar) pcSidebarBar.style.width = `${overall.pct}%`;
  const pcSidebarStreak = document.getElementById('pc-sidebar-streak');
  if (pcSidebarStreak) pcSidebarStreak.textContent = `🔥 ${getStreak()}d streak`;
  const pcHeaderPct = document.getElementById('pc-header-pct');
  if (pcHeaderPct) pcHeaderPct.textContent = `${overall.pct}% Done`;
  const pcHeaderStreak = document.getElementById('pc-header-streak');
  if (pcHeaderStreak) pcHeaderStreak.textContent = `🔥 ${getStreak()}d`;

  const titles = {
    chapters: 'Chapters',
    routine: 'Exam Routine',
    analytics: 'Analytics',
    timer: 'Focus Timer',
    about: 'About Developer'
  };
  const pcTitle = document.getElementById('pc-page-title');
  if (pcTitle) pcTitle.textContent = titles[mainView] || 'Chapters';

  document.getElementById('chapters-view').classList.add('hidden');
  document.getElementById('analytics-view').classList.add('hidden');
  document.getElementById('timer-view').classList.add('hidden');
  document.getElementById('routine-view').classList.add('hidden');
  document.getElementById('about-view').classList.add('hidden');

  if (mainView === 'analytics') {
    const el = document.getElementById('analytics-view');
    el.classList.remove('hidden', 'app-view-animate');
    void el.offsetWidth;
    el.classList.add('app-view-animate');
    renderAnalytics();
  } else if (mainView === 'timer') {
    const el = document.getElementById('timer-view');
    el.classList.remove('hidden', 'app-view-animate');
    void el.offsetWidth;
    el.classList.add('app-view-animate');
  } else if (mainView === 'routine') {
    const el = document.getElementById('routine-view');
    el.classList.remove('hidden', 'app-view-animate');
    void el.offsetWidth;
    el.classList.add('app-view-animate');
    renderRoutine();
  } else if (mainView === 'about') {
    const el = document.getElementById('about-view');
    el.classList.remove('hidden', 'app-view-animate');
    void el.offsetWidth;
    el.classList.add('app-view-animate');
  } else {
    const el = document.getElementById('chapters-view');
    el.classList.remove('hidden', 'app-view-animate');
    void el.offsetWidth;
    el.classList.add('app-view-animate');
    renderSubjectTabs();
    renderKpiStrip();
    renderTopicsView();
  }
  lucide.createIcons();
}

const PREFINAL_ROUTINE = [
  { date: '2027-01-12', label: '12 Jan (Tue)', subject: 'General Mathematics' },
  { date: '2027-01-13', label: '13 Jan (Wed)', subject: 'Bengali (MIL)' },
  { date: '2027-01-16', label: '16 Jan (Sat)', subject: 'Social Science' },
  { date: '2027-01-18', label: '18 Jan (Mon)', subject: 'General Science' },
  { date: '2027-01-19', label: '19 Jan (Tue)', subject: 'English' },
  { date: '2027-01-20', label: '20 Jan (Wed)', subject: 'Computer Science (E)' },
];

const HSLC_ROUTINE = [
  { date: '2027-02-26', label: '26 Feb (Fri)', subject: 'Computer Science (E)' },
  { date: '2027-03-01', label: '01 Mar (Mon)', subject: 'Bengali (MIL)' },
  { date: '2027-03-05', label: '05 Mar (Fri)', subject: 'Social Science' },
  { date: '2027-03-08', label: '08 Mar (Mon)', subject: 'English' },
  { date: '2027-03-12', label: '12 Mar (Fri)', subject: 'Science' },
  { date: '2027-03-17', label: '17 Mar (Wed)', subject: 'General Mathematics' },
];

function daysUntil(dateStr) {
  const target = new Date(`${dateStr}T09:00:00+05:30`);
  const now = new Date();
  const diff = Math.ceil((target - now) / 86400000);
  if (diff > 1) return `${diff}d left`;
  if (diff === 1) return 'Tomorrow';
  if (diff === 0) return 'Today';
  return 'Done';
}

function renderRoutine() {
  const rowHtml = (r) => {
    const badge = daysUntil(r.date);
    const isPast = badge === 'Done';
    return `
      <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 ${isPast ? 'opacity-60' : ''}">
        <div class="min-w-0">
          <div class="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">${r.subject}</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${r.label}</div>
        </div>
        <span class="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-bold ${isPast ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400'}">${badge}</span>
      </div>
    `;
  };
  document.getElementById('prefinal-routine-list').innerHTML = PREFINAL_ROUTINE.map(rowHtml).join('');
  document.getElementById('hslc-routine-list').innerHTML = HSLC_ROUTINE.map(rowHtml).join('');
}

function updateNavStates() {
  // Mobile bottom nav (Exact Android style)
  const mobActive = 'flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 transition active:scale-95';
  const mobInactive = 'flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 transition active:scale-95';

  // PC left sidebar nav
  const pcActive = 'w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 transition';
  const pcInactive = 'w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition';
  const pcActiveSimple = 'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 transition';
  const pcInactiveSimple = 'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition';

  ['chapters', 'routine', 'analytics', 'timer', 'about'].forEach(v => {
    const mobEl = document.getElementById(`nav-${v}`);
    if (mobEl) mobEl.className = mainView === v ? mobActive : mobInactive;
    const pcEl = document.getElementById(`pc-nav-${v}`);
    if (pcEl) {
      if (v === 'timer') pcEl.className = mainView === v ? pcActive : pcInactive;
      else pcEl.className = mainView === v ? pcActiveSimple : pcInactiveSimple;
    }
  });
}

function renderSubjectTabs() {
  const container = document.getElementById('subject-tabs');
  const allStats = calcStats(getAllTopicsFlat());

  const btn = (id, label, icon, badge, isActive) => `
    <button onclick="switchSubject('${id}')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition whitespace-nowrap active:scale-95 ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
    }">
      <i data-lucide="${icon}" class="w-3.5 h-3.5"></i>
      <span>${label}</span>
      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
      }">${badge}</span>
    </button>
  `;

  let html = btn('all', 'All', 'layout-grid', allStats.total, activeSubject === 'all');
  subjects.forEach(sub => {
    const st = calcStats(sub.topics);
    html += btn(sub.id, sub.shortName, sub.icon, `${st.pct}%`, activeSubject === sub.id);
  });
  container.innerHTML = html;
}

function renderKpiStrip() {
  const list = activeSubject === 'all' ? getAllTopicsFlat() : (subjects.find(s => s.id === activeSubject)?.topics || []);
  const st = calcStats(list);
  document.getElementById('kpi-strip').innerHTML = `
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-sm text-center">
      <div class="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Progress</div>
      <div class="text-xl md:text-2xl font-extrabold mt-0.5">${st.pct}%</div>
    </div>
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-sm text-center">
      <div class="text-[10px] font-medium text-sky-600 dark:text-sky-400 uppercase tracking-wide">Learned</div>
      <div class="text-xl md:text-2xl font-extrabold text-sky-600 dark:text-sky-400 mt-0.5">${st.learned}<span class="text-xs font-normal text-slate-400">/${st.total}</span></div>
    </div>
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-sm text-center">
      <div class="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Revised</div>
      <div class="text-xl md:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">${st.revised}<span class="text-xs font-normal text-slate-400">/${st.total}</span></div>
    </div>
  `;
}

function renderTopicsView() {
  const header = document.getElementById('section-header');
  let items = [];

  if (activeSubject === 'all') {
    items = getAllTopicsFlat();
    header.innerHTML = `<h2 class="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">All Chapters (${items.length})</h2>`;
  } else {
    const sub = subjects.find(s => s.id === activeSubject);
    items = sub.topics.map(t => ({ ...t, subjectId: sub.id, subjectName: sub.shortName }));
    const st = calcStats(items);
    header.innerHTML = `
      <h2 class="text-sm font-bold">${sub.name}</h2>
      <span class="text-xs font-bold text-indigo-600 dark:text-indigo-400">${st.pct}% Done</span>
    `;
  }

  const q = searchQuery.trim().toLowerCase();
  const filtered = items.filter(t => {
    const matchQ = !q || t.title.toLowerCase().includes(q) || t.group.toLowerCase().includes(q) || t.subjectName.toLowerCase().includes(q);
    if (!matchQ) return false;
    if (currentFilter === 'pending') return !(t.learned && t.revised);
    if (currentFilter === 'learned') return t.learned;
    if (currentFilter === 'revised') return t.revised;
    return true;
  });

  const listEl = document.getElementById('topics-list');
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-10 text-center text-xs text-slate-500">No matching chapters found.</div>`;
    return;
  }

  let html = '';
  const renderRow = (t) => {
    const done = t.learned && t.revised;
    const hasNotes = t.notes && t.notes.trim().length > 0;
    return `
      <div class="px-4 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4 transition ${done ? 'bg-emerald-50/35 dark:bg-emerald-500/5' : ''}">
        <div class="min-w-0 flex-1">
          <div class="text-sm font-semibold leading-snug ${done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}">
            ${escapeHtml(t.title)}
          </div>
          ${hasNotes ? `<div class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">${escapeHtml(t.notes)}</div>` : ''}
        </div>
        <div class="flex items-center gap-2 shrink-0 md:w-64">
          <button onclick="toggleField('${t.subjectId}', '${t.id}', 'learned')" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition active:scale-95 ${
            t.learned
              ? 'bg-sky-500 text-white border-sky-500'
              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400'
          }">
            <i data-lucide="book-open" class="w-3.5 h-3.5"></i> Learned
          </button>
          <button onclick="toggleField('${t.subjectId}', '${t.id}', 'revised')" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition active:scale-95 ${
            t.revised
              ? 'bg-emerald-500 text-white border-emerald-500'
              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
          }">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Revised
          </button>
          <button onclick="openNotes('${t.subjectId}', '${t.id}')" class="p-2 rounded-xl border transition active:scale-95 ${
            hasNotes
              ? 'bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-400 dark:border-indigo-500/30'
              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-indigo-500'
          }" title="Notes">
            <i data-lucide="sticky-note" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  };

  const groups = {};
  filtered.forEach(t => {
    const gKey = activeSubject === 'all' ? `${t.subjectName} — ${t.group}` : t.group;
    if (!groups[gKey]) groups[gKey] = [];
    groups[gKey].push(t);
  });
  for (const [groupName, rows] of Object.entries(groups)) {
    html += `
      <div class="px-4 py-2 bg-slate-50 dark:bg-slate-800/40 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        ${escapeHtml(groupName)}
      </div>
    `;
    rows.forEach(t => { html += renderRow(t); });
  }
  listEl.innerHTML = html;
}

function renderAnalytics() {
  const flat = getAllTopicsFlat();
  const st = calcStats(flat);
  const circ = 251.33;
  document.getElementById('analytics-ring').style.strokeDashoffset = circ - (st.pct / 100) * circ;
  document.getElementById('analytics-overall-pct').textContent = `${st.pct}%`;
  document.getElementById('analytics-summary-text').textContent = `${st.doneChecks} of ${st.maxChecks} checks completed across ${st.total} chapters.`;
  document.getElementById('an-total').textContent = st.total;
  document.getElementById('an-learned').textContent = st.learned;
  document.getElementById('an-revised').textContent = st.revised;

  document.getElementById('analytics-subject-bars').innerHTML = subjects.map(sub => {
    const sst = calcStats(sub.topics);
    const lPct = Math.round((sst.learned / (sst.total || 1)) * 100);
    const rPct = Math.round((sst.revised / (sst.total || 1)) * 100);
    return `
      <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold">${sub.name}</span>
          <span class="text-xs font-bold text-indigo-600 dark:text-indigo-400">${sst.pct}%</span>
        </div>
        <div class="space-y-1.5 text-[11px]">
          <div class="flex items-center gap-2">
            <span class="w-14 text-slate-500">Learned</span>
            <div class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full bg-sky-500 rounded-full" style="width:${lPct}%"></div></div>
            <span class="w-9 text-right font-semibold">${sst.learned}/${sst.total}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-14 text-slate-500">Revised</span>
            <div class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 rounded-full" style="width:${rPct}%"></div></div>
            <span class="w-9 text-right font-semibold">${sst.revised}/${sst.total}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// =========================================================
// 5. ACTIONS & NOTES
// =========================================================
function navigateMain(view) {
  if (mainView === view) return;
  mainView = view;
  pushNavState(mainView, activeSubject, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderAll();
}

function switchSubject(id) {
  if (activeSubject === id) return;
  activeSubject = id;
  pushNavState(mainView, activeSubject, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderAll();
}

function toggleField(subjectId, topicId, field) {
  const t = subjects.find(s => s.id === subjectId)?.topics.find(x => x.id === topicId);
  if (!t) return;
  const wasDone = t.learned && t.revised;
  t[field] = !t[field];
  const nowDone = t.learned && t.revised;
  saveData();
  bumpStreak();
  if (!wasDone && nowDone) {
    haptic(25);
    spawnConfetti();
    showToast('Chapter mastered! 🎉');
  } else {
    haptic(10);
  }
  renderAll();
}

function openNotes(subjectId, topicId) {
  const t = subjects.find(s => s.id === subjectId)?.topics.find(x => x.id === topicId);
  if (!t) return;
  editingNoteRef = { subjectId, topicId };
  document.getElementById('notes-modal-title').textContent = t.title;
  document.getElementById('notes-textarea').value = t.notes || '';
  const m = document.getElementById('notes-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
  pushNavState(mainView, activeSubject, true);
  setTimeout(() => document.getElementById('notes-textarea').focus(), 100);
}

function closeNotes(fromPopState = false) {
  const m = document.getElementById('notes-modal');
  m.classList.add('hidden'); m.classList.remove('flex');
  const wasOpen = editingNoteRef !== null;
  editingNoteRef = null;
  if (wasOpen && !fromPopState && history.state && history.state.modalOpen) {
    history.back();
  }
}

// =========================================================
// 6. TIMER LOGIC
// =========================================================
let timerMode = 'focus';
let timeLeft = 25 * 60;
let totalDuration = 25 * 60;
let timerInterval = null;
let timerRunning = false;

function fmtTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  const formatted = fmtTime(timeLeft);
  document.getElementById('timer-display').textContent = formatted;
  document.getElementById('nav-timer-label').textContent = timerRunning ? formatted : 'Timer';
  const pcLbl = document.getElementById('pc-nav-timer-label');
  if (pcLbl) pcLbl.textContent = formatted;
  document.getElementById('timer-active-dot').classList.toggle('hidden', !timerRunning);

  const ring = document.getElementById('timer-ring');
  if (ring) {
    const circ = 490.09;
    const progress = totalDuration > 0 ? timeLeft / totalDuration : 0;
    ring.style.strokeDashoffset = circ * (1 - progress);
  }
  const modeLbl = document.getElementById('timer-mode-label');
  if (modeLbl) modeLbl.textContent = timerMode === 'focus' ? 'Focus' : timerMode === 'long' ? 'Deep Work' : timerMode === 'custom' ? 'Custom' : 'Break';
}

function setTimerMode(mode) {
  pauseTimer();
  timerMode = mode;
  totalDuration = mode === 'focus' ? 25 * 60 : mode === 'long' ? 50 * 60 : 5 * 60;
  timeLeft = totalDuration;
  const status = { focus: 'Stay focused on one chapter at a time.', long: 'Deep 50-minute study block.', break: 'Take a short 5-minute break.' };
  document.getElementById('timer-status-text').textContent = status[mode] || 'Stay focused.';
  ['focus', 'long', 'break'].forEach(m => {
    const el = document.getElementById(`mode-${m}`);
    el.className = m === mode
      ? 'px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition'
      : 'px-4 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 transition';
  });
  updateTimerDisplay();
}

function startTimer() {
  if (timerInterval) return;
  timerRunning = true;
  document.getElementById('timer-start').classList.add('hidden');
  document.getElementById('timer-pause').classList.remove('hidden');
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      pauseTimer();
      showToast(timerMode === 'break' ? 'Break finished!' : 'Session completed!');
      setTimerMode(timerMode === 'break' ? 'focus' : 'break');
    }
  }, 1000);
}

function pauseTimer() {
  timerRunning = false;
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  document.getElementById('timer-start').classList.remove('hidden');
  document.getElementById('timer-pause').classList.add('hidden');
  updateTimerDisplay();
}

// =========================================================
// 7. INIT
// =========================================================
let tabScrollDir = 1;
let tabScrollPaused = false;
let tabScrollResumeTimer = null;

function startSubjectAutoScroll() {
  const nav = document.getElementById('subject-tabs-nav');
  if (!nav) return;

  const pause = () => {
    tabScrollPaused = true;
    if (tabScrollResumeTimer) clearTimeout(tabScrollResumeTimer);
  };
  const resumeLater = () => {
    if (tabScrollResumeTimer) clearTimeout(tabScrollResumeTimer);
    tabScrollResumeTimer = setTimeout(() => { tabScrollPaused = false; }, 2200);
  };

  nav.addEventListener('touchstart', pause, { passive: true });
  nav.addEventListener('touchend', resumeLater, { passive: true });
  nav.addEventListener('mousedown', pause);
  nav.addEventListener('mouseup', resumeLater);
  nav.addEventListener('mouseenter', pause);
  nav.addEventListener('mouseleave', resumeLater);

  setInterval(() => {
    if (tabScrollPaused || mainView !== 'chapters') return;
    const maxScroll = nav.scrollWidth - nav.clientWidth;
    if (maxScroll <= 4) return;
    nav.scrollLeft += tabScrollDir * 0.6;
    if (nav.scrollLeft >= maxScroll - 1) {
      tabScrollDir = -1;
    } else if (nav.scrollLeft <= 1) {
      tabScrollDir = 1;
    }
  }, 24);
}

document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem(THEME_KEY) === 'light') document.documentElement.classList.remove('dark');
  syncThemeMeta();
  history.replaceState({ view: 'chapters', subject: 'all', modalOpen: false }, '');
  renderAll();
  startSubjectAutoScroll();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    syncThemeMeta();
    lucide.createIcons();
  };

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('pc-theme-toggle')?.addEventListener('click', toggleTheme);

  document.getElementById('search-input')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTopicsView();
    lucide.createIcons();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.className = 'filter-btn px-3.5 py-2 rounded-xl text-xs font-medium bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition active:scale-95';
      });
      btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white transition active:scale-95';
      renderTopicsView();
      lucide.createIcons();
    });
  });

  document.getElementById('close-notes-modal')?.addEventListener('click', () => closeNotes(false));
  document.getElementById('cancel-notes-btn')?.addEventListener('click', () => closeNotes(false));
  document.getElementById('save-notes-btn')?.addEventListener('click', () => {
    if (!editingNoteRef) return;
    const t = subjects.find(s => s.id === editingNoteRef.subjectId)?.topics.find(x => x.id === editingNoteRef.topicId);
    if (t) {
      t.notes = document.getElementById('notes-textarea').value.trim();
      saveData();
      renderTopicsView();
      lucide.createIcons();
      showToast('Note saved locally!');
    }
    closeNotes(false);
  });

  document.getElementById('mode-focus')?.addEventListener('click', () => setTimerMode('focus'));
  document.getElementById('mode-long')?.addEventListener('click', () => setTimerMode('long'));
  document.getElementById('mode-break')?.addEventListener('click', () => setTimerMode('break'));
  document.getElementById('set-custom-timer-btn')?.addEventListener('click', () => {
    const val = parseInt(document.getElementById('custom-timer-mins').value, 10);
    if (!val || val < 1 || val > 240) {
      showToast('Enter minutes between 1 and 240', 'error');
      return;
    }
    pauseTimer();
    timerMode = 'custom';
    totalDuration = val * 60;
    timeLeft = totalDuration;
    document.getElementById('timer-status-text').textContent = `Custom ${val}-minute focus session.`;
    ['focus', 'long', 'break'].forEach(m => {
      document.getElementById(`mode-${m}`).className = 'px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 transition';
    });
    updateTimerDisplay();
    showToast(`Timer set to ${val} min!`);
  });
  document.getElementById('timer-start')?.addEventListener('click', startTimer);
  document.getElementById('timer-pause')?.addEventListener('click', pauseTimer);
  document.getElementById('timer-reset')?.addEventListener('click', () => setTimerMode(timerMode));
});
