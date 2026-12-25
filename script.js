const STORAGE_KEY = "pla_v3_state";

const DEFAULT_SUBJECTS = [
  { name: "اللغة العربية", score: 42 },
  { name: "اللغة الإنجليزية", score: 38 },
  { name: "الرياضيات", score: 31 },
  { name: "الكيمياء", score: 28 },
  { name: "الفيزياء", score: 35 }
];

const BOT_QUOTES = {
  ar: [
    "جاهز نحلل درجتك ونبني خطتك؟",
    "أقل مادة بتاخد أولوية وساعات أكتر.",
    "كل خطوة صغيرة بتقفل الفجوة."
  ],
  en: [
    "Ready to map your scores into a plan?",
    "Weakest subjects get extra hours first.",
    "Small gaps close fast with focus."
  ]
};

const I18N = {
  ar: {
    menuTitle: "القائمة", settingsNav: "الإعدادات", aboutNav: "حول الموقع", aboutTitle: "حول الموقع",
    aboutPageTitle: "حول الموقع — كيف يعمل؟",
    aboutLead: "مساعد دراسي محلي يحوّل درجاتك من 50 إلى خطة أسبوعية مرتبة حسب الأولوية بدون إنترنت.",
    step1Title: "1. إدخال من 50", step1Desc: "تسجيل المواد وحساب النسبة والفجوة.",
    step2Title: "2. ترتيب ذكي", step2Desc: "الأضعف يتصدر الجدول تلقائيًا.",
    step3Title: "3. ساعات وتصدير", step3Desc: "تحديد الأيام وحفظ PNG أو PDF.",
    hlLocal: "يعمل بالكامل أوفلاين ويحفظ بياناتك محليًا.",
    hlBilingual: "دعم كامل للعربية والإنجليزية مع أوضاع وألوان متعددة.",
    aboutCloseBtn: "فهمت، ارجع للخطة",
    slogan: "تعلّم أذكى بقياس الفجوة وبناء التقدم خطوة بخطوة.",
    settingsTitle: "الإعدادات", appearanceTitle: "المظهر والتخصيص", themeLabel: "الوضع",
    accentLabel: "لون الواجهة", langLabel: "لغة الموقع", studySettingsTitle: "إعدادات الدراسة",
    yearLabel: "السنة الدراسية", termLabel: "الفصل الدراسي", saveBtn: "حفظ الإعدادات",
    modalTitle: "إعداد السنة والفصل الدراسي",
    modalSub: "أدخل بياناتك الدراسية لتُضاف تلقائيًا إلى الإعدادات والتقرير.",
    startBtn: "بدء الاستخدام", welcomeTitle: "Personalized Learning Ai",
    welcomeSub: "تعليمك بيفرق… لما تعرف فين تبدأ.",
    overallLabel: "المستوى العام", scoresTitle: "درجات المواد (من 50)",
    scoresSub: "اكتب اسم كل مادة ودرجتها من 50، ثم احسب المستوى.",
    addSubjectBtn: "+ إضافة مادة", calcBtn: "حساب المستوى وتوليد الجدول",
    statTotal: "المجموع الكلي", statAvg: "النسبة المئوية", statWeak: "أقل مادة",
    scheduleTitle: "الجدول المناسب لمستواك",
    scheduleSub: "خط تقدم متحرك لكل مادة + ساعات المذاكرة الأسبوعية حسب الدرجة.",
    savePngBtn: "حفظ الجدول كصورة", printPdfBtn: "حفظ / طباعة PDF",
    thSubject: "المادة", thProgress: "مؤشر الدرجة", thScore: "الدرجة",
    thHours: "ساعات المذاكرة", thDays: "أيام التركيز",
    dark: "داكن", light: "فاتح",
    low: "يحتاج تأسيس مكثف", mid: "متوسط - قابل للرفع", high: "ممتاز - متقدم",
    hrsUnit: "ساعة / أسبوع"
  },
  en: {
    menuTitle: "Menu", settingsNav: "Settings", aboutNav: "About Site", aboutTitle: "About",
    aboutPageTitle: "About Site — How It Works",
    aboutLead: "An offline local study helper that turns scores out of 50 into a prioritized weekly plan.",
    step1Title: "1. Score out of 50", step1Desc: "Add subjects and measure effort gaps.",
    step2Title: "2. Smart Rank", step2Desc: "Lowest scores rise to the top.",
    step3Title: "3. Hours & Export", step3Desc: "Pick focus days and save PNG or PDF.",
    hlLocal: "Runs offline and keeps your data stored locally.",
    hlBilingual: "Full Arabic/English support with themes and accents.",
    aboutCloseBtn: "Got it, back to plan",
    slogan: "Smarter studying through effort-gap tracking and steady progress.",
    settingsTitle: "Settings", appearanceTitle: "Appearance", themeLabel: "Theme",
    accentLabel: "Accent Color", langLabel: "Language", studySettingsTitle: "Study Settings",
    yearLabel: "Academic Year", termLabel: "Semester", saveBtn: "Save Settings",
    modalTitle: "Academic Year & Semester",
    modalSub: "Set your study details to sync with Settings and the report.",
    startBtn: "Get Started", welcomeTitle: "Personalized Learning Ai",
    welcomeSub: "Your learning shifts… once you spot the gap.",
    overallLabel: "Overall Level", scoresTitle: "Subject Scores (out of 50)",
    scoresSub: "Enter each subject name and score out of 50, then calculate.",
    addSubjectBtn: "+ Add Subject", calcBtn: "Calculate & Generate Plan",
    statTotal: "Total Score", statAvg: "Percentage", statWeak: "Lowest Subject",
    scheduleTitle: "Recommended Study Schedule",
    scheduleSub: "Animated progress bar per subject + weekly study hours by score.",
    savePngBtn: "Save Schedule as PNG", printPdfBtn: "Save / Print PDF",
    thSubject: "Subject", thProgress: "Score Line", thScore: "Score",
    thHours: "Study Hours", thDays: "Focus Days",
    dark: "Dark", light: "Light",
    low: "Intensive Foundation", mid: "Average - Room to Grow", high: "Excellent - Advanced",
    hrsUnit: "hrs / week"
  }
};

