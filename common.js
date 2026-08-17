// ---------------------------------------------------------------------------
// Shared translations, level metadata, and page-chrome helpers.
// Static/client-side port of the original Flask reflected-XSS training lab.
// ---------------------------------------------------------------------------

const UI = {
  en: {
    home_title: "🎯 Reflected XSS Training Lab",
    home_desc: "Choose a level. Each one has a different filter or context.",
    back: "← Back to all levels",
    easy: "EASY", medium: "MEDIUM", hard: "HARD",
    goal_label: "Goal:",
    context_label: "Context:",
    search_placeholder: "Search...",
    name_placeholder: "Your name",
    comment_placeholder: "Comment...",
    bio_placeholder: "Bio...",
    btn_search: "Search",
    btn_update: "Update",
    btn_post: "Post",
    btn_save: "Save",
    result_prefix: "You searched for:",
    comment_preview: "Comment preview:",
    bio_preview: "Bio preview:",
    encoded_result: "Encoded result shown to user:",
    hidden_note: "(There is a hidden element elsewhere on the page carrying your raw, unencoded input.)",
    solved: "✅ Solved! Your payload executed JavaScript in the page context.",
    footer: "Training use only — do not deploy publicly. All levels are intentionally vulnerable.",
  },
  ckb: {
    home_title: "🎯 تاقیگەی ڕاهێنان بۆ Reflected XSS",
    home_desc: "ئاستێک هەڵبژێرە. هەر ئاستێک فلتەر یان دۆخێکی جیاوازی هەیە.",
    back: "→ گەڕانەوە بۆ هەموو ئاستەکان",
    easy: "ئاسان", medium: "مامناوەند", hard: "قورس",
    goal_label: "ئامانج:",
    context_label: "دۆخ:",
    search_placeholder: "گەڕان...",
    name_placeholder: "ناوت",
    comment_placeholder: "بۆچوون...",
    bio_placeholder: "دەربارەی خۆت...",
    btn_search: "گەڕان",
    btn_update: "نوێکردنەوە",
    btn_post: "بڵاوکردنەوە",
    btn_save: "پاشەکەوتکردن",
    result_prefix: "گەڕایت بۆ:",
    comment_preview: "پێشبینینی بۆچوون:",
    bio_preview: "پێشبینینی زانیاری کەسی:",
    encoded_result: "ئەنجامی نیشاندراو بە بەکارهێنەر:",
    hidden_note: "(توخمێکی شاراوە لە شوێنێکی تری پەڕەکەدا هەیە کە داتای خاوی تۆی هەڵگرتووە.)",
    solved: "✅ چارەسەرکرا! کۆدی JavaScript ـەکەت جێبەجێ بوو.",
    footer: "تەنها بۆ ڕاهێنان — بەکاری مەهێنە لە ئینتەرنێتی گشتیدا. هەموو ئاستەکان بە ئەنقەست لاواز کراون.",
  },
};

const LEVELS = [
  {
    id: 1, path: "level1.html", difficulty: "easy",
    title: { en: "Level 1", ckb: "ئاستی ١" },
    context: {
      en: "Protection: none.",
      ckb: "پاراستن: هیچ نییە.",
    },
    goal: {
      en: "Make the browser execute your JavaScript.",
      ckb: "وا بکە وێبگەڕەکە کۆدی JavaScript ـەکەت جێبەجێ بکات.",
    },
  },
  {
    id: 2, path: "level2.html", difficulty: "easy",
    title: { en: "Level 2", ckb: "ئاستی ٢" },
    context: {
      en: "Protection: none — but the reflection point is inside an HTML attribute, not the page body.",
      ckb: "پاراستن: هیچ نییە — بەڵام شوێنی دەرکەوتنەکە لەناو ئەتریبیوتێکی HTML ـە، نەک لەش پەڕەکە.",
    },
    goal: {
      en: "Break out of the attribute to execute your JavaScript.",
      ckb: "لە ئەتریبیوتەکە دەرچۆ بۆ ئەوەی کۆدی JavaScript ـەکەت جێبەجێ بکەیت.",
    },
  },
  {
    id: 3, path: "level3.html", difficulty: "medium",
    title: { en: "Level 3", ckb: "ئاستی ٣" },
    context: {
      en: "Protection: a keyword blocklist strips one specific word from your input.",
      ckb: "پاراستن: لیستێکی قەدەغەکراو وشەیەکی دیاریکراو لە داتاکەت لادەبات.",
    },
    goal: {
      en: "Execute your JavaScript without that keyword surviving.",
      ckb: "کۆدی JavaScript ـەکەت جێبەجێ بکە بەبێ ئەوەی وشە قەدەغەکراوەکە بمێنێتەوە.",
    },
  },
  {
    id: 4, path: "level4.html", difficulty: "medium",
    title: { en: "Level 4", ckb: "ئاستی ٤" },
    context: {
      en: "Protection: HTML encoding — but only applied to one of two reflection points.",
      ckb: "پاراستن: کۆدکردنی HTML — بەڵام تەنها لە یەکێک لە دوو شوێنی دەرکەوتن جێبەجێ کراوە.",
    },
    goal: {
      en: "Find the unsanitized sink and execute your JavaScript there.",
      ckb: "ئەو شوێنە بدۆزەرەوە کە پاکژ نەکراوە و کۆدەکەت تێیدا جێبەجێ بکە.",
    },
  },
  {
    id: 5, path: "level5.html", difficulty: "hard",
    title: { en: "Level 5", ckb: "ئاستی ٥" },
    context: {
      en: "Protection: a blocklist of common tags (script, img) and event handlers (onerror, onload).",
      ckb: "پاراستن: لیستێکی قەدەغەکراوی تاگی باو (script, img) و هاندلەری بۆیدادان (onerror, onload).",
    },
    goal: {
      en: "Find a tag/handler combination that isn't on the blocklist.",
      ckb: "تێکەڵەیەکی تاگ و هاندلەر بدۆزەرەوە کە لە لیستی قەدەغەکراودا نییە.",
    },
  },
  {
    id: 6, path: "level6.html", difficulty: "hard",
    title: { en: "Level 6", ckb: "ئاستی ٦" },
    context: {
      en: 'Protection: the string "script" tag is stripped — but the reflection point is inside a JavaScript string, not HTML.',
      ckb: "پاراستن: وشەی script لادەبرێت — بەڵام شوێنی دەرکەوتنەکە لەناو زنجیرەیەکی JavaScript ـە، نەک HTML.",
    },
    goal: {
      en: "Break out of the JavaScript string to execute your own code.",
      ckb: "لە زنجیرەکەی JavaScript دەرچۆ بۆ ئەوەی کۆدی خۆت جێبەجێ بکەیت.",
    },
  },
];

