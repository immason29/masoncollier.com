(() => {
  "use strict";
  const doc = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let vw = innerWidth, vh = innerHeight;

  /* ---------- intro: lift the curtain once fonts are in ---------- */
  const ready = () => requestAnimationFrame(() => document.body.classList.add("is-ready"));
  const seen = (() => { try { const v = sessionStorage.getItem("mc:seen"); sessionStorage.setItem("mc:seen", "1"); return v; } catch { return null; } })();
  if (reduce || seen || !document.querySelector(".intro")) { doc.classList.add("no-intro"); ready(); }
  else Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1400))])
    .then(() => setTimeout(ready, 650));

  /* ---------- split headings into masked words ---------- */
  document.querySelectorAll(".split").forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.append(s); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    walk(el);
  });

  /* ---------- statement: words light up with scroll ---------- */
  const st = document.querySelector(".sw-target");
  let words = [];
  if (st) {
    const label = st.textContent.replace(/\s+/g, " ").trim();
    const walk = (node, italic) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const s = document.createElement("span"); s.className = "sw" + (italic ? " it" : ""); s.textContent = part;
            s.setAttribute("aria-hidden", "true"); words.push(s); frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n, italic || n.tagName === "EM");
      });
    };
    walk(st, false);
    const sr = document.createElement("span"); sr.className = "sr"; sr.textContent = label; st.prepend(sr);
  }

  /* ---------- reveal on enter ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll("[data-reveal],[data-mask],.split").forEach(el => io.observe(el));

  /* ---------- videos: load + play only while on screen ---------- */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
      if (!reduce) v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: "200px 0px" });
  document.querySelectorAll("video[data-src]").forEach(v => vio.observe(v));

  /* ---------- hero field: a dot grid that bends around the pointer ---------- */
  const cv = document.getElementById("field");
  const hero = document.querySelector(".hero");
  let heroOn = true;
  if (cv) {
    const ctx = cv.getContext("2d");
    let W, H, dpr, pts = [], gap;
    const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = W < 700 ? 24 : 30; pts = [];
      for (let y = gap / 2; y < H + gap; y += gap) for (let x = gap / 2; x < W + gap; x += gap) pts.push({ x, y });
    };
    build();
    addEventListener("resize", build);
    hero.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { ptr.tx = -9999; ptr.ty = -9999; });
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; }).observe(hero);
    let t0 = performance.now();
    const R = 170;
    const draw = now => {
      requestAnimationFrame(draw);
      if (!heroOn) return;
      const t = (now - t0) / 1000;
      if (ptr.tx < -1000) { ptr.x = -9999; ptr.y = -9999; } else {
        if (ptr.x < -1000) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
        ptr.x += (ptr.tx - ptr.x) * .12; ptr.y += (ptr.ty - ptr.y) * .12;
      }
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        // slow travelling wave so the field breathes even when nobody touches it
        const wave = reduce ? 0 : Math.sin(p.x * .006 + t * .9) * Math.cos(p.y * .008 - t * .6);
        let x = p.x, y = p.y + wave * 4;
        const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy);
        let a = .17 + (wave + 1) * .07, s = 1.1, hot = 0;
        if (d < R) {
          const f = 1 - d / R, k = f * f * 26;
          x += (dx / (d || 1)) * k; y += (dy / (d || 1)) * k;
          a += f * .75; s += f * 1.8; hot = f;
        }
        ctx.fillStyle = hot > .05 ? `rgba(212,255,63,${a})` : `rgba(237,233,225,${a})`;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
    };
    if (reduce) { heroOn = true; draw(performance.now()); heroOn = false; } else requestAnimationFrame(draw);
  }

  /* ---------- scroll engine ---------- */
  const cards = [...document.querySelectorAll(".card")];
  const wash = document.querySelector(".wash");
  const hz = document.querySelector(".hz"), track = document.querySelector(".hz__track");
  const row = document.querySelector(".marquee__row");
  const footWord = document.querySelector(".foot__word");
  let hzMax = 0, lastY = scrollY, vel = 0, mx = 0, rowW = 0, tint = "";

  if (row) { row.innerHTML += row.innerHTML; }
  const layout = () => {
    vw = innerWidth; vh = innerHeight;
    if (hz && track) {
      if (vw > 900) { hzMax = Math.max(0, track.scrollWidth - vw); hz.style.height = (vh + hzMax) + "px"; }
      else { hzMax = 0; hz.style.height = ""; track.style.transform = ""; }
    }
    if (row) rowW = row.scrollWidth / 2;
  };
  layout();
  addEventListener("resize", layout);
  addEventListener("load", layout);

  const pmedia = [...document.querySelectorAll("[data-pmedia]")];
  const setTint = rgb => { if (rgb !== tint && wash) { tint = rgb; wash.style.setProperty("--tint", rgb); doc.style.setProperty("--tint", rgb); } };
  if (doc.dataset.tint) setTint(doc.dataset.tint);

  const frame = () => {
    const y = scrollY;
    vel = vel * .85 + (y - lastY) * .15; lastY = y;

    // hero drift
    if (hero) doc.style.setProperty("--hp", clamp(y / (vh * .9), 0, 1).toFixed(4));

    // statement word light
    if (words.length) {
      const r = st.getBoundingClientRect();
      const p = clamp((vh * .82 - r.top) / (r.height + vh * .25), 0, 1);
      const n = Math.round(p * words.length);
      for (let i = 0; i < words.length; i++) words[i].classList.toggle("on", reduce || i < n);
    }

    // stacked cards: each card sinks back as the next slides over it
    let active = null;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i], r = c.getBoundingClientRect();
      const next = cards[i + 1];
      let p = 0;
      if (next && vw > 900) {
        const nr = next.getBoundingClientRect();
        p = clamp(1 - (nr.top - r.top) / r.height, 0, 1);
      }
      if (!reduce) {
        c.style.transform = p ? `scale(${1 - p * .07}) translateY(${-p * 14}px)` : "";
        c.style.setProperty("--shade", (p * .55).toFixed(3));
      }
      const media = c.querySelector(".card__media");
      if (media) media.style.setProperty("--mp", clamp((vh - r.top) / vh, 0, 1).toFixed(3));
      if (r.top < vh * .55 && r.bottom > vh * .3) active = c;
    }
    const work = document.getElementById("work");
    if (work && cards.length) {
      const wr = work.getBoundingClientRect();
      if (active && wr.top < vh * .5 && wr.bottom > vh * .5) setTint(active.dataset.tint);
      else setTint(doc.dataset.tint || "212,255,63");
    }

    // case-study media: gentle zoom-out as it scrolls in
    for (const m of pmedia) {
      const r = m.getBoundingClientRect();
      m.style.setProperty("--mp", clamp((vh - r.top) / (vh + r.height * .3), 0, 1).toFixed(3));
    }

    // horizontal track
    if (hz && hzMax) {
      const r = hz.getBoundingClientRect();
      const p = clamp(-r.top / (hz.offsetHeight - vh), 0, 1);
      track.style.transform = `translate3d(${-p * hzMax}px,0,0)`;
    }

    // marquee speeds up and skews with scroll velocity
    if (row && !reduce) {
      mx -= 0.6 + Math.abs(vel) * .35;
      if (mx < -rowW) mx += rowW;
      row.style.transform = `translate3d(${mx}px,0,0) skewX(${clamp(-vel * .25, -12, 12)}deg)`;
    }

    // footer name fills in as you reach the end
    if (footWord) {
      const r = footWord.getBoundingClientRect();
      footWord.style.setProperty("--fx", (clamp((vh - r.top - 40) / (r.height + 40), 0, 1) * 100).toFixed(1) + "%");
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* ---------- mobile menu ---------- */
  const mbtn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (mbtn && menu) {
    const set = open => {
      mbtn.setAttribute("aria-expanded", open); menu.hidden = false;
      requestAnimationFrame(() => doc.classList.toggle("menu-open", open));
      document.body.classList.toggle("menu-lock", open);
      if (!open) setTimeout(() => { if (!doc.classList.contains("menu-open")) menu.hidden = true; }, 700);
      else menu.querySelector("a").focus({ preventScroll: true });
    };
    mbtn.addEventListener("click", () => set(mbtn.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && doc.classList.contains("menu-open")) { set(false); mbtn.focus(); } });
  }

  /* ---------- work list: image follows the pointer ---------- */
  const peek = document.querySelector(".peek");
  if (peek && fine) {
    const img = peek.querySelector("img");
    let px = 0, py = 0, qx = 0, qy = 0;
    addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; }, { passive: true });
    const pl = () => { qx += (px - qx) * .14; qy += (py - qy) * .14; peek.style.left = qx + "px"; peek.style.top = qy + "px"; requestAnimationFrame(pl); };
    pl();
    document.querySelectorAll("[data-peek]").forEach(a => {
      a.addEventListener("pointerenter", () => { img.src = a.dataset.peek; peek.classList.add("on"); });
      a.addEventListener("pointerleave", () => peek.classList.remove("on"));
    });
  }

  /* ---------- timeline fills as you read ---------- */
  const tl = document.querySelector(".tl");
  if (tl) {
    tl.querySelectorAll("li").forEach(li => io.observe(li));
    const tick = () => {
      const r = tl.getBoundingClientRect();
      tl.style.setProperty("--tp", clamp((innerHeight * .75 - r.top) / r.height, 0, 1).toFixed(3));
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ---------- anchor links: smooth, offset-free ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href").slice(1);
    const t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#" + id);
  }));

  /* ---------- cursor + magnetic buttons ---------- */
  if (fine && !reduce) {
    doc.classList.add("has-cursor");
    const dot = document.querySelector(".cursor"), ring = document.querySelector(".cursor__ring");
    let cx = vw / 2, cy = vh / 2, rx = cx, ry = cy;
    addEventListener("pointermove", e => { cx = e.clientX; cy = e.clientY; }, { passive: true });
    const loop = () => {
      rx += (cx - rx) * .16; ry += (cy - ry) * .16;
      dot.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("[data-cursor]").forEach(el => {
      el.addEventListener("pointerenter", () => { ring.textContent = el.dataset.cursor; ring.classList.add("on"); dot.classList.add("hide"); });
      el.addEventListener("pointerleave", () => { ring.classList.remove("on"); dot.classList.remove("hide"); });
    });
    document.querySelectorAll("[data-magnet],.pill,.copy").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(() => el.style.transition = "", 600); });
    });
  }

  /* ---------- copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
    catch { b.textContent = "Press Ctrl+C"; }
    setTimeout(() => b.textContent = "Copy", 1800);
  }));

})();
