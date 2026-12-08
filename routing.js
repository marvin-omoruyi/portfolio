const routes = {
  "/": "/views/home.html",
  "/about": "/views/about.html",
  "/projects": "/views/projects.html",
  "/experience": "/views/experience.html",
  "/contact": "/views/contact.html",
};

const app = document.getElementById("app");

// loads the right view for the current URL and show it
async function render() {
  const path = window.location.pathname;
  const file = routes[path] || "/views/404.html";

  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error("View not found");
    app.innerHTML = await response.text();
  } catch (error) {
    app.innerHTML = "<h1>Page not found</h1>";
  }
}

// changes the URL without reloading the page then shows the new view
function navigate(url) {
  history.pushState({}, "", url);
  render();
}

// intercept clicks on links that have the data-link attribute
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;
  event.preventDefault();
  navigate(link.getAttribute("href"));
});

// make the browser's back/forward buttons work
window.addEventListener("popstate", render);

// show the correct view when the site first loadz
render();