function getLang() {
  const params = new URLSearchParams(location.search);
  const lang = params.get("lang");
  return lang === "ckb" ? "ckb" : "en";
}

function t(lang) {
  return UI[lang];
}

function applyDirection(lang) {
  const rtl = lang === "ckb";
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", rtl);
}

// Builds "?lang=xx" preserving nothing else — matches original app's lang links.
function langHref(path, lang) {
  return `${path}?lang=${lang}`;
}

function renderLangSwitch(containerEl, path, lang) {
  containerEl.innerHTML = "";
  containerEl.className = "lang-switch";
  ["en", "ckb"].forEach((code) => {
    const a = document.createElement("a");
    a.href = langHref(path, code);
    a.textContent = code === "en" ? "EN" : "کوردی";
    if (code === lang) a.classList.add("active");
    containerEl.appendChild(a);
  });
}

function renderHomeNav(containerEl, lang) {
  const h1 = document.createElement("h1");
  h1.style.margin = "0";
  h1.textContent = t(lang).home_title;
  const switchDiv = document.createElement("div");
  const nav = document.createElement("div");
  nav.className = "nav";
  nav.appendChild(h1);
  nav.appendChild(switchDiv);
  containerEl.appendChild(nav);
  renderLangSwitch(switchDiv, "index.html", lang);
}

function renderLevelNav(containerEl, path, lang) {
  const ui = t(lang);
  const nav = document.createElement("div");
  nav.className = "nav";
  const back = document.createElement("a");
  back.href = langHref("index.html", lang);
  back.textContent = ui.back;
  const switchDiv = document.createElement("div");
  nav.appendChild(back);
  nav.appendChild(switchDiv);
  containerEl.appendChild(nav);
  renderLangSwitch(switchDiv, path, lang);
}

function renderLevelHeader(containerEl, lvl, lang) {
  const ui = t(lang);
  const h1 = document.createElement("h1");
  h1.textContent = lvl.title[lang];
  const meta = document.createElement("div");
  meta.className = "meta";
  const b = document.createElement("b");
  b.textContent = ui.context_label;
  meta.appendChild(b);
  meta.appendChild(document.createTextNode(" " + lvl.context[lang]));
  containerEl.appendChild(h1);
  containerEl.appendChild(meta);
}

function renderFooter(containerEl, lang) {
  const footer = document.createElement("footer");
  footer.textContent = t(lang).footer;
  containerEl.appendChild(footer);
}

function renderSolvedBanner(containerEl, lang, isSolved) {
  containerEl.innerHTML = "";
  if (!isSolved) return;
  const div = document.createElement("div");
  div.className = "win";
  div.textContent = t(lang).solved;
  containerEl.appendChild(div);
}

// Renders the level cards on the home page.
function renderLevelCards(containerEl, lang) {
  const ui = t(lang);
  LEVELS.forEach((lvl) => {
    const a = document.createElement("a");
    a.className = "level-link";
    a.href = langHref(lvl.path, lang);

    const card = document.createElement("div");
    card.className = "card";

    const badge = document.createElement("span");
    badge.className = "badge " + lvl.difficulty;
    badge.textContent = ui[lvl.difficulty];

    const h2 = document.createElement("h2");
    h2.textContent = lvl.title[lang];

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = lvl.context[lang];

    card.appendChild(badge);
    card.appendChild(h2);
    card.appendChild(meta);
    a.appendChild(card);
    containerEl.appendChild(a);
  });
}
