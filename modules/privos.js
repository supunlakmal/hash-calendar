// Standalone announcement. Use <script type="module" src="/modules/privos.js"></script>.
const script = [...document.scripts].find(node => node.src === import.meta.url);

export function promote({ source, description } = {}) {
  if (window.top !== window || document.querySelector('[data-privos="announcement"]')) return;

  const placement = script?.parentElement;
  const container = placement && document.body.contains(placement) && placement !== document.body
    ? placement
    : document.querySelector(".app > .container, body > .container, body > .app") || document.body;
  const project = script?.dataset.privosBanner || source || location.hostname;
  const key = "privos.announcement.v2." + project;
  try {
    if (localStorage.getItem(key) === "1") return;
  } catch {
    // Dismissal still works for this page when browser storage is disabled.
  }

  const host = document.createElement("div");
  host.dataset.privos = "announcement";
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
    <style>
      :host {
        display:block; flex:none; width:100%; box-sizing:border-box;
        --ink:#105852; --paper:#e4f6f2; --line:#b9dfd7;
        font:500 14px/1.45 system-ui,sans-serif; letter-spacing:normal;
      }
      :host-context([data-theme="dark"]), :host-context(.dark), :host-context(.dark-mode) {
        --ink:#95ebde; --paper:#123836; --line:#2c5556;
      }
      :host-context(.embed-mode) { display:none }
      aside {
        position:relative; display:flex; justify-content:center; align-items:center;
        flex-wrap:wrap; gap:4px 14px; padding:4px 42px; text-align:center;
        background:var(--paper); color:var(--ink); border-bottom:1px solid var(--line);
      }
      button, a {
        display:inline-flex; justify-content:center; align-items:center; min-height:34px;
        color:inherit; cursor:pointer; font:inherit; font-weight:650; text-decoration:none;
      }
      button {
        position:absolute; right:5px; top:4px; width:34px; padding:0; border:0;
        background:transparent; font-size:20px; border-radius:6px;
      }
      button:hover { background:#638e8826 }
      a:hover { text-decoration:underline }
      :focus-visible { outline:2px solid currentColor; outline-offset:1px }
      @media(max-width:920px) {
        aside { font-size:13px; gap:8px }
        span { display:none }
      }
      @media(max-width:350px) { aside { padding-left:8px } }
    </style>
    <aside aria-label="PrivOS">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">
        <path d="M12 3 20 6.5v5.7c0 4-3.1 7.1-8 9-4.9-1.9-8-5-8-9V6.5L12 3Z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
      <strong>Meet PrivOS</strong>
      <span></span>
      <a target="_blank" rel="noopener noreferrer">Explore PrivOS ↗</a>
      <button type="button" aria-label="Dismiss PrivOS announcement">×</button>
    </aside>`;

  root.querySelector("span").textContent = script?.dataset.description || description ||
    "Bring your everyday tools together in one private browser desktop.";
  const url = new URL("https://privos.netlify.app/app/");
  url.searchParams.set("utm_source", project);
  url.searchParams.set("utm_medium", "banner");
  url.searchParams.set("utm_campaign", "privos-launch");
  root.querySelector("a").href = url.href;
  root.querySelector("button").onclick = () => {
    host.remove();
    try { localStorage.setItem(key, "1"); } catch {}
  };
  container.prepend(host);
}

if (document.body) promote();
else document.addEventListener("DOMContentLoaded", () => promote(), { once:true });