let state = {
  theme: "dark",
  accent: "violet",
  lang: "ar",
  year: "",
  term: "الفصل الدراسي الأول",
  initialized: false,
  subjects: DEFAULT_SUBJECTS.map((s) => ({ ...s }))
};

let quoteIndex = 0;

const $ = (id) => document.getElementById(id);

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (raw) state = { ...state, ...raw };
  } catch (_) {}
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getLevelKey(pct) {
  if (pct < 60) return "low";
  if (pct < 80) return "mid";
  return "high";
}

function calcStudyHours(pct, lang) {
  const isEn = lang === "en";
  if (pct < 50) return { hours: 9, days: isEn ? "Sat, Sun, Tue, Thu" : "السبت، الأحد، الثلاثاء، الخميس" };
  if (pct < 60) return { hours: 7.5, days: isEn ? "Sat, Sun, Wed" : "السبت، الأحد، الأربعاء" };
  if (pct < 75) return { hours: 5.5, days: isEn ? "Mon, Wed, Thu" : "الاثنين، الأربعاء، الخميس" };
  if (pct < 85) return { hours: 4, days: isEn ? "Tue, Thu" : "الثلاثاء، الخميس" };
  return { hours: 2.5, days: isEn ? "Thu (Quick review)" : "الخميس (مراجعة سريعة)" };
}

function updateBotQuote() {
  const list = BOT_QUOTES[state.lang] || BOT_QUOTES.ar;
  const box = $("botQuote");
  const textEl = $("botQuoteText");
  if (!box || !textEl) return;

  box.classList.add("is-swap");
  setTimeout(() => {
    textEl.textContent = list[quoteIndex % list.length];
    box.classList.remove("is-swap");
  }, 160);
}

function applyThemeAndLang() {
  const dict = I18N[state.lang] || I18N.ar;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.body.className = `theme-${state.theme} accent-${state.accent}`;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  $("themeToggleBtn").textContent = state.theme === "dark" ? dict.dark : dict.light;
  document.querySelectorAll(".accent-btn").forEach((b) => b.classList.toggle("active", b.dataset.accent === state.accent));
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));

  $("settingsYear").value = state.year;
  $("settingsTerm").value = state.term;
  $("modalYear").value = state.year;
  $("modalTerm").value = state.term;

  const y = state.year || (state.lang === "ar" ? "غير محددة" : "Not set");
  $("studyBadge").textContent = `${y} • ${state.term}`;
  updateBotQuote();
}

