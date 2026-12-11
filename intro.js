/* BAYAH opening: the logo is traced in light, fills, the dots land, it bursts, then flies into the app.
   Runs once per launch while the app loads underneath. Tap to skip. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const source = document.querySelector("#logo path");
  if (!source || !document.body.animate) return;

  const css = document.createElement("style");
  css.textContent = `
  #intro{position:fixed;inset:0;z-index:999;overflow:hidden;display:grid;place-items:center;background:#052a2b;color:#efe7dd;touch-action:none}
  #intro .aura{position:absolute;width:140vmax;height:140vmax;left:50%;top:50%;margin:-70vmax 0 0 -70vmax;opacity:0;
    background:radial-gradient(closest-side,rgba(74,168,166,.55),rgba(30,104,108,.22) 45%,transparent 72%)}
  #intro .stage{position:relative;perspective:900px;display:flex;flex-direction:column;align-items:center;gap:30px}
  #intro .logo{position:relative;height:min(40vh,320px);aspect-ratio:1162/2544;transform-style:preserve-3d;will-change:transform,opacity}
  #intro svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  #intro .shine{position:absolute;inset:0;overflow:hidden;pointer-events:none}
  #intro .name{display:flex;direction:ltr;gap:.5em;font:700 1.15rem 'Syncopate',sans-serif}
  #intro .name span{opacity:0;display:inline-block}
  #intro .ring{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px 0 0 -100px;border-radius:50%;border:2px solid rgba(239,231,221,.75);opacity:0}
  #intro .spark{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#efe7dd;opacity:0}`;
  document.head.append(css);

  const el = (tag, cls, parent) => { const n = document.createElement(tag); if (cls) n.className = cls; if (parent) parent.append(n); return n; };
  const sv = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.append(n); return n; };

  const root = el("div", "", document.body);
  root.id = "intro";
  root.setAttribute("aria-hidden", "true");
  const aura = el("div", "aura", root);
  const stage = el("div", "stage", root);
  const logo = el("div", "logo", stage);
  const svg = sv("svg", { viewBox: "0 0 1162 2544" }, logo);

  /* split the logo into the lettering and its five dots */
  const parts = source.getAttribute("d").split(/(?=M)/).filter(s => s.trim());
  const probe = sv("path", {}, svg);
  const boxes = parts.map(d => { probe.setAttribute("d", d); return { d, b: probe.getBBox() }; });
  probe.remove();
  const isDot = p => p.b.width < 220 && p.b.height < 220;
  const body = boxes.filter(p => !isDot(p)).map(p => p.d).join(" ");
  const dots = boxes.filter(isDot).sort((a, b) => a.b.y - b.b.y || a.b.x - b.b.x);

  const defs = sv("defs", {}, svg);
  const clip = sv("clipPath", { id: "introBody" }, defs);
  sv("path", { d: body, "clip-rule": "evenodd" }, clip);
  const grad = sv("linearGradient", { id: "introShine", x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
  [[0, 0], [.5, .95], [1, 0]].forEach(([o, a]) => sv("stop", { offset: o, "stop-color": "#fff", "stop-opacity": a }, grad));

  const line = (w, color, opacity) => sv("path", { d: body, fill: "none", stroke: color, "stroke-width": w, "stroke-opacity": opacity,
    "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 }, svg);
  const glows = [line(64, "#6fd6cf", .16), line(30, "#8fe3dc", .3), line(10, "#fffaf2", 1)];

  const fillClip = sv("clipPath", { id: "introPour" }, defs);
  const pour = sv("rect", { x: -40, y: -40, width: 1242, height: 2640 }, fillClip);
  pour.style.transform = "translateY(2640px)";
  const fillGroup = sv("g", { "clip-path": "url(#introPour)" }, svg);
  sv("path", { d: body, fill: "currentColor", "fill-rule": "evenodd" }, fillGroup);

  const shineGroup = sv("g", { "clip-path": "url(#introBody)" }, svg);
  const shine = sv("rect", { x: -700, y: -300, width: 520, height: 3200, fill: "url(#introShine)" }, shineGroup);
  shine.style.transform = "translateX(0) skewX(-16deg)";

  const dotEls = dots.map(p => {
    const n = sv("path", { d: p.d, fill: "currentColor" }, svg);
    n.style.transformBox = "fill-box"; n.style.transformOrigin = "center"; n.style.opacity = 0;
    return { n, top: p.b.y < 1272 };
  });

  const name = el("div", "name", stage);
  const letters = [..."BAYAH"].map(c => { const s = el("span", "", name); s.textContent = c; return s; });

  const rings = [0, 1, 2].map(() => el("div", "ring", root));
  const sparks = Array.from({ length: 26 }, () => el("div", "spark", root));

  let done = false;
  const finish = () => {
    if (done) return; done = true;
    root.style.pointerEvents = "none";
    logo.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(7)", opacity: 0 }], { duration: 620, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" });
    name.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(40px)" }], { duration: 300, fill: "forwards" });
    root.animate([{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0 }], { duration: 700, easing: "ease-in", fill: "forwards" });
    const app = document.querySelector("#app.on") || document.querySelector("#auth:not(.gone)");
    app?.animate([{ scale: ".9" }, { scale: "1" }], { duration: 900, delay: 150, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" });
    setTimeout(() => { root.remove(); css.remove(); }, 720);
  };
  root.addEventListener("click", finish);

  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    pour.style.transform = "none";
    dotEls.forEach(d => d.n.style.opacity = 1);
    letters.forEach(s => s.style.opacity = 1);
    setTimeout(finish, 700);
    return;
  }

  const play = (node, frames, o) => node.animate(frames, { fill: "both", ...o });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    /* 1. swing in from depth while the light draws the lettering */
    play(logo, [{ transform: "rotateY(-75deg) rotateX(18deg) scale(.55)" }, { transform: "rotateY(12deg) rotateX(-4deg) scale(1.04)", offset: .72 }, { transform: "none" }], { duration: 1750, easing: "cubic-bezier(.25,.8,.25,1)" });
    play(aura, [{ opacity: 0, transform: "scale(.4)" }, { opacity: .75, transform: "scale(1)" }], { duration: 1600, easing: "ease-out" });
    glows.forEach((g, i) => play(g, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1200, delay: 60 * (2 - i), easing: "cubic-bezier(.6,.05,.3,1)" }));
    /* 2. the cream pours up from the bottom */
    play(pour, [{ transform: "translateY(2640px)" }, { transform: "translateY(0)" }], { duration: 700, delay: 1000, easing: "cubic-bezier(.65,0,.2,1)" });
    glows.forEach(g => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, delay: 1600, fill: "forwards" }));
    /* 3. dots drop from above and rise from below */
    dotEls.forEach(({ n, top }, i) => {
      const from = top ? -900 : 900;
      play(n, [
        { opacity: 0, transform: `translateY(${from}px) scale(2.4)` },
        { opacity: 1, transform: "translateY(0) scale(1.35,.65)", offset: .62 },
        { opacity: 1, transform: `translateY(${top ? -70 : 70}px) scale(.85,1.2)`, offset: .8 },
        { opacity: 1, transform: "none" }
      ], { duration: 620, delay: 1250 + i * 85, easing: "cubic-bezier(.4,0,.6,1)" });
    });
    /* 4. impact: flash, rings, sparks, a sweep of light, the name */
    const HIT = 2050;
    rings.forEach((r, i) => play(r, [{ opacity: 0, transform: "scale(.2)" }, { opacity: .9, offset: .15 }, { opacity: 0, transform: `scale(${3.2 + i})` }], { duration: 900, delay: HIT + i * 130, easing: "cubic-bezier(.1,.7,.3,1)" }));
    sparks.forEach((s, i) => {
      const a = (i / sparks.length) * Math.PI * 2, far = 130 + (i % 4) * 55;
      play(s, [{ opacity: 0, transform: "translate(0,0) scale(1.6)" }, { opacity: 1, offset: .12 }, { opacity: 0, transform: `translate(${Math.cos(a) * far}px,${Math.sin(a) * far * 1.35}px) scale(.2)` }], { duration: 850 + (i % 3) * 120, delay: HIT, easing: "cubic-bezier(.1,.8,.3,1)" });
    });
    aura.animate([{ opacity: .75, transform: "scale(1)" }, { opacity: 1, transform: "scale(1.25)", offset: .25 }, { opacity: .6, transform: "scale(1)" }], { duration: 800, delay: HIT });
    play(shine, [{ transform: "translateX(0) skewX(-16deg)" }, { transform: "translateX(2600px) skewX(-16deg)" }], { duration: 750, delay: HIT + 80, easing: "cubic-bezier(.4,0,.3,1)" });
    letters.forEach((s, i) => play(s, [{ opacity: 0, transform: "translateY(26px) rotateX(-90deg)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: HIT + i * 75, easing: "cubic-bezier(.2,1.4,.4,1)" }));
    setTimeout(finish, 3250);
  }));
  setTimeout(finish, 5000); /* never leave the app covered */
})();
