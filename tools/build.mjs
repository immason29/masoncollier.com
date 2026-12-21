// Generates every page except the hand-built home page, and stamps the shared
// nav/menu/footer into the home page between <!--nav--> and <!--/nav--> markers.
// Run: node tools/build.mjs
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, EMAIL, UPDATED, PLACES, PROJECTS, TIMELINE, NOW, USES } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const V = readFileSync(join(ROOT, "index.html"), "utf8").match(/site\.css\?v=(\d+)/)[1];
const JV = readFileSync(join(ROOT, "index.html"), "utf8").match(/main\.js\?v=(\d+)/)[1];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => s.replace(/<[^>]+>/g, "");
const arrow = `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const ME = { "@id": SITE + "/#mason" };

const NAV = [["/work/", "Work"], ["/about/", "About"], ["/now/", "Now"], ["/uses/", "Uses"], ["/#contact", "Contact"]];

export function nav(current) {
  const links = NAV.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ""}${t === "Contact" ? ' class="nav__cta"' : ""}><span data-t="${t}">${t}</span></a>`).join("\n    ");
  const mlinks = NAV.map(([h, t], i) => `<li><a href="${h}" style="--i:${i}">${t}<small>0${i + 1}</small></a></li>`).join("");
  return `<!--nav-->
<header class="nav">
  <a class="nav__mark" href="/" aria-label="Mason Collier, home">
    <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#fff"/><path d="M8.5 23V9.5l7.5 8.5 7.5-8.5V23" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>
    <span>Mason Collier</span>
  </a>
  <div class="nav__status mono"><i class="dot"></i><span>Building Gridhouse</span></div>
  <nav class="nav__links" aria-label="Main">
    ${links}
  </nav>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span>Menu</span><i aria-hidden="true"></i></button>
</header>
<div class="menu" id="menu" hidden>
  <ul>${mlinks}</ul>
  <div class="menu__foot mono"><a href="mailto:${EMAIL}">${EMAIL}</a></div>
</div>
<!--/nav-->`;
}

export function footer() {
  return `<!--foot-->
<footer class="foot">
  <div class="foot__word" aria-hidden="true">Mason Collier<span>Mason Collier</span></div>
  <div class="foot__bar mono">
    <span>&copy; 2026 Mason Collier</span>
    <a href="/work/">Work</a>
    <a href="/about/">About</a>
    <a href="mailto:${EMAIL}">${EMAIL}</a>
    <a href="https://gridhousellc.com/" target="_blank" rel="noopener">Gridhouse LLC</a>
    <span>No trackers</span>
  </div>
</footer>
<!--/foot-->`;
}

function page({ path, title, desc, body, ld = [], tint, image = "/og.jpg", type = "WebPage", crumbs = [] }) {
  const url = SITE + path;
  const bc = crumbs.length ? [{
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...crumbs].map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + p })),
  }] : [];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": type, "@id": url + "#page", url, name: title, description: desc, isPartOf: { "@id": SITE + "/#site" }, about: ME, author: ME, inLanguage: "en-US", dateModified: UPDATED, primaryImageOfPage: { "@type": "ImageObject", url: SITE + image } },
      ...bc, ...ld,
    ],
  };
  return `<!doctype html>
<html lang="en"${tint ? ` data-tint="${tint}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Mason Collier">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#09090A">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="${type === "ProfilePage" ? "profile" : "article"}">
<meta property="og:site_name" content="Mason Collier">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}${image}">
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${V}">
<script type="application/ld+json">
${JSON.stringify(graph)}
</script>
</head>
<body class="is-ready">
<a class="skip" href="#main">Skip to content</a>
<div class="wash" aria-hidden="true"></div>
<div class="grain" aria-hidden="true"></div>
${nav(crumbs[0]?.[1] || path)}
<main id="main">
${body}
</main>
${footer()}
<div class="cursor" aria-hidden="true"><div class="cursor__dot"></div></div>
<div class="cursor__ring" aria-hidden="true"></div>
<script src="/js/main.js?v=${JV}" defer></script>
</body>
</html>
`;
}

const h1 = ([a, b]) => `${esc(a)}<em>${esc(b)}</em>`;

function media(m, big = true) {
  const chrome = `<div class="chrome"><i></i><i></i><i></i><span>${esc(m.chrome)}</span></div>`;
  const main = m.video
    ? `<video muted loop playsinline preload="none" poster="${m.poster}" data-src="${m.video}"></video>`
    : `<img src="${m.img}" alt="" width="1440" height="900" decoding="async">`;
  const phone = m.phone ? `<div class="phone"><video muted loop playsinline preload="none" poster="${m.phonePoster}" data-src="${m.phone}"></video></div>` : "";
  return `<div class="bigmedia" data-pmedia aria-hidden="true">${chrome}${main}${phone}</div>`;
}

function workLd(p) {
  const w = { "@type": p.kind, "@id": SITE + `/work/${p.slug}/#work`, name: p.title, url: p.url, description: p.lede, image: SITE + (p.media.poster || p.media.img) };
  if (p.kind === "Service") { w.provider = { "@id": "https://gridhousellc.com/#org" }; w.serviceType = "Managed IT services"; w.areaServed = PLACES.map(([n]) => ({ "@type": "Place", name: n })); }
  else { w.creator = ME; }
  if (p.category) { w.applicationCategory = p.category; w.operatingSystem = "Web"; }
  if (p.kind === "VideoGame") { w.gamePlatform = "Roblox"; w.genre = "Simulation"; w.playMode = "CoOp"; }
  return w;
}

