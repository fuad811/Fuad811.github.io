/*
 * layout.js
 * Builds the navbar and footer once, so every page shares the same markup.
 * Each page only needs:  <header id="site-header"></header>  and  <footer id="site-footer"></footer>
 */
(function () {
  const REPO_URL = "https://github.com/Fuad811/Fuad811.github.io";

  const pages = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "projects.html", label: "Projects" },
  ];

  const githubIcon =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  // Which page are we on? ("" means the site root, i.e. index.html)
  const current = location.pathname.split("/").pop() || "index.html";

  const links = pages
    .map((p) => {
      const active = p.href === current || (current === "game.html" && p.href === "about.html");
      return `<li><a href="${p.href}"${active ? ' class="active" aria-current="page"' : ""}>${p.label}</a></li>`;
    })
    .join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <nav class="container nav" aria-label="Main">
        <a class="brand" href="index.html">Fuad Karimli<span>.</span></a>
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">&#9776;</button>
        <ul class="nav-links">${links}</ul>
      </nav>`;

    const toggle = header.querySelector(".nav-toggle");
    const list = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const open = list.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-inner">
        <p>&copy; ${new Date().getFullYear()} Fuad Karimli &middot; SITE 1101 Project 4</p>
        <a class="icon-link" href="${REPO_URL}" target="_blank" rel="noopener" aria-label="GitHub repository of this website">
          ${githubIcon}<span>Source on GitHub</span>
        </a>
      </div>`;
  }
})();
