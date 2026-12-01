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
  document.title = `${data.course.title} · חומרי הקורס`;
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">${esc(data.course.lecturer)}</p>
      <h1>${esc(data.course.title)}</h1>
      <p class="lead">${esc(data.course.subtitle)}</p>
    </section>
    ${cur ? `
    <a class="current" href="lesson.html?id=${cur.id}">
      <span class="icon">${svg(cur.icon)}</span>
      <span>
        <p class="tag">השיעור הנוכחי · מפגש ${cur.id}</p>
        <h3>${esc(cur.title)}</h3>
        <p class="sum">${esc(cur.summary)}</p>
      </span>
      <span class="go">לקבצים להורדה</span>
    </a>` : ""}
    <h2>כל השיעורים</h2>
    <div class="grid">
      ${lessons.map((l) => `
        <a class="lesson" href="lesson.html?id=${l.id}">
          <span class="icon">${svg(l.icon)}</span>
          <p class="num">מפגש ${l.id}</p>
          <h3>${esc(l.title)}</h3>
          <p class="count">${filesLabel(countFiles(l))}</p>
        </a>`).join("")}
    </div>`;
}

function renderLesson(data, root) {
  const id = Number(new URLSearchParams(location.search).get("id")) || data.currentLesson;
  const l = data.lessons.find((x) => x.id === id);
  if (!l) {
    root.innerHTML = `<section class="hero"><h1>השיעור לא נמצא</h1><p class="lead"><a href="./">חזרה לעמוד הבית</a></p></section>`;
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
    <section class="lesson-head">
      <span class="icon">${svg(l.icon)}</span>
      <div>
        <p class="eyebrow">מפגש ${l.id}</p>
        <h1>${esc(l.title)}</h1>
        <p class="lead">${esc(l.summary)}</p>
      </div>
    </section>
    ${l.downloadAll ? `<a class="all" href="${esc(l.downloadAll.path)}" download="${esc(l.downloadAll.download || "")}">${svg("download")} הורדת כל הקבצים <small>${esc(l.downloadAll.size || "")}</small></a>` : ""}
    ${(l.groups || []).map((g) => `<h2>${esc(g.title)}</h2><div class="files">${(g.files || []).map(file).join("")}</div>`).join("") || `<p class="empty">עדיין אין קבצים לשיעור הזה.</p>`}
    <p class="note">מסמכי התרגול בדיוניים ונכתבו לצורך הקורס. הם אינם מסמכים רשמיים.</p>`;
}

(async () => {
  const root = document.getElementById("app");
  try {
    const data = await load();
    (document.body.dataset.page === "lesson" ? renderLesson : renderHome)(data, root);
  } catch (e) {
    console.error(e);
    root.innerHTML = `<section class="hero"><h1>לא הצלחנו לטעון את החומרים</h1><p class="lead">נסו לרענן את העמוד.</p></section>`;
  }
})();
