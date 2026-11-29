const routes = [
  { path: /^\/$/, file: "views/about.html"  },
  { path: /^\/about$/, file: "views/about.html" },
  { path: /^\/projects$/, file: "views/projects.html" },
  { path: /^\/experience$/, file: "views/experience.html" },
  { path: /^\/contact$/, file: "views/contact.html" },
];

const app = document.getElementById("app")
const cache = {};

async function loadView(file) {
  if (cache[file]) return cache[file];
  const res = await fetch(file);
  if (!res.ok) throw new Error(`Failed to load ${file}`);
  return (cache[file] = await res.text());
}

async function render() {
  const path = location.hash.slice(1) || "/";   // hash routing
  let file = "views/404.html";
  let params = {};

  for (const route of routes) {
    const match = path.match(route.path);
    if (match) {
      file = route.file;
      params = match.groups || {};
      break;
    }
  }

  try {
    let html = await loadView(file);
    // optional: simple {{placeholder}} templating
    html = html.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] ?? "");
    app.innerHTML = html;
  } catch (err) {
    app.textContent = "Something went wrong loading this page.......";
    console.error(err);
  }
}

window.addEventListener("hashchange", render);
render();
