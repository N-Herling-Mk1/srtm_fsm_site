/* Shared site nav: one source for every page.
   Include as the FIRST element inside <body>:  <script src="assets/site-nav.js"></script>
   It runs synchronously, so the bar is in place before the rest of the page paints. */
(function () {
  const REPO = "https://github.com/N-Herling-Mk1/srtm_fsm_site";
  const GH_MARK = "assets/github-mark.svg";  // official mark, vendored from simple-icons (CC0)
  const PAGES = [
    ["index.html",             "Project"],
    ["design.html",            "Panel design"],
    ["fsm_docs_launcher.html", "FSM docs"],
    ["timeline.html",          "Timeline"],
    ["images.html",            "Images"],
  ];

  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const css = `
  .sitenav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.94);
    backdrop-filter:saturate(1.4) blur(6px);-webkit-backdrop-filter:saturate(1.4) blur(6px);
    border-bottom:3px solid #000}
  .sitenav .in{max-width:84rem;margin:0 auto;padding:.6rem 1.25rem;display:flex;align-items:center;gap:1.25rem}
  .sitenav .brand{display:flex;align-items:center;gap:.55rem;text-decoration:none;color:#000;
    font:900 .95rem/1 "Orbitron","Eurostile","Arial Black",sans-serif;letter-spacing:.06em;white-space:nowrap}
  .sitenav .brand img{width:1.6rem;height:1.6rem}
  .sitenav ul{list-style:none;display:flex;flex-wrap:wrap;gap:.25rem;margin:0;padding:0}
  .sitenav ul a{display:block;padding:.55rem .8rem;text-decoration:none;color:#000;
    font:700 .78rem/1 "Orbitron","Eurostile","Arial Black",sans-serif;letter-spacing:.07em;text-transform:uppercase;
    border:2px solid transparent;transition:border-color .15s,color .15s}
  .sitenav ul a:hover{border-color:#000}
  .sitenav ul a[aria-current="page"]{border-color:#e8230a;color:#e8230a}
  .sitenav .gh{margin-left:auto;display:flex;align-items:center;gap:.65rem;text-decoration:none;color:#000;
    background:#fff;border:2px solid #000;border-radius:14px;padding:.5rem 1.1rem .5rem .6rem;
    font:700 .9rem/1 "Orbitron","Eurostile","Arial Black",sans-serif;letter-spacing:.06em;
    box-shadow:0 3px 0 #000;transition:transform .12s,box-shadow .12s,border-color .15s}
  .sitenav .gh img{width:2.6rem;height:2.6rem;display:block}
  .sitenav .gh:hover{transform:translateY(-2px);box-shadow:0 5px 0 #e8230a;border-color:#e8230a}
  .sitenav .gh:active{transform:translateY(2px);box-shadow:0 1px 0 #000}
  .sitenav .gh small{display:block;font:400 .72rem/1.2 "Share Tech Mono",monospace;letter-spacing:0;color:#59616b;margin-top:.2rem}
  @media (max-width:760px){
    .sitenav .in{gap:.5rem;padding:.5rem .75rem}
    .sitenav .brand{display:none}
    .sitenav ul{flex-wrap:nowrap;gap:0;min-width:0;overflow-x:auto;scrollbar-width:none}
    .sitenav ul a{padding:.5rem .45rem;font-size:.66rem;letter-spacing:.03em;white-space:nowrap}
    .sitenav .gh{padding:.35rem;border-radius:12px}
    .sitenav .gh img{width:2.3rem;height:2.3rem}
    .sitenav .gh .t{display:none}
  }
  @media (prefers-reduced-motion:reduce){.sitenav *{transition:none!important}}`;

  const links = PAGES.map(([href, label]) =>
    `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");

  const html = `
  <style>${css}</style>
  <nav class="sitenav" aria-label="Site">
    <div class="in">
      <a class="brand" href="index.html"><img src="favicon.svg" alt="">SRTM FSM</a>
      <ul>${links}</ul>
      <a class="gh" href="${REPO}" target="_blank" rel="noopener" aria-label="Source repository on GitHub (opens in a new tab)">
        <img src="${GH_MARK}" alt="">
        <span class="t">GitHub<small>srtm_fsm_site</small></span>
      </a>
    </div>
  </nav>`;

  document.currentScript.insertAdjacentHTML("afterend", html);
})();
