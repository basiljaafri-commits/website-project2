تفضل، هذا هو الكود الكامل والمحدث لملف `app.js` بعد دمج ميزة **"المساعد الذكي"** في نهايته دون تغيير أي من الأجزاء الأصلية:

```javascript
// ============================================================================
//   ملف app.js - منطق تطبيق "الملاحظات الذكية" بالكامل (Vanilla JavaScript)
//   يحتوي على: إدارة الحالة، البحث، التصفية، الإحصائيات، الإعدادات،
//   التخزين المحلي، التعليقات، القفل بكلمة مرور، ودوال العرض (Render)
// ============================================================================

// ============================================================================
//   1) ترجمات اللغات الثلاث (i18n)
// ============================================================================
const translations = {
  ar: {
    appTitle: "الملاحظات الذكية", appSubtitle: "منظّم أفكارك وأعمالك",
    search: "بحث...", newNote: "ملاحظة جديدة", language: "اللغة",
    lightMode: "الوضع الفاتح", darkMode: "الوضع الداكن", themeColor: "لون الواجهة",
    totalNotes: "إجمالي الملاحظات", pinned: "مثبّتة", favorites: "المفضّلة", today: "اليوم",
    thisWeek: "هذا الأسبوع", thisMonth: "هذا الشهر", categoryStats: "حسب الفئة",
    showStats: "عرض الإحصائيات", hideStats: "إخفاء الإحصائيات",
    all: "الكل", work: "عمل", personal: "شخصي", study: "دراسة",
    ideas: "أفكار", tasks: "مهام", other: "أخرى",
    title: "العنوان", titlePlaceholder: "اكتب عنوان الملاحظة...",
    content: "المحتوى", contentPlaceholder: "اكتب محتوى الملاحظة هنا...",
    category: "الفئة", noteColor: "لون الملاحظة",
    lockNote: "قفل بكلمة مرور", enterPassword: "أدخل كلمة المرور",
    save: "حفظ", cancel: "إلغاء", edit: "تعديل", delete: "حذف", yesDelete: "نعم، احذف",
    deleteConfirm: "هل أنت متأكد من حذف هذه الملاحظة؟ لا يمكن التراجع عن هذا الإجراء.",
    notePassword: "ملاحظة محميّة", wrongPassword: "كلمة المرور خاطئة", unlock: "فتح",
    noNotes: "لا توجد ملاحظات بعد", noNotesDesc: "ابدأ بإنشاء ملاحظتك الأولى!",
    noResults: "لا توجد نتائج", noResultsDesc: "لم نعثر على نتائج تطابق",
    createFirst: "إنشاء أول ملاحظة", searchResults: "نتائج البحث", clearSearch: "مسح",
    comments: "التعليقات", addComment: "إضافة تعليق...", noComments: "لا توجد تعليقات",
    createdAt: "أُنشئت في", updatedAt: "آخر تعديل", footer: "جميع الحقوق محفوظة",
    locked: "ملاحظة مقفلة"
  },
  en: {
    appTitle: "Smart Notes", appSubtitle: "Organize your thoughts & work",
    search: "Search...", newNote: "New Note", language: "Language",
    lightMode: "Light Mode", darkMode: "Dark Mode", themeColor: "Theme Color",
    totalNotes: "Total Notes", pinned: "Pinned", favorites: "Favorites", today: "Today",
    thisWeek: "This Week", thisMonth: "This Month", categoryStats: "By Category",
    showStats: "Show Stats", hideStats: "Hide Stats",
    all: "All", work: "Work", personal: "Personal", study: "Study",
    ideas: "Ideas", tasks: "Tasks", other: "Other",
    title: "Title", titlePlaceholder: "Write note title...",
    content: "Content", contentPlaceholder: "Write your note here...",
    category: "Category", noteColor: "Note Color",
    lockNote: "Lock with password", enterPassword: "Enter password",
    save: "Save", cancel: "Cancel", edit: "Edit", delete: "Delete", yesDelete: "Yes, delete",
    deleteConfirm: "Are you sure you want to delete this note? This action cannot be undone.",
    notePassword: "Protected Note", wrongPassword: "Wrong password", unlock: "Unlock",
    noNotes: "No notes yet", noNotesDesc: "Start by creating your first note!",
    noResults: "No results", noResultsDesc: "No matches found for",
    createFirst: "Create first note", searchResults: "Search results", clearSearch: "Clear",
    comments: "Comments", addComment: "Add a comment...", noComments: "No comments",
    createdAt: "Created at", updatedAt: "Updated at", footer: "All rights reserved",
    locked: "Locked note"
  },
  fr: {
    appTitle: "Notes Intelligentes", appSubtitle: "Organisez vos idées et travail",
    search: "Rechercher...", newNote: "Nouvelle note", language: "Langue",
    lightMode: "Mode clair", darkMode: "Mode sombre", themeColor: "Couleur du thème",
    totalNotes: "Total des notes", pinned: "Épinglées", favorites: "Favoris", today: "Aujourd'hui",
    thisWeek: "Cette semaine", thisMonth: "Ce mois", categoryStats: "Par catégorie",
    showStats: "Voir stats", hideStats: "Masquer stats",
    all: "Tout", work: "Travail", personal: "Personnel", study: "Études",
    ideas: "Idées", tasks: "Tâches", other: "Autres",
    title: "Titre", titlePlaceholder: "Titre de la note...",
    content: "Contenu", contentPlaceholder: "Écrivez votre note ici...",
    category: "Catégorie", noteColor: "Couleur",
    lockNote: "Verrouiller avec mot de passe", enterPassword: "Mot de passe",
    save: "Enregistrer", cancel: "Annuler", edit: "Modifier", delete: "Supprimer", yesDelete: "Oui, supprimer",
    deleteConfirm: "Voulez-vous vraiment supprimer cette note ? Action irréversible.",
    notePassword: "Note protégée", wrongPassword: "Mot de passe incorrect", unlock: "Déverrouiller",
    noNotes: "Aucune note", noNotesDesc: "Créez votre première note !",
    noResults: "Aucun résultat", noResultsDesc: "Aucune correspondance pour",
    createFirst: "Créer la première", searchResults: "Résultats", clearSearch: "Effacer",
    comments: "Commentaires", addComment: "Ajouter un commentaire...", noComments: "Aucun commentaire",
    createdAt: "Créée le", updatedAt: "Modifiée le", footer: "Tous droits réservés",
    locked: "Note verrouillée"
  }
};

// ============================================================================
//   2) الثوابت العامة
// ============================================================================
const STORAGE_KEY = "smart-notes-v2";                              // مفتاح حفظ الملاحظات
const filterKeys = ["all", "work", "personal", "study", "ideas", "tasks", "other"]; // مفاتيح التصفية
const categoryKeys = ["work", "personal", "study", "ideas", "tasks", "other"];      // مفاتيح الفئات
// ألوان الفئات للأشرطة البيانية
const categoryColors = { work: "#3b82f6", personal: "#a855f7", study: "#10b981", ideas: "#eab308", tasks: "#f97316", other: "#64748b" };
// ألوان الملاحظات المتاحة (الشريط العلوي للبطاقة)
const noteColors = { blue: "#3b82f6", purple: "#a855f7", green: "#22c55e", yellow: "#eab308", orange: "#f97316", pink: "#ec4899", red: "#ef4444", indigo: "#6366f1" };

// ============================================================================
//   3) البيانات التجريبية الافتراضية (تظهر عند التشغيل لأول مرة)
// ============================================================================
const sampleNotes = [
  { id: "1", title: "خطة المشروع السنوية", content: "تحديد الأهداف الرئيسية للعام القادم وتقسيمها إلى أرباع. يجب تضمين مؤشرات الأداء الرئيسية والمواعيد النهائية لكل مرحلة.", category: "work", color: "blue", isPinned: true, isFavorite: false, isLocked: false, comments: [{ id: "c1", text: "تم الانتهاء من الربع الأول بنجاح", createdAt: new Date().toISOString() }], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "2", title: "قائمة القراءة الشهرية", content: "1. كتاب العادات الذرية\n2. كتاب التفكير السريع والبطيء\n3. كتاب فن اللامبالاة\n4. كتاب قوة العادات", category: "personal", color: "purple", isPinned: false, isFavorite: true, isLocked: false, comments: [], createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date(Date.now() - 86400000).toISOString() },
  { id: "3", title: "ملاحظات دراسة البرمجة", content: "مراجعة مفاهيم React Hooks وكيفية استخدام useEffect و useState بشكل صحيح.", category: "study", color: "green", isPinned: false, isFavorite: false, isLocked: true, password: "1234", comments: [], createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date(Date.now() - 172800000).toISOString() },
  { id: "4", title: "أفكار لتطبيق جديد", content: "تطبيق لإدارة المهام اليومية باستخدام الذكاء الاصطناعي. يمكنه ترتيب المهام حسب الأولوية واقتراح أفضل أوقات إنجازها.", category: "ideas", color: "yellow", isPinned: false, isFavorite: true, isLocked: false, comments: [{ id: "c2", text: "فكرة رائعة! يمكن إضافة تقويم ذكي أيضاً", createdAt: new Date(Date.now() - 100000000).toISOString() }], createdAt: new Date(Date.now() - 259200000).toISOString(), updatedAt: new Date(Date.now() - 259200000).toISOString() },
  { id: "5", title: "مهام اليوم", content: "☐ إنهاء التقرير الأسبوعي\n☐ الاجتماع مع الفريق الساعة 3\n☐ مراجعة التصميم الجديد\n☐ إرسال البريد الإلكتروني للعميل", category: "tasks", color: "orange", isPinned: true, isFavorite: false, isLocked: false, comments: [], createdAt: new Date(Date.now() - 345600000).toISOString(), updatedAt: new Date(Date.now() - 345600000).toISOString() },
  { id: "6", title: "مقولة ملهمة", content: "«النجاح ليس نهائياً والفشل ليس قاتلاً: إنما الشجاعة للاستمرار هي ما يهم.» - ونستون تشرشل", category: "other", color: "pink", isPinned: false, isFavorite: true, isLocked: false, comments: [], createdAt: new Date(Date.now() - 432000000).toISOString(), updatedAt: new Date(Date.now() - 432000000).toISOString() }
];

// ============================================================================
//   4) دوال التخزين المحلي (Load/Save)
// ============================================================================
function loadNotes() {
  // تحميل الملاحظات من التخزين المحلي، أو إرجاع البيانات الافتراضية إن لم توجد
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) return JSON.parse(s);
  } catch {}
  return [...sampleNotes];
}
function saveNotes(notes) {
  // حفظ الملاحظات في التخزين المحلي بصيغة JSON
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)); } catch {}
}

// ============================================================================
//   5) الحالة العامة (State) - كائن يحفظ كل الحالات الحالية للتطبيق
// ============================================================================
const state = {
  notes: loadNotes(),                                                                    // قائمة الملاحظات
  searchQuery: "",                                                                        // نص البحث
  activeFilter: "all",                                                                    // التصفية الحالية
  viewMode: "grid",                                                                       // نمط العرض
  showFavOnly: false,                                                                     // المفضّلة فقط
  selectedNote: null,                                                                     // الملاحظة المعروضة في التفاصيل
  editingNote: null,                                                                      // الملاحظة قيد التعديل
  deleteConfirmId: null,                                                                  // معرّف الملاحظة المراد حذفها
  passwordPromptNote: null,                                                               // الملاحظة المقفلة المراد فتحها
  lang: localStorage.getItem("notes-lang") || "ar",                                       // اللغة الحالية
  themeMode: localStorage.getItem("notes-theme") || "light",                              // الوضع (فاتح/داكن)
  colorTheme: localStorage.getItem("notes-color") || "indigo",                            // لون الثيم
  showSettings: false,                                                                    // إظهار الإعدادات
  showStats: false,                                                                       // إظهار الإحصائيات الموسّعة
  // حالات نموذج إضافة/تعديل ملاحظة
  formData: { title: "", content: "", category: "work", color: "blue", isLocked: false, password: "" }
};

// ============================================================================
//   6) دالة الترجمة المختصرة
// ============================================================================
function t(key) {
  return (translations[state.lang] && translations[state.lang][key]) || key;
}

// ============================================================================
//   7) دوال مساعدة (Helpers)
// ============================================================================

// توليد معرّف فريد
function generateId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 9);
}

// تنسيق التاريخ بحسب لغة المستخدم
function formatDate(iso) {
  const d = new Date(iso);
  const localeMap = { ar: "ar-EG", en: "en-US", fr: "fr-FR" };
  return d.toLocaleDateString(localeMap[state.lang], { year: "numeric", month: "short", day: "numeric" });
}

// تأمين النص من حقن HTML (Escape)
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":'&quot;',"'":"&#39;" }[c]));
}

// ============================================================================
//   8) دوال التصفية والإحصائيات
// ============================================================================

// الحصول على قائمة الملاحظات المُصفّاة (بحث + فئة + مفضّلة + ترتيب)
function getFilteredNotes() {
  let result = [...state.notes];
  // 1) تصفية بالبحث
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      t(n.category).toLowerCase().includes(q)
    );
  }
  // 2) تصفية بالفئة
  if (state.activeFilter !== "all") result = result.filter(n => n.category === state.activeFilter);
  // 3) تصفية المفضّلة فقط
  if (state.showFavOnly) result = result.filter(n => n.isFavorite);
  // 4) ترتيب: المثبّتة أولاً ثم الأحدث
  result.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
  return result;
}

// حساب الإحصائيات (إجمالي/اليوم/الأسبوع/الشهر/المثبّتة/المفضّلة/الفئات)
function getStats() {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 86400000);
  const monthAgo = new Date(now.getTime() - 30 * 86400000);
  const todayStr = now.toDateString();
  return {
    total: state.notes.length,
    today: state.notes.filter(n => new Date(n.createdAt).toDateString() === todayStr).length,
    week: state.notes.filter(n => new Date(n.createdAt) >= weekAgo).length,
    month: state.notes.filter(n => new Date(n.createdAt) >= monthAgo).length,
    pinned: state.notes.filter(n => n.isPinned).length,
    favorites: state.notes.filter(n => n.isFavorite).length,
    byCategory: categoryKeys.map(k => ({ key: k, count: state.notes.filter(n => n.category === k).length }))
  };
}

// ============================================================================
//   9) تطبيق الإعدادات على الواجهة (لغة، وضع داكن، لون الثيم)
// ============================================================================
function applyLanguage() {
  // ضبط اتجاه الصفحة بحسب اللغة (RTL للعربية فقط)
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  // تحديث جميع العناصر التي تحمل خاصية data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  // تحديث جميع العناصر التي تحمل خاصية data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  // إبراز زر اللغة المختار
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });
  localStorage.setItem("notes-lang", state.lang);
}

function applyTheme() {
  // تطبيق وضع الإضاءة (داكن/فاتح) على عنصر <html>
  document.documentElement.classList.toggle("dark", state.themeMode === "dark");
  // تحديث مفتاح التبديل في الواجهة
  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.classList.toggle("active", state.themeMode === "dark");
  // تحديث نص حالة المظهر
  const themeLabel = document.getElementById("themeLabel");
  if (themeLabel) themeLabel.textContent = state.themeMode === "dark" ? t("darkMode") : t("lightMode");
  localStorage.setItem("notes-theme", state.themeMode);
}

function applyColorTheme() {
  // إزالة جميع كلاسات الألوان السابقة
  ["indigo","blue","emerald","rose","orange","purple","cyan"].forEach(c => {
    document.documentElement.classList.remove(`theme-${c}`);
  });
  // إضافة الكلاس الجديد إن لم يكن الافتراضي
  if (state.colorTheme !== "indigo") document.documentElement.classList.add(`theme-${state.colorTheme}`);
  // إبراز اللون المختار في لوحة الإعدادات
  document.querySelectorAll("#colorThemes [data-color]").forEach(b => {
    b.classList.toggle("active", b.dataset.color === state.colorTheme);
  });
  localStorage.setItem("notes-color", state.colorTheme);
}

// ============================================================================
//   10) دوال العرض (Render Functions)
// ============================================================================

// ----- عرض بطاقات الإحصائيات السريعة -----
function renderStatsCards() {
  const stats = getStats();
  const cards = [
    { val: stats.total, label: t("totalNotes"), bg: "bg-primary-soft",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>' },
    { val: stats.pinned, label: t("pinned"), bg: "bg-amber-soft",
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z"/></svg>' },
    { val: stats.favorites, label: t("favorites"), bg: "bg-red-soft",
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>' },
    { val: stats.today, label: t("today"), bg: "bg-emerald-soft",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' }
  ];
  document.getElementById("statsCards").innerHTML = cards.map(c => `
    <div class="stat-card">
      <div class="stat-icon-box ${c.bg}">${c.icon}</div>
      <div>
        <p class="stat-val">${c.val}</p>
        <p class="stat-label">${c.label}</p>
      </div>
    </div>
  `).join("");
}

// ----- عرض الإحصائيات الموسّعة (إن كانت مفتوحة) -----
function renderExtendedStats() {
  const ext = document.getElementById("extendedStats");
  const arrow = document.getElementById("statsArrow");
  const toggleBtn = document.getElementById("toggleStats");
  toggleBtn.querySelector("span").textContent = state.showStats ? t("hideStats") : t("showStats");
  arrow.style.transform = state.showStats ? "rotate(180deg)" : "rotate(0deg)";

  if (!state.showStats) { ext.classList.add("hidden"); return; }
  ext.classList.remove("hidden");

  const stats = getStats();
  const maxCat = Math.max(...stats.byCategory.map(c => c.count), 1);
  ext.innerHTML = `
    <div class="extended-stats-row">
      <div class="extended-stat"><p class="extended-stat-val">${stats.today}</p><p class="extended-stat-label">${t("today")}</p></div>
      <div class="extended-stat"><p class="extended-stat-val">${stats.week}</p><p class="extended-stat-label">${t("thisWeek")}</p></div>
      <div class="extended-stat"><p class="extended-stat-val">${stats.month}</p><p class="extended-stat-label">${t("thisMonth")}</p></div>
    </div>
    <h4 class="cat-stats-title">${t("categoryStats")}</h4>
    <div>
      ${stats.byCategory.map(cat => `
        <div class="cat-bar-row">
          <span class="cat-bar-name">${t(cat.key)}</span>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width:${(cat.count/maxCat)*100}%; background:${categoryColors[cat.key]};"></div>
          </div>
          <span class="cat-bar-count">${cat.count}</span>
        </div>`).join("")}
    </div>
  `;
}

// ----- عرض شريط أزرار التصفية -----
function renderFilterTabs() {
  const wrap = document.getElementById("filterTabs");
  // أزرار الفئات + فاصل + زر المفضّلة
  wrap.innerHTML = filterKeys.map(fk => `
    <button class="filter-btn ${state.activeFilter===fk?'active':''}" data-filter="${fk}">${t(fk)}</button>
  `).join("") + `
    <div class="filter-divider"></div>
    <button class="filter-btn fav-filter-btn ${state.showFavOnly?'active':''}" id="favFilterBtn">
      <svg viewBox="0 0 24 24" fill="${state.showFavOnly?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
      ${t("favorites")}
    </button>
  `;
  // ربط أحداث النقر بأزرار التصفية
  wrap.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { state.activeFilter = b.dataset.filter; render(); });
  document.getElementById("favFilterBtn").onclick = () => { state.showFavOnly = !state.showFavOnly; render(); };
}

// ----- عرض مؤشّر البحث -----
function renderSearchIndicator() {
  const ind = document.getElementById("searchIndicator");
  if (state.searchQuery) {
    ind.classList.remove("hidden");
    ind.innerHTML = `
      <span>${t("searchResults")}: "${escapeHtml(state.searchQuery)}"</span>
      <button class="link-btn" id="clearSearchBtn">${t("clearSearch")}</button>
    `;
    document.getElementById("clearSearchBtn").onclick = () => {
      state.searchQuery = "";
      document.getElementById("searchInput").value = "";
      render();
    };
  } else ind.classList.add("hidden");
}

// ----- عرض شبكة/قائمة الملاحظات -----
function renderNotes() {
  const filtered = getFilteredNotes();
  const container = document.getElementById("notesContainer");
  const empty = document.getElementById("emptyState");

  // تطبيق نمط العرض
  container.classList.toggle("list-view", state.viewMode === "list");

  if (filtered.length === 0) {
    container.innerHTML = "";
    empty.classList.remove("hidden");
    empty.innerHTML = `
      <div class="empty-icon-circle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
      </div>
      <h3>${state.searchQuery ? t("noResults") : t("noNotes")}</h3>
      <p>${state.searchQuery ? `${t("noResultsDesc")} "${escapeHtml(state.searchQuery)}"` : t("noNotesDesc")}</p>
      ${!state.searchQuery ? `<button class="btn-primary" id="emptyCreateBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>${t("createFirst")}</button>` : ""}
    `;
    const ec = document.getElementById("emptyCreateBtn");
    if (ec) ec.onclick = openCreateModal;
    return;
  }
  empty.classList.add("hidden");

  // بناء HTML لكل بطاقة ملاحظة
  container.innerHTML = filtered.map(note => `
    <div class="note-card" data-note-id="${note.id}">
      <div class="color-bar" style="background:${noteColors[note.color]||'#6366f1'}"></div>
      <div class="note-card-header">
        <h3 class="note-card-title">${escapeHtml(note.title)}</h3>
        <div class="note-card-actions">
          <button class="note-action-btn ${note.isPinned?'pinned':''}" data-action="pin" data-id="${note.id}" title="${t("pinned")}">
            <svg viewBox="0 0 24 24" fill="${note.isPinned?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z"/></svg>
          </button>
          <button class="note-action-btn ${note.isFavorite?'fav':''}" data-action="fav" data-id="${note.id}" title="${t("favorites")}">
            <svg viewBox="0 0 24 24" fill="${note.isFavorite?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </button>
        </div>
      </div>
      ${note.isLocked ? `
        <div class="note-card-locked">
          <svg style="width:1.25rem;height:1.25rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          <span>${t("locked")}</span>
        </div>
      ` : `<p class="note-card-content">${escapeHtml(note.content)}</p>`}
      <div class="note-card-footer">
        <span class="note-category-pill" style="background:${categoryColors[note.category]}">${t(note.category)}</span>
        <span class="note-comments-count">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          ${note.comments.length}
        </span>
      </div>
    </div>
  `).join("");

  // ربط أحداث النقر على البطاقات
  container.querySelectorAll(".note-card").forEach(card => {
    card.onclick = (e) => {
      // تجاهل النقر إذا كان على زرّي التثبيت أو المفضّلة
      if (e.target.closest("[data-action]")) return;
      const note = state.notes.find(n => n.id === card.dataset.noteId);
      openNote(note);
    };
  });
  // أحداث أزرار التثبيت والمفضّلة
  container.querySelectorAll("[data-action='pin']").forEach(b => b.onclick = (e) => { e.stopPropagation(); togglePin(b.dataset.id); });
  container.querySelectorAll("[data-action='fav']").forEach(b => b.onclick = (e) => { e.stopPropagation(); toggleFav(b.dataset.id); });
}

// ----- عرض صفحة تفاصيل الملاحظة -----
function renderNoteDetail() {
  const view = document.getElementById("noteDetailView");
  const main = document.getElementById("mainContent");
  const note = state.selectedNote;

  if (!note) {
    view.classList.add("hidden");
    // إظهار باقي محتوى الصفحة الرئيسية
    ["statsCards","filterTabs","notesContainer","searchIndicator"].forEach(id => {
      const el = document.getElementById(id); if (el) el.style.display = "";
    });
    document.querySelector(".stats-toggle-wrap").style.display = "";
    return;
  }

  // إخفاء محتوى الصفحة الرئيسية أثناء عرض التفاصيل
  ["statsCards","filterTabs","notesContainer","searchIndicator","emptyState"].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = "none";
  });
  document.querySelector(".stats-toggle-wrap").style.display = "none";

  view.classList.remove("hidden");
  view.innerHTML = `
    <button class="note-detail-back" id="backBtn">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
      <span>${t("cancel")}</span>
    </button>
    <div class="note-detail-card">
      <div class="color-bar" style="background:${noteColors[note.color]||'#6366f1'}"></div>
      <div class="note-detail-header">
        <h2 class="note-detail-title">${escapeHtml(note.title)}</h2>
        <div class="note-detail-actions">
          <button class="note-action-btn ${note.isPinned?'pinned':''}" id="detailPinBtn" title="${t("pinned")}">
            <svg viewBox="0 0 24 24" fill="${note.isPinned?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z"/></svg>
          </button>
          <button class="note-action-btn ${note.isFavorite?'fav':''}" id="detailFavBtn" title="${t("favorites")}">
            <svg viewBox="0 0 24 24" fill="${note.isFavorite?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </button>
          <button class="note-action-btn" id="detailEditBtn" title="${t("edit")}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          </button>
          <button class="note-action-btn" id="detailDelBtn" title="${t("delete")}" style="color:#ef4444">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </div>
      <div class="note-detail-meta">
        <span class="note-category-pill" style="background:${categoryColors[note.category]}">${t(note.category)}</span>
        <span>${t("createdAt")}: ${formatDate(note.createdAt)}</span>
        <span>${t("updatedAt")}: ${formatDate(note.updatedAt)}</span>
      </div>
      <div class="note-detail-content">${escapeHtml(note.content)}</div>
      <div class="comments-section">
        <h3 class="comments-title">${t("comments")} (${note.comments.length})</h3>
        ${note.comments.length === 0 ? `<p style="color:var(--text-muted); font-size:0.875rem;">${t("noComments")}</p>` : ""}
        ${note.comments.map(c => `
          <div class="comment-item">
            <div>
              <div class="comment-text">${escapeHtml(c.text)}</div>
              <div class="comment-meta">${formatDate(c.createdAt)}</div>
            </div>
            <button class="comment-delete" data-comment-id="${c.id}" title="${t("delete")}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        `).join("")}
        <div class="add-comment-row">
          <input id="newCommentInput" type="text" placeholder="${t("addComment")}" />
          <button class="btn-primary" id="addCommentBtn"><span>+</span></button>
        </div>
      </div>
    </div>
  `;

  // ربط الأحداث
  document.getElementById("backBtn").onclick = () => { state.selectedNote = null; render(); };
  document.getElementById("detailPinBtn").onclick = () => { togglePin(note.id); };
  document.getElementById("detailFavBtn").onclick = () => { toggleFav(note.id); };
  document.getElementById("detailEditBtn").onclick = () => openEditModal(note);
  document.getElementById("detailDelBtn").onclick = () => { state.deleteConfirmId = note.id; renderDeleteModal(); };
  // إضافة تعليق
  document.getElementById("addCommentBtn").onclick = () => {
    const inp = document.getElementById("newCommentInput");
    if (inp.value.trim()) { addComment(note.id, inp.value.trim()); inp.value = ""; }
  };
  document.getElementById("newCommentInput").onkeydown = (e) => {
    if (e.key === "Enter") document.getElementById("addCommentBtn").click();
  };
  // حذف تعليقات
  view.querySelectorAll(".comment-delete").forEach(b => {
    b.onclick = () => deleteComment(note.id, b.dataset.commentId);
  });
}

// ----- عرض نوافذ التأكيد وكلمة المرور -----
function renderDeleteModal() {
  const m = document.getElementById("deleteConfirmModal");
  m.classList.toggle("hidden", state.deleteConfirmId === null);
}
function renderPasswordModal() {
  const m = document.getElementById("passwordModal");
  const err = document.getElementById("passwordError");
  m.classList.toggle("hidden", state.passwordPromptNote === null);
  if (state.passwordPromptNote) {
    document.getElementById("passwordPromptInput").value = "";
    err.classList.add("hidden");
    setTimeout(() => document.getElementById("passwordPromptInput").focus(), 50);
  }
}

// ============================================================================
//   11) عمليات الملاحظات (CRUD + توابع مساعدة)
// ============================================================================
function addNote(data) {
  // إضافة ملاحظة جديدة في بداية القائمة
  const n = { ...data, id: generateId(), isPinned: false, isFavorite: false, comments: [],
              createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  state.notes.unshift(n);
  saveNotes(state.notes); render();
}
function updateNote(id, data) {
  // تحديث ملاحظة موجودة
  const idx = state.notes.findIndex(n => n.id === id);
  if (idx === -1) return;
  state.notes[idx] = { ...state.notes[idx], ...data, updatedAt: new Date().toISOString() };
  if (state.selectedNote?.id === id) state.selectedNote = state.notes[idx];
  saveNotes(state.notes); render();
}
function deleteNote(id) {
  // حذف ملاحظة وإغلاق النوافذ المرتبطة
  state.notes = state.notes.filter(n => n.id !== id);
  state.deleteConfirmId = null;
  state.selectedNote = null;
  saveNotes(state.notes); render();
}
function togglePin(id) {
  // تبديل حالة التثبيت
  const n = state.notes.find(x => x.id === id); if (!n) return;
  n.isPinned = !n.isPinned;
  if (state.selectedNote?.id === id) state.selectedNote = n;
  saveNotes(state.notes); render();
}
function toggleFav(id) {
  // تبديل حالة المفضّلة
  const n = state.notes.find(x => x.id === id); if (!n) return;
  n.isFavorite = !n.isFavorite;
  if (state.selectedNote?.id === id) state.selectedNote = n;
  saveNotes(state.notes); render();
}
function addComment(noteId, text) {
  // إضافة تعليق جديد على ملاحظة
  const n = state.notes.find(x => x.id === noteId); if (!n) return;
  n.comments.push({ id: generateId(), text, createdAt: new Date().toISOString() });
  if (state.selectedNote?.id === noteId) state.selectedNote = n;
  saveNotes(state.notes); render();
}
function deleteComment(noteId, commentId) {
  // حذف تعليق من ملاحظة
  const n = state.notes.find(x => x.id === noteId); if (!n) return;
  n.comments = n.comments.filter(c => c.id !== commentId);
  if (state.selectedNote?.id === noteId) state.selectedNote = n;
  saveNotes(state.notes); render();
}

// فتح ملاحظة (مع التحقق من القفل)
function openNote(note) {
  if (note.isLocked) { state.passwordPromptNote = note; renderPasswordModal(); }
  else { state.selectedNote = note; render(); }
}

// ============================================================================
//   12) نموذج إضافة/تعديل ملاحظة
// ============================================================================
function openCreateModal() {
  // فتح النموذج لإنشاء ملاحظة جديدة
  state.editingNote = null;
  state.formData = { title: "", content: "", category: "work", color: "blue", isLocked: false, password: "" };
  fillForm();
  document.getElementById("modalTitle").textContent = t("newNote");
  document.getElementById("noteModal").classList.remove("hidden");
  setupAIButton(); // إعداد زر الذكاء الاصطناعي
}
function openEditModal(note) {
  // فتح النموذج لتعديل ملاحظة موجودة
  state.editingNote = note;
  state.formData = { title: note.title, content: note.content, category: note.category,
                     color: note.color, isLocked: note.isLocked, password: note.password || "" };
  fillForm();
  document.getElementById("modalTitle").textContent = t("edit");
  document.getElementById("noteModal").classList.remove("hidden");
  setupAIButton(); // إعداد زر الذكاء الاصطناعي
}
function closeModal() {
  // إغلاق نموذج الإضافة/التعديل
  document.getElementById("noteModal").classList.add("hidden");
  state.editingNote = null;
}

// ملء حقول النموذج بقيم formData
function fillForm() {
  document.getElementById("noteTitleInput").value = state.formData.title;
  document.getElementById("noteContentInput").value = state.formData.content;
  document.getElementById("lockCheckbox").checked = state.formData.isLocked;
  document.getElementById("lockPassword").value = state.formData.password;
  document.getElementById("lockPassword").classList.toggle("hidden", !state.formData.isLocked);
  // أزرار اختيار الفئة
  document.getElementById("categoryButtons").innerHTML = categoryKeys.map(k => `
    <button type="button" class="cat-pick-btn ${state.formData.category===k?'active':''}" data-cat="${k}"
            style="${state.formData.category===k?`background:${categoryColors[k]}`:''}">${t(k)}</button>
  `).join("");
  document.querySelectorAll("#categoryButtons [data-cat]").forEach(b => b.onclick = () => {
    state.formData.category = b.dataset.cat; fillForm();
  });
  // دوائر اختيار اللون
  document.getElementById("noteColorButtons").innerHTML = Object.keys(noteColors).map(c => `
    <button type="button" class="color-circle ${state.formData.color===c?'active':''}" data-clr="${c}"
            style="background:${noteColors[c]}"></button>
  `).join("");
  document.querySelectorAll("#noteColorButtons [data-clr]").forEach(b => b.onclick = () => {
    state.formData.color = b.dataset.clr; fillForm();
  });
}

// حفظ النموذج (إضافة جديدة أو تحديث)
function saveForm() {
  const title = document.getElementById("noteTitleInput").value.trim();
  const content = document.getElementById("noteContentInput").value.trim();
  if (!title || !content) { alert(t("title") + " / " + t("content")); return; }
  const isLocked = document.getElementById("lockCheckbox").checked;
  const password = document.getElementById("lockPassword").value;
  const data = { title, content, category: state.formData.category, color: state.formData.color,
                 isLocked, password: isLocked ? password : "" };
  if (state.editingNote) updateNote(state.editingNote.id, data);
  else addNote({ ...data, comments: [] });
  closeModal();
}

// ============================================================================
//   13) دالة العرض الرئيسية (Re-render كامل التطبيق)
// ============================================================================
function render() {
  applyLanguage();
  applyTheme();
  applyColorTheme();
  renderStatsCards();
  renderExtendedStats();
  renderFilterTabs();
  renderSearchIndicator();
  renderNotes();
  renderNoteDetail();
  renderDeleteModal();
  renderPasswordModal();
  // تحديث أزرار العرض (شبكة/قائمة)
  document.getElementById("gridViewBtn").classList.toggle("active", state.viewMode === "grid");
  document.getElementById("listViewBtn").classList.toggle("active", state.viewMode === "list");
}

// ============================================================================
//   14) تهيئة الأحداث (Event Bindings) - تُربط مرة واحدة عند تحميل الصفحة
// ============================================================================
function initEvents() {
  // البحث
  document.getElementById("searchInput").oninput = (e) => { state.searchQuery = e.target.value; render(); };
  // أزرار العرض
  document.getElementById("gridViewBtn").onclick = () => { state.viewMode = "grid"; render(); };
  document.getElementById("listViewBtn").onclick = () => { state.viewMode = "list"; render(); };
  // زر الإعدادات
  document.getElementById("settingsBtn").onclick = (e) => {
    e.stopPropagation();
    document.getElementById("settingsPanel").classList.toggle("hidden");
  };
  // إغلاق الإعدادات عند النقر خارجها
  document.addEventListener("click", (e) => {
    const panel = document.getElementById("settingsPanel");
    const btn = document.getElementById("settingsBtn");
    if (!panel.classList.contains("hidden") && !panel.contains(e.target) && !btn.contains(e.target)) {
      panel.classList.add("hidden");
    }
  });
  // أزرار اللغة
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { state.lang = b.dataset.lang; render(); });
  // مفتاح الوضع الداكن
  document.getElementById("themeToggle").onclick = () => {
    state.themeMode = state.themeMode === "dark" ? "light" : "dark"; render();
  };
  // اختيار لون الثيم
  document.querySelectorAll("#colorThemes [data-color]").forEach(b => {
    b.onclick = () => { state.colorTheme = b.dataset.color; render(); };
  });
  // زر الإضافة (الرئيسي + العائم)
  document.getElementById("addNoteBtn").onclick = openCreateModal;
  document.getElementById("floatingAddBtn").onclick = openCreateModal;
  // زر طي/فتح الإحصائيات
  document.getElementById("toggleStats").onclick = () => { state.showStats = !state.showStats; render(); };
  // أزرار نموذج الإضافة/التعديل
  document.getElementById("closeModalBtn").onclick = closeModal;
  document.getElementById("cancelNoteBtn").onclick = closeModal;
  document.getElementById("saveNoteBtn").onclick = saveForm;
  // مربع القفل بكلمة مرور
  document.getElementById("lockCheckbox").onchange = (e) => {
    state.formData.isLocked = e.target.checked;
    document.getElementById("lockPassword").classList.toggle("hidden", !e.target.checked);
  };
  // إغلاق نافذة الإضافة عند النقر على الخلفية
  document.getElementById("noteModal").onclick = (e) => {
    if (e.target.id === "noteModal") closeModal();
  };
  // نافذة تأكيد الحذف
  document.getElementById("confirmDeleteBtn").onclick = () => deleteNote(state.deleteConfirmId);
  document.getElementById("cancelDeleteBtn").onclick = () => { state.deleteConfirmId = null; renderDeleteModal(); };
  document.getElementById("deleteConfirmModal").onclick = (e) => {
    if (e.target.id === "deleteConfirmModal") { state.deleteConfirmId = null; renderDeleteModal(); }
  };
  // نافذة كلمة المرور
  document.getElementById("unlockBtn").onclick = () => {
    const inp = document.getElementById("passwordPromptInput");
    if (state.passwordPromptNote && inp.value === state.passwordPromptNote.password) {
      state.selectedNote = state.passwordPromptNote;
      state.passwordPromptNote = null;
      render();
    } else {
      document.getElementById("passwordError").classList.remove("hidden");
    }
  };
  document.getElementById("passwordPromptInput").onkeydown = (e) => {
    if (e.key === "Enter") document.getElementById("unlockBtn").click();
  };
  document.getElementById("cancelPasswordBtn").onclick = () => { state.passwordPromptNote = null; renderPasswordModal(); };
  document.getElementById("passwordModal").onclick = (e) => {
    if (e.target.id === "passwordModal") { state.passwordPromptNote = null; renderPasswordModal(); }
  };
  // تحديث سنة التذييل
  document.getElementById("footerYear").textContent = new Date().getFullYear();
}

// ============================================================================
//   15) نقطة بداية التطبيق - تشغيل عند تحميل DOM
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initEvents(); // ربط أحداث جميع الأزرار والحقول مرة واحدة
  render();     // العرض الأولي
});


// ============================================================================
//   16) ميزة "المساعد الذكي" (AI Assistant Integration) - تمت إضافتها
// ============================================================================

/**
 * إعداد زر الذكاء الاصطناعي داخل النافذة المنبثقة
 */
function setupAIButton() {
  const modalActions = document.getElementById("modalActions");
  if (!modalActions) return;
  
  // إزالة الزر القديم إن وجد
  const existingBtn = document.getElementById("aiAskBtn");
  if (existingBtn) existingBtn.remove();

  // إنشاء حاوية النتائج إن لم تكن موجودة
  if (!document.getElementById("aiResultBox")) {
    const aiResultDiv = document.createElement("div");
    aiResultDiv.id = "aiResultBox";
    aiResultDiv.className = "ai-response-area hidden mt-4 p-4 rounded-lg border bg-gray-50 dark:bg-gray-800";
    modalActions.insertBefore(aiResultDiv, modalActions.firstChild);
  }

  // إنشاء زر المساعد الذكي
  const aiBtn = document.createElement("button");
  aiBtn.id = "aiAskBtn";
  aiBtn.type = "button";
  aiBtn.className = "btn-secondary flex items-center gap-2";
  aiBtn.innerHTML = '🤖 <span data-i18n="showStats">Assistant</span>';
  aiBtn.onclick = askAI;
  
  // وضع الزر قبل زر الحفظ
  const saveBtn = document.getElementById("saveNoteBtn");
  modalActions.insertBefore(aiBtn, saveBtn);
}

/**
 * دالة استدعاء المساعد الذكي
 * تقوم بتحليل النص وتقديم اقتراحات أو تنسيقات تلقائية
 */
function askAI() {
  const contentInput = document.getElementById("noteContentInput");
  let text = contentInput.value;

  if (!text.trim()) {
    alert(t("content") + ": " + t("cancel")); // تلميح بضرورة كتابة شيء
    return;
  }

  // محاكاة حالة التحميل (Loading...)
  const aiResultDiv = document.getElementById("aiResultBox");
  aiResultDiv.classList.remove("hidden");
  aiResultDiv.innerHTML = `
    <div class="ai-loading flex flex-col items-center justify-center py-6">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-3"></div>
      <span class="text-sm opacity-70">${t("searchResults")}...</span>
    </div>
  `;
  
  document.getElementById("saveNoteBtn").disabled = true; // منع الحفظ أثناء التفكير

  setTimeout(() => {
    // خوارزمية بسيطة لمعالجة النص (Simulation Logic)
    let processedText = "";
    let aiFeedback = "";
    
    // 1- إذا بدا وكأنها قائمة مهام -> نقوم بتنسيقها
    if (text.includes("1.") || text.includes("•") || text.split("\n").length > 3) {
      processedText = text.split("\n").map(line => 
        line.trim().startsWith("☐") ? line : "✅ " + line
      ).join("\n");
      aiFeedback = "✨ " + t("tasks") + " " + t("showStats");
    } 
    // 2- إضافة عنوان تلقائي ومقدمة
    else if (text.length > 50) {
      const words = text.split(" ").slice(0, 3).join(" ");
      processedText = `⭐ ${words}\n\n💡 ${text}`;
      aiFeedback = "💡 " + t("ideas") + " " + t("createFirst");
    }
    // 3- نص قصير بسيط
    else {
      processedText = `⚡ ${text}`;
      aiFeedback = "✨ " + t("newNote");
    }

    // عرض النتيجة
    aiResultDiv.innerHTML = `
      <div class="ai-card">
        <h4 class="ai-title mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">🤖 ${aiFeedback}</h4>
        <pre class="ai-content whitespace-pre-wrap text-sm bg-white dark:bg-gray-700 p-3 rounded border">${processedText}</pre>
        <button onclick="applyAiSuggestion()" class="btn-primary btn-sm mt-2 w-full" id="applyAiBtn">
          💡 ${t("save")} ${t("edit")}
        </button>
      </div>
    `;
    document.getElementById("saveNoteBtn").disabled = false;
    
  }, 1500); // تأخير زمني وهمي لإعطاء شعور بالتفكير
}

/**
 * تطبيق الاقتراح المقترح من الذكاء الاصطناعي في حقل المحتوى
 */
window.applyAiSuggestion = function() {
  const resultHtml = document.querySelector(".ai-card pre.ai-content");
  if (resultHtml) {
    document.getElementById("noteContentInput").value = resultHtml.innerText;
    document.getElementById("aiResultBox").classList.add("hidden");
    fillForm(); // تحديث النموذج لتأكيد التغيير
  }
};
```