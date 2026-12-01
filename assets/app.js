// כוכבית – אתר חומרי הקורס. כל התוכן מגיע מ-data/lessons.json.
const ICONS = {
  palette: '<path d="M12 22a10 10 0 1 1 10-10c0 2.2-1.8 3.5-4 3.5h-1.8a1.7 1.7 0 0 0-1.2 2.9c.3.3.5.7.5 1.2A2.4 2.4 0 0 1 12 22Z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  slides: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 21V5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
  spark: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
};
const svg = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const countFiles = (l) => (l.groups || []).reduce((n, g) => n + (g.files || []).length, 0);
const filesLabel = (n) => (n === 1 ? "קובץ אחד להורדה" : `${n} קבצים להורדה`);

async function load() {
  const res = await fetch("data/lessons.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("lessons.json " + res.status);
  return res.json();
}

function renderHome(data, root) {
  const lessons = [...data.lessons].sort((a, b) => b.id - a.id);
  const cur = lessons.find((l) => l.id === data.currentLesson) || lessons[0];
  const c = data.course;
  document.title = `${c.title} · חומרי הקורס`;
  const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>';
  root.innerHTML = `
    <section class="hero wrap">
      <img class="logo rise" src="assets/logo.png" alt="KA Group">
      <h1 class="rise d1">${esc(c.title)}</h1>
      <p class="tagline rise d2">${esc(c.tagline || "")}</p>
      <p class="lead rise d2">${esc(c.subtitle)}</p>
      <div class="cta rise d3">
        ${cur ? `<a class="btn" href="lesson.html?id=${cur.id}">לשיעור הנוכחי</a>` : ""}
        <a class="more" href="#lessons">כל השיעורים ${chev}</a>
      </div>
    </section>
    ${cur ? `
    <div class="wrap">
      <a class="tile-dark rise d3" href="lesson.html?id=${cur.id}">
        <span class="bg" style="background-image:url('${esc(cur.heroImage || "")}')"></span>
        <span class="inner">
          <p class="tag">השיעור הנוכחי · מפגש ${cur.id}</p>
          <h2>${esc(cur.title)}</h2>
          <p class="sum">${esc(cur.summary)}</p>
          <span class="cta">
            <span class="btn light">${svg("download")} לקבצים להורדה</span>
            <span class="more on-dark">${filesLabel(countFiles(cur))} ${chev}</span>
          </span>
        </span>
      </a>
    </div>` : ""}
    <section class="section wrap">
      <h2 class="section-title">מה מחכה לכם בכל שיעור</h2>
      <p class="section-sub">שלושה דברים, תמיד באותו מקום.</p>
      <div class="trio">
        <div class="feature"><span class="icon">${svg("file")}</span><h3>דף תרגול</h3><p>התרגילים צעד אחר צעד, עם בקשות מוכנות להעתקה.</p></div>
        <div class="feature"><span class="icon orange">${svg("download")}</span><h3>קבצי תרגול</h3><p>כל חומרי הגלם שצריך כדי לתרגל גם בבית.</p></div>
        <div class="feature"><span class="icon dark">${svg("spark")}</span><h3>משימה לבית</h3><p>תרגיל קצר אחד שמחבר את השיעור לעבודה שלכם.</p></div>
      </div>
    </section>
    <section class="section wrap" id="lessons">
      <h2 class="section-title">כל השיעורים</h2>
      <p class="section-sub">${lessons.length === 1 ? "השיעורים הבאים יתווספו כאן אחרי כל מפגש." : "בוחרים שיעור ומורידים את הקבצים."}</p>
      <div class="grid${lessons.length === 1 ? " single" : ""}">
        ${lessons.map((l) => `
          <a class="lesson" href="lesson.html?id=${l.id}">
            <span class="thumb"${l.cardImage ? ` style="background-image:url('${esc(l.cardImage)}')"` : ""}>${l.cardImage ? "" : svg(l.icon)}</span>
            <span class="body">
              <p class="num">מפגש ${l.id}</p>
              <h3>${esc(l.title)}</h3>
              <p class="count">${filesLabel(countFiles(l))}</p>
              <span class="more">לקבצים ${chev}</span>
            </span>
          </a>`).join("")}
      </div>
    </section>`;
}

function renderLesson(data, root) {
  const id = Number(new URLSearchParams(location.search).get("id")) || data.currentLesson;
  const l = data.lessons.find((x) => x.id === id);
  if (!l) {
    root.innerHTML = `<section class="lesson-hero wrap"><h1>השיעור לא נמצא</h1><p class="lead"><a href="./">חזרה לעמוד הבית</a></p></section>`;
    return;
  }
  document.title = `מפגש ${l.id} · ${l.title} · ${data.course.title}`;
  const file = (f) => `
    <a class="file" href="${esc(f.path)}" download="${esc(f.download || "")}">
      <span class="badge ${esc(f.type)}">${esc(f.type)}</span>
      <span class="txt"><p class="name">${esc(f.name)}</p><p class="desc">${esc(f.desc)}</p></span>
      <span class="dl">${svg("download")} הורדה <small>${esc(f.size || "")}</small></span>
    </a>`;
  root.innerHTML = `
    <section class="lesson-hero wrap">
      <span class="icon rise">${svg(l.icon)}</span>
      <p class="eyebrow rise d1">מפגש ${l.id}</p>
      <h1 class="rise d1">${esc(l.title)}</h1>
      <p class="lead rise d2">${esc(l.summary)}</p>
      ${l.downloadAll ? `<div class="cta rise d3"><a class="btn" href="${esc(l.downloadAll.path)}" download="${esc(l.downloadAll.download || "")}">${svg("download")} הורדת כל הקבצים <small>${esc(l.downloadAll.size || "")}</small></a></div>` : ""}
    </section>
    <div class="wrap">
      ${(l.groups || []).map((g) => `<h2 class="group-title">${esc(g.title)}</h2><div class="files">${(g.files || []).map(file).join("")}</div>`).join("") || `<p class="empty">עדיין אין קבצים לשיעור הזה.</p>`}
      <p class="note">מסמכי התרגול בדיוניים ונכתבו לצורך הקורס. הם אינם מסמכים רשמיים.</p>
    </div>`;
}

(async () => {
  const root = document.getElementById("app");
  try {
    const data = await load();
    (document.body.dataset.page === "lesson" ? renderLesson : renderHome)(data, root);
  } catch (e) {
    console.error(e);
    root.innerHTML = `<section class="lesson-hero wrap"><h1>לא הצלחנו לטעון את החומרים</h1><p class="lead">נסו לרענן את העמוד.</p></section>`;
  }
})();