function caseStudy(p, i) {
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const feats = p.feats.map(([l, t, d]) => `<div class="feat" data-reveal><span class="mono">${esc(l)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join("\n        ");
  const gal = p.gallery.length > 1 ? `
  <section class="gallery" aria-label="Screens">
    ${p.gallery.map(([src, cap], k) => `<figure data-mask style="--d:${k * .1}s"><img src="${src}" alt="${esc(p.title)}: ${esc(cap)}" loading="lazy" decoding="async" width="1440" height="900"><figcaption>${esc(cap)}</figcaption></figure>`).join("\n    ")}
  </section>` : "";
  const body = `
<section class="phero" style="--c:${p.c}">
  <div class="crumbs mono"><a href="/work/">Work</a><span>/</span><span>0${i + 1}</span></div>
  <h1 class="split">${h1(p.name)}</h1>
  <p class="phero__lede" data-reveal>${esc(p.lede)}</p>
  <div class="metabar" data-reveal style="--d:.1s">
    <div><span class="mono">Role</span><b>${esc(p.role)}</b></div>
    <div><span class="mono">Built with</span><b>${esc(p.stack)}</b></div>
    <div><span class="mono">Status</span><b>${esc(p.status)}, ${p.year}</b></div>
    <div><span class="mono">See it</span><b><a href="${p.url}" target="_blank" rel="noopener">${esc(p.host)}</a></b></div>
  </div>
</section>
${media(p.media)}
<div style="--c:${p.c}">
  <section class="cs">
    <h2 class="split"><span class="mono">01 / Why</span>The problem</h2>
    <div class="prose">${p.why.map(t => `<p data-reveal>${t}</p>`).join("\n      ")}</div>
  </section>
  <section class="cs">
    <h2 class="split"><span class="mono">02 / What</span>What it does</h2>
    <div class="feats">
        ${feats}
    </div>
  </section>
  <section class="cs">
    <h2 class="split"><span class="mono">03 / How</span>How it's built</h2>
    <div class="prose">${p.how.map(t => `<p data-reveal>${t}</p>`).join("\n      ")}
      <p data-reveal><a href="${p.url}" target="_blank" rel="noopener">${esc(p.cta || "Visit " + p.host)}</a></p></div>
  </section>${gal}
  <a class="next" href="/work/${next.slug}/" style="--nc:${next.c}"><span class="mono">Next project</span><b>${h1(next.name)}</b></a>
</div>`;
  return page({
    path: `/work/${p.slug}/`, tint: p.tint, image: p.media.poster || p.media.img,
    title: `${p.title} | Mason Collier`,
    desc: `${p.lede} ${p.role.split(",")[0]} by Mason Collier.`,
    crumbs: [["Work", "/work/"], [p.title, `/work/${p.slug}/`]],
    ld: [workLd(p)], body,
  });
}

function workIndex() {
  const rows = PROJECTS.map((p, i) => `<li><a href="/work/${p.slug}/" style="--c:${p.c}" data-peek="${p.media.poster || p.media.img}"><span class="mono">0${i + 1}</span><b>${h1(p.name)}</b><p>${esc(p.short)}</p><span class="mono yr">${esc(p.status)}</span></a></li>`).join("\n  ");
  const body = `
<section class="phero">
  <div class="crumbs mono"><a href="/">Home</a><span>/</span><span>Work</span></div>
  <h1 class="split">Every<em>thing</em> I've shipped.</h1>
  <p class="phero__lede" data-reveal>Seven projects, all live, all built and run by me under Gridhouse LLC.</p>
</section>
<ul class="wlist">
  ${rows}
</ul>
<div class="peek" aria-hidden="true"><img alt=""></div>
<div style="height:clamp(80px,10vw,160px)"></div>`;
  return page({
    path: "/work/", type: "CollectionPage",
    title: "Work | Mason Collier",
    desc: "Everything Mason Collier has built and shipped: AutoDX, Rally, SentinelGrid, Hoalo, VerifyBlox, Wrench Crew and Gridhouse LLC.",
    crumbs: [["Work", "/work/"]],
    ld: [{ "@type": "ItemList", itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + `/work/${p.slug}/`, name: p.title })) }],
    body,
  });
}

function about() {
  const places = PLACES.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("");
  const tl = TIMELINE.map(([d, t, x]) => `<li><span class="mono">${esc(d)}</span><b>${esc(t)}</b><p>${esc(x)}</p></li>`).join("\n      ");
  const body = `
<section class="phero">
  <div class="crumbs mono"><a href="/">Home</a><span>/</span><span>About</span></div>
  <h1 class="split">About <em>me.</em></h1>
  <p class="phero__lede" data-reveal>I'm Mason Collier, founder of Gridhouse LLC. I build products end to end and keep them running.</p>
</section>
<section class="cs">
  <h2 class="split"><span class="mono">01 / Story</span>The short version</h2>
  <div class="prose">
    <p data-reveal>I started building because I wanted things that did not exist yet: software that a repair shop would actually enjoy, a classroom game that did not need student accounts, an HOA portal a volunteer could take over in an afternoon.</p>
    <p data-reveal>Building them was only half the job. Somebody has to host them, answer the email, pick up the phone and fix the server at 2am. <strong>I like that half too.</strong> So I built the help desk, the mail pipeline, the phone line, the sign-in system and the device agents myself.</p>
    <p data-reveal>All of it lives under <strong>Gridhouse LLC</strong>, a Wyoming company based in Sheridan. I work with a small team across Florida and North Carolina.</p>
  </div>
</section>
<section class="cs">
  <h2 class="split"><span class="mono">02 / Where</span>Where I work</h2>
  <div><div class="places" style="margin-top:0"><ul>${places}</ul></div></div>
</section>
<section class="cs">
  <h2 class="split"><span class="mono">03 / 2026</span>This year</h2>
  <ol class="tl">
      ${tl}
  </ol>
</section>
<section class="cs">
  <h2 class="split"><span class="mono">04 / Reach me</span>Say hi</h2>
  <div class="prose"><p data-reveal>Email is the best way: <a href="mailto:${EMAIL}">${EMAIL}</a>. For anything about a Gridhouse product, the company line is (307) 463-8660.</p></div>
</section>
<div style="height:clamp(80px,10vw,160px)"></div>`;
  return page({
    path: "/about/", type: "AboutPage",
    title: "About Mason Collier | Founder of Gridhouse LLC",
    desc: "About Mason Collier, founder of Gridhouse LLC in Sheridan, Wyoming, working across Seminole, Orange and Palm Beach counties in Florida and Hendersonville and western North Carolina.",
    crumbs: [["About", "/about/"]], body,
  });
}

function now() {
  const items = NOW.map(([a, b]) => `<div class="row" data-reveal><span class="mono">Now</span><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("\n    ");
  const body = `
<section class="phero">
  <div class="crumbs mono"><a href="/">Home</a><span>/</span><span>Now</span></div>
  <h1 class="split">Right <em>now.</em></h1>
  <p class="phero__lede" data-reveal>What I'm focused on this month. Updated ${new Date(UPDATED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.</p>
</section>
<section class="sec" style="padding-top:0">
  <div class="rows" style="margin-top:0">
    ${items}
  </div>
</section>`;
  return page({ path: "/now/", title: "Now | Mason Collier", desc: "What Mason Collier is working on right now across AutoDX, Rally, Gridhouse and SentinelGrid.", crumbs: [["Now", "/now/"]], body });
}

function uses() {
  const groups = USES.map(([g, list]) => `<div data-reveal><h3>${esc(g)}</h3><dl>${list.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>`).join("\n  ");
  const body = `
<section class="phero">
  <div class="crumbs mono"><a href="/">Home</a><span>/</span><span>Uses</span></div>
  <h1 class="split">What I <em>use.</em></h1>
  <p class="phero__lede" data-reveal>The tools behind everything on this site.</p>
</section>
<section class="sec uses" style="padding-top:0">
  ${groups}
</section>`;
  return page({ path: "/uses/", title: "Uses | Mason Collier", desc: "The tools, platforms and hardware Mason Collier uses to build and run software: Cloudflare Workers, TypeScript, Raspberry Pi, Stripe and more.", crumbs: [["Uses", "/uses/"]], body });
}

function out(path, html) {
  const f = join(ROOT, path, "index.html");
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
  if (/—/.test(html)) throw new Error("em dash in " + path);
}

out("work", workIndex());
PROJECTS.forEach((p, i) => out(`work/${p.slug}`, caseStudy(p, i)));
out("about", about());
out("now", now());
out("uses", uses());

// home: stamp shared nav + footer
const homeF = join(ROOT, "index.html");
let home = readFileSync(homeF, "utf8");
home = home.replace(/<!--nav-->[\s\S]*?<!--\/nav-->/, nav("/")).replace(/<!--foot-->[\s\S]*?<!--\/foot-->/, footer());
writeFileSync(homeF, home);

// sitemap
const urls = ["/", "/work/", ...PROJECTS.map(p => `/work/${p.slug}/`), "/about/", "/now/", "/uses/"];
const img = p => { const x = PROJECTS.find(q => p === `/work/${q.slug}/`); return x ? `<image:image><image:loc>${SITE}${x.media.poster || x.media.img}</image:loc></image:image>` : (p === "/" ? `<image:image><image:loc>${SITE}/og.jpg</image:loc></image:image>` : ""); };
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${UPDATED}</lastmod>${img(u)}</url>`).join("\n")}
</urlset>
`);
console.log("built", urls.length, "urls");