function renderSubjects() {
  const dict = I18N[state.lang] || I18N.ar;
  const grid = $("subjectsGrid");
  grid.innerHTML = "";

  state.subjects.forEach((sub, idx) => {
    const clamped = Math.max(0, Math.min(50, Number(sub.score) || 0));
    const pct = (clamped / 50) * 100;
    const lvl = getLevelKey(pct);

    const card = document.createElement("div");
    card.className = "subject-card";

    const top = document.createElement("div");
    top.className = "subject-top";

    const nameInput = document.createElement("input");
    nameInput.className = "subject-name";
    nameInput.type = "text";
    nameInput.value = sub.name;
    nameInput.placeholder = state.lang === "ar" ? "اسم المادة" : "Subject";
    nameInput.addEventListener("input", (e) => {
      state.subjects[idx].name = e.target.value;
      saveState();
    });

    const scoreInput = document.createElement("input");
    scoreInput.className = "subject-score";
    scoreInput.type = "number";
    scoreInput.min = "0";
    scoreInput.max = "50";
    scoreInput.step = "0.5";
    scoreInput.value = String(sub.score);
    scoreInput.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      state.subjects[idx].score = Number.isNaN(val) ? 0 : Math.max(0, Math.min(50, val));
      saveState();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-del";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      state.subjects.splice(idx, 1);
      saveState();
      calculateAndRender();
    });

    const badge = document.createElement("span");
    badge.className = `level-badge lvl-${lvl}`;
    badge.textContent = `${dict[lvl]} (${pct.toFixed(0)}%)`;

    top.append(nameInput, scoreInput, delBtn);
    card.append(top, badge);
    grid.appendChild(card);
  });
}

function calculateAndRender() {
  const dict = I18N[state.lang] || I18N.ar;
  renderSubjects();

  const valid = state.subjects
    .filter((s) => s.name.trim() !== "")
    .map((s) => {
      const score = Math.max(0, Math.min(50, Number(s.score) || 0));
      const pct = (score / 50) * 100;
      const lvl = getLevelKey(pct);
      const plan = calcStudyHours(pct, state.lang);
      return { name: s.name.trim(), score, pct, lvl, ...plan };
    })
    .sort((a, b) => a.pct - b.pct);

  const count = valid.length;
  const totalScore = valid.reduce((sum, s) => sum + s.score, 0);
  const maxScore = count * 50;
  const pct = maxScore ? (totalScore / maxScore) * 100 : 0;
  const lvl = getLevelKey(pct);
  const totalHours = valid.reduce((sum, s) => sum + s.hours, 0);

  const weakest = valid[0];
  $("statTotal").textContent = `${totalScore} / ${maxScore}`;
  $("statAvg").textContent = `${pct.toFixed(1)}%`;
  $("statWeak").textContent = weakest ? `${weakest.name} (${weakest.score}/50)` : "—";
  $("overallLevel").textContent = dict[lvl];

  $("scheduleTitleText").textContent = `${dict.scheduleTitle} — ${dict[lvl]}`;
  $("scheduleMetaText").textContent =
    `${state.year || "—"} • ${state.term} • ${totalHours.toFixed(1)} ${dict.hrsUnit}`;

  const tbody = $("scheduleRows");
  tbody.innerHTML = "";

  const linesToAnimate = [];

  valid.forEach((item) => {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = item.name;

    const tdProg = document.createElement("td");
    const wrap = document.createElement("div");
    wrap.className = "progress-wrap";

    const label = document.createElement("span");
    label.className = "muted";
    label.textContent = `${item.pct.toFixed(0)}%`;

    const track = document.createElement("div");
    track.className = "progress-track";

    const line = document.createElement("div");
    line.className = `progress-line lvl-${item.lvl}`;
    line.style.width = "0%";

    track.appendChild(line);
    wrap.append(label, track);
    tdProg.appendChild(wrap);
    linesToAnimate.push({ el: line, target: item.pct });

    const tdScore = document.createElement("td");
    tdScore.textContent = `${item.score} / 50`;

    const tdHours = document.createElement("td");
    const pill = document.createElement("span");
    pill.className = "hours-pill";
    pill.textContent = `${item.hours} ${dict.hrsUnit}`;
    tdHours.appendChild(pill);

    const tdDays = document.createElement("td");
    tdDays.textContent = item.days;

    tr.append(tdName, tdProg, tdScore, tdHours, tdDays);
    tbody.appendChild(tr);
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      linesToAnimate.forEach(({ el, target }) => {
        el.style.width = `${target}%`;
      });
    });
  });
}

function exportSchedulePng() {
  const pct = $("statAvg").textContent;
  const lvlText = $("overallLevel").textContent;
  const rows = [...$("scheduleRows").querySelectorAll("tr")].map((tr) => {
    const cells = [...tr.children];
    return [
      cells[0]?.textContent || "",
      cells[2]?.textContent || "",
      cells[3]?.textContent || "",
      cells[4]?.textContent || ""
    ];
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1120;
  canvas.height = Math.max(360, 170 + rows.length * 68);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f5b700";
  ctx.font = "bold 28px Cairo, sans-serif";
  ctx.fillText("Personalized Learning Ai — Subject Hours Plan", 40, 58);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "19px Cairo, sans-serif";
  ctx.fillText(`${state.year || ""} | ${state.term} | ${lvlText} (${pct})`, 40, 98);

  let y = 156;
  rows.forEach((r) => {
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(40, y - 28, 1040, 50);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "18px Cairo, sans-serif";
    ctx.fillText(`${r[0]}  |  ${r[1]}  |  ${r[2]}  |  ${r[3]}`, 56, y + 4);
    y += 66;
  });

  const link = document.createElement("a");
  link.download = "study-schedule.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function closeAllOverlays() {
  $("navDrawer").classList.remove("open");
  $("settingsPanel").classList.add("hidden");
  $("aboutModal").classList.add("hidden");
  $("backdrop").classList.add("hidden");
}

$("openDrawerBtn").addEventListener("click", () => {
  $("navDrawer").classList.add("open");
  $("backdrop").classList.remove("hidden");
});
$("closeDrawerBtn").addEventListener("click", closeAllOverlays);
$("backdrop").addEventListener("click", closeAllOverlays);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllOverlays();
});

$("openSettingsPanelBtn").addEventListener("click", () => {
  $("navDrawer").classList.remove("open");
  $("settingsPanel").classList.remove("hidden");
});
$("closeSettingsBtn").addEventListener("click", closeAllOverlays);

$("openAboutModalBtn").addEventListener("click", () => {
  $("navDrawer").classList.remove("open");
  $("aboutModal").classList.remove("hidden");
});
$("closeAboutBtn").addEventListener("click", closeAllOverlays);
$("aboutDoneBtn").addEventListener("click", closeAllOverlays);

$("themeToggleBtn").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyThemeAndLang();
});

document.querySelectorAll(".accent-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    state.accent = btn.dataset.accent;
    saveState();
    applyThemeAndLang();
  })
);

document.querySelectorAll(".lang-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    saveState();
    applyThemeAndLang();
    calculateAndRender();
  })
);

$("saveSettingsBtn").addEventListener("click", () => {
  state.year = $("settingsYear").value.trim();
  state.term = $("settingsTerm").value;
  state.initialized = true;
  saveState();
  applyThemeAndLang();
  calculateAndRender();
  closeAllOverlays();
});

$("modalStartBtn").addEventListener("click", () => {
  state.year = $("modalYear").value.trim() || (state.lang === "ar" ? "الأول الثانوي العام" : "Grade 10");
  state.term = $("modalTerm").value;
  state.initialized = true;
  saveState();
  $("startupModal").classList.add("hidden");
  applyThemeAndLang();
  calculateAndRender();
});

$("addSubjectRowBtn").addEventListener("click", () => {
  state.subjects.push({ name: "", score: 25 });
  saveState();
  renderSubjects();
});

$("calculateBtn").addEventListener("click", () => {
  saveState();
  calculateAndRender();
});

$("savePngBtn").addEventListener("click", exportSchedulePng);
$("printPdfBtn").addEventListener("click", () => window.print());

setInterval(() => {
  quoteIndex += 1;
  updateBotQuote();
}, 4500);

loadState();
applyThemeAndLang();
calculateAndRender();
if (!state.initialized) {
  $("startupModal").classList.remove("hidden");
}
s