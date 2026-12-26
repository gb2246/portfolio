/* =========================================================
   Code & Canvas — Gayatri Bedekar's gallery portfolio
   All content lives in EXHIBITS and TOOLS below.
   ========================================================= */

const ARTIST = "Gayatri Bedekar";
const isTouch = matchMedia("(hover: none)").matches;
const SMALL = matchMedia("(max-width: 760px)").matches;  // phones: project sections fold up so they fit on the wall
const EMAIL = "gayatribedekar22@gmail.com";      // main (personal)
const EMAIL_2 = "gayatri.bedekar@somaiya.edu";  // college

const EXHIBITS = [
  { type: "intro" },

  {
    type: "art", img: "img/starry.jpg", h: "22vh",
    artTitle: "Starry Night, after Van Gogh", medium: "Oil on canvas",
    kicker: "Education",
    title: "B.Tech Computer Engineering",
    sub: "2024–28",
    wall: [
      "Current GPA 9.17 / 10",
      "Coursework in Theory of Automata, Python, Software Engineering, Computer Networks, Soft Computing, Full-stack Django, Computer Organization and Architecture, DBMS, Data Science, Data Structures in C, OOP in Java, Analysis of Algorithms, Operating Systems, Probability and Statistics"
    ],
    points: [
      "Current GPA 9.17 / 10",
      "Coursework in Theory of Automata, Python, Software Engineering, Computer Networks, Soft Computing, Full-stack Django, Computer Organization and Architecture, DBMS, Data Science, Data Structures in C, OOP in Java, Analysis of Algorithms, Operating Systems, Probability and Statistics"
    ],
    tags: [],
    links: [{ label: "Resume", href: "resume.pdf" }]
  },

  {
    type: "art", img: "img/california.jpg", h: "26vh",
    artTitle: "California, Mapped", medium: "Coloured pencil and ink on paper",
    kicker: "Work Experience",
    title: "AI Intern, Nosh Robotics",
    sub: "May\u2013Oct 2026 \u00b7 Remote \u00b7 Summer internship, extended to 6 months",
    sections: [
      { h: "What I worked on", items: [
        "LLM apps with LangGraph and OpenRouter",
        "Agentic workflows with tool calling and orchestration",
        "Recommendation systems with hybrid filtering and Bayesian scoring",
        "LLM optimisation with KV caching and token-usage analysis",
        "LLM evaluation with Phoenix and LLM-as-a-Judge",
        "Prompt engineering and data analysis"
      ] },
      { h: "Key takeaway", text: "Building AI apps goes beyond calling an API. It means designing workflows, tuning how the model is used, and understanding what happens underneath." }
    ],
    wall: [],
    tags: ["LangGraph", "OpenRouter", "Tool calling", "Phoenix", "LLM-as-a-Judge"],
    links: []
  },

  {
    type: "art", img: "img/lilies.jpg", h: "26vh",
    artTitle: "Pink Lilies", medium: "Oil pastel on paper",
    kicker: "Project",
    title: "Khau Galli – Street Food Trails",
    sub: "Street-food trail app for Mumbai & Thane · Live",
    sections: [
      { h: "Inspiration", text: "Mumbai\u2019s best street food spreads by word of mouth and saved reels. I wanted one place to plan a food walk, from where to go to what to order." },
      { h: "Features", items: [
        "20+ walking trails across 70 spots, opened in Google Maps",
        "Dish search with veg, Jain and vegan filters",
        "Nearby spots sorted by distance",
        "Budget planner, open-now spots, reviews with photos",
        "Gamified Food Passport with check-in stamps and badges",
        "Community spot suggestions and user-made trails"
      ] },
      { h: "How I built it", items: [
        "Pins read from pasted Google Maps links, shown on free OpenStreetMap maps",
        "Admin approval and CSV import keep the map growing without spam",
        "Safe logins with scrambled passwords and protection against fake forms",
        "Goes live on every push with GitHub Actions, live bugs fixed in production"
      ] }
    ],
    wall: [],
    tags: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "OpenStreetMap", "Google Maps", "GitHub Actions"],
    links: [{ label: "View site", href: "https://khau-galli.free.nf" }, { label: "View code", href: "https://github.com/gb2246/khau-galli" }]
  },

  {
    type: "art", img: "img/winter-cottage.jpg", h: "26vh",
    artTitle: "Winter Cottage", medium: "Digital art, Procreate",
    kicker: "Project",
    title: "Unfiltered \u2013 Is It Worth the Hype?",
    sub: "NLP app that reads YouTube comments on beauty products \u00b7 Live",
    sections: [
      { h: "Inspiration", text: "Every viral beauty product looks perfect in ads. I wanted to know what real buyers say in the comments, Hinglish ones included." },
      { h: "Features", items: [
        "Verdicts from 42K+ comments, plus live checks",
        "Loves, complaints and cheaper dupes",
        "Buy-or-skip quiz, shop links, compare bag"
      ] },
      { h: "Data science & analytics", items: [
        "Text cleaning and preprocessing with Unicode and emoji handling",
        "Spam and bot removal, personal info masked, Hinglish detected",
        "RoBERTa beat XLM-R, DistilBERT and VADER (71% on 149 hand labels)",
        "Model card with accuracy by language",
        "Confidence intervals behind every verdict",
        "Sponsored videos flagged and counted less",
        "BERTopic topics, Girvan\u2013Newman groups, Holt forecasts"
      ] },
      { h: "How I built it", items: [
        "Nightly GitHub Actions pipeline, site on Vercel",
        "Live checks on a Hugging Face GPU, with a backup",
        "Cold starts fixed with wake-up, retry, keep-warm",
        "Abuse filter, and non-beauty searches blocked"
      ] }
    ],
    wall: [],
    tags: ["Python", "PyTorch", "Hugging Face", "RoBERTa", "BERTopic", "NetworkX", "scikit-learn", "pandas", "SciPy", "GitHub Actions", "Vercel", "JavaScript"],
    links: [{ label: "View site", href: "https://unfiltered-site.vercel.app" }, { label: "View code", href: "https://github.com/gb2246/unfiltered" }]
  },

  {
    type: "art", img: "img/doodle.jpg", h: "20vh",
    artTitle: "Doodle World", medium: "Digital illustration",
    kicker: "Project",
    title: "COOKED \u2013 AI Cooking Assistant",
    sub: "Chat that turns cravings into recipe cards \u00b7 Live",
    sections: [
      { h: "Inspiration", text: "Deciding what to cook is harder than cooking. I wanted a chat that knows your diet, budget and allergies, and hands you a recipe you can follow." },
      { h: "Features", items: [
        "Ideas by mood, from sweet and savoury to quick and healthy",
        "Veg, vegan, budget and allergy filters",
        "Recipe cards with ingredients, steps and time",
        "Accounts with chat memory"
      ] },
      { h: "How I built it", items: [
        "React on Vercel and Spring Boot on Render with Docker",
        "GPT-4o-mini via OpenRouter, chained prompts to JSON recipes",
        "Rule checks block off-diet and allergen requests",
        "Passwords stored scrambled, MySQL on TiDB, rate limits, keys kept secret"
      ] }
    ],
    wall: [],
    tags: ["React", "Spring Boot", "Java", "GPT-4o-mini", "OpenRouter", "Prompt engineering", "MySQL", "Docker", "Vercel", "Render"],
    links: [{ label: "View site", href: "https://cooked-snowy.vercel.app" }, { label: "View code", href: "https://github.com/gb2246/cooked" }]
  },

  { type: "summary" },
  { type: "tools" },
  { type: "exit" }
];

const TOOLS = [
  { name: "Languages", items: "Python, Java, C, SQL, JavaScript, PHP" },
  { name: "AI / ML", items: "Machine learning, Deep learning, NLP, Transformers, Sentiment analysis, Topic modelling, Forecasting, Recommender systems" },
  { name: "LLMs & agents", items: "LangGraph, OpenRouter, GPT-4o-mini, Prompt engineering, Tool calling, Workflow orchestration, KV caching, Phoenix, LLM-as-a-Judge" },
  { name: "Data & libraries", items: "PyTorch, Hugging Face, RoBERTa, BERTopic, NetworkX, scikit-learn, pandas, SciPy, Data analysis" },
  { name: "Web & databases", items: "React, Spring Boot, Django, PHP, REST APIs, MySQL, HTML/CSS" },
  { name: "Deployment", items: "Docker, GitHub Actions, Vercel, Render, Hugging Face Spaces, TiDB Cloud" }
];

/* ---------------- Floor furniture (SVG) ---------------- */
const SVG_STANCHIONS = w => `
<svg width="${w}" height="74" viewBox="0 0 ${w} 74">
  <defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#8C6A2E"/><stop offset=".45" stop-color="#F0D9A0"/><stop offset="1" stop-color="#8C6A2E"/></linearGradient></defs>
  <path d="M8 10 Q ${w / 2} 30 ${w - 8} 10" stroke="#3A3631" stroke-width="1.6" fill="none"/>
  ${[8, w - 8].map(x => `
    <rect x="${x - 2.5}" y="8" width="5" height="58" fill="url(#br)"/>
    <circle cx="${x}" cy="8" r="4.5" fill="url(#br)"/>
    <ellipse cx="${x}" cy="68" rx="14" ry="4" fill="url(#br)"/>
    <ellipse cx="${x}" cy="71" rx="17" ry="2.5" fill="rgba(60,30,10,.25)"/>`).join("")}
</svg>`;

const SVG_BENCH = `
<svg width="300" height="70" viewBox="0 0 300 70">
  <defs>
    <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A30"/><stop offset="1" stop-color="#2A201B"/></linearGradient>
    <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4A32"/><stop offset="1" stop-color="#4A3222"/></linearGradient>
  </defs>
  <ellipse cx="150" cy="66" rx="150" ry="4" fill="rgba(60,30,10,.25)"/>
  <rect x="22" y="30" width="10" height="34" fill="url(#wd)"/><rect x="268" y="30" width="10" height="34" fill="url(#wd)"/>
  <rect x="22" y="54" width="256" height="5" fill="url(#wd)"/>
  <rect x="6" y="14" width="288" height="18" rx="4" fill="url(#lt)"/>
  <rect x="6" y="14" width="288" height="4" rx="2" fill="rgba(255,255,255,.08)"/>
  <rect x="6" y="30" width="288" height="5" fill="url(#wd)"/>
</svg>`;

function svgPlant(seed = 1) {
  // monstera in a rounded cream planter
  const id = "m" + seed;
  const flip = seed % 2 ? 1 : -1;               // mirror every other plant so they don't look copied
  const leaves = [
    // [baseX, baseY, angle, scale, squash (turned away = narrower), colour]
    [62, 96, -24, 0.95, 0.55, "#244A2A"],        // back leaves, darker
    [100, 88, 26, 0.95, 0.6, "#244A2A"],
    [36, 128, -60, 1.0, 0.8, "#2F5D34"],
    [124, 118, 56, 1.0, 0.72, "#356739"],
    [80, 74, 4, 1.1, 0.92, "#2E5A32"],
    [50, 168, -88, 0.8, 0.5, "#3C7240"],
    [112, 164, 92, 0.78, 0.55, "#2F5D34"],
    [90, 134, 14, 0.55, 0.85, "#79A852"]         // young, lighter leaf
  ];
  const stems = leaves.map(([x, y]) =>
    `<path d="M80 204 Q ${((80 + x) / 2 + (x < 80 ? 8 : -8)).toFixed(0)} ${((204 + y) / 2 - 6).toFixed(0)} ${x} ${y}" stroke="#5E8A45" stroke-width="2.8" fill="none" stroke-linecap="round"/>`).join("");
  const leafEls = leaves.map(([x, y, a, sc, sq, c]) =>
    `<use href="#leaf-${id}" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${(sc * sq).toFixed(2)} ${sc})"/>`).join("");
  const slits = [[-7, -12, -46, -6], [-7, -24, -46, -24], [-6, -36, -42, -44], [-5, -48, -30, -64], [7, -14, 46, -9], [7, -27, 46, -28], [6, -40, 42, -48]]
    .map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#000" stroke-width="4.2" stroke-linecap="round"/>`).join("");
  return `
<svg width="220" height="310" viewBox="-30 -20 220 310" aria-hidden="true">
  <defs>
    <mask id="cut-${id}" maskUnits="userSpaceOnUse" x="-60" y="-90" width="120" height="110">
      <rect x="-60" y="-90" width="120" height="110" fill="#fff"/>${slits}
    </mask>
    <symbol id="leaf-${id}" overflow="visible">
      <g mask="url(#cut-${id})">
        <path d="M0 -6 C -4 2 -28 6 -36 -12 C -44 -32 -30 -58 -6 -70 L 0 -78 L 6 -70 C 30 -58 44 -32 36 -12 C 28 6 4 2 0 -6 Z"/>
      </g>
      <path d="M0 -6 C 1 -26 0 -50 -1 -72" stroke="rgba(235,245,220,.45)" stroke-width="1.4" fill="none"/>
    </symbol>
    <linearGradient id="pot-${id}" x1="0" x2="1">
      <stop offset="0" stop-color="#D8D1C4"/><stop offset=".45" stop-color="#F7F4EE"/><stop offset="1" stop-color="#CBC3B5"/>
    </linearGradient>
  </defs>
  <ellipse cx="80" cy="285" rx="42" ry="4.5" fill="rgba(60,30,10,.28)"/>
  <g transform="translate(160 0) scale(${flip === 1 ? "-1 1" : "1 1"}) translate(${flip === 1 ? 0 : -160} 0)">
    ${stems}${leafEls}
  </g>
  <path d="M42 200 H118 C120 236 116 262 106 276 C100 284 60 284 54 276 C44 262 40 236 42 200 Z" fill="url(#pot-${id})"/>
  <ellipse cx="80" cy="201" rx="38" ry="5" fill="#3A2C22"/>
  <path d="M42 200 C 42 205 118 205 118 200" stroke="#EDE8DF" stroke-width="2" fill="none"/>
</svg>`;
}

/* ---------------- Build the gallery ---------------- */
const world = document.getElementById("world");
const host = document.getElementById("exhibits");
const els = [];

EXHIBITS.forEach((ex, i) => {
  const el = document.createElement("section");
  el.className = "exhibit " + ex.type;

  if (ex.type === "intro") {
    el.innerHTML = `
      <div class="walltext">
        <p class="eyebrow">Portfolio · Code &amp; Canvas</p>
        <h1>${ARTIST}</h1>
        <p class="sub">AI · Data Science · Full-Stack</p>
        <p class="body">Third-year Computer Engineering student at K. J. Somaiya School of Engineering, Mumbai (2024–28, GPA 9.17). Each section of this gallery is hung with one of my own paintings.</p>
        <p class="begin" id="beginText">Move your cursor to the right to begin</p>
      </div>`;
  } else if (ex.type === "art") {
    el.style.setProperty("--art-h", ex.h);
    el.innerHTML = `
      <div class="row">
        <div class="piece">
          <div class="spot" aria-hidden="true"><span class="lamp"></span><span class="beam"></span></div>
          <div class="gilt frame-btn" tabindex="0" role="button" aria-label="View ${ex.title} in detail">
            <img src="${ex.img}" alt="${ex.artTitle}, painting by ${ARTIST}" loading="${i < 3 ? "eager" : "lazy"}" draggable="false">
          </div>
          <div class="label">
            <div class="artist">${ARTIST}</div>
            <div class="title">${ex.artTitle}</div>
          </div>
        </div>
        <div class="panel${ex.sections ? " has-secs" : ""}${ex.sections && ex.sections.length > 2 ? " wide" : ""}">
          <p class="kicker">${ex.kicker}</p>
          <h2>${ex.title}</h2>
          <p class="sub">${ex.sub}</p>
          ${ex.sections ? `<div class="secs">` + ex.sections.map((sec, k) => `<details class="sec"${SMALL ? ` name="secs-${i}"` : ""}${k === 0 || !SMALL ? " open" : ""}><summary><h3>${sec.h}</h3></summary>${sec.items ? `<ul>${sec.items.map(t => `<li>${t}</li>`).join("")}</ul>` : `<p>${sec.text}</p>`}</details>`).join("") + `</div>`
            : `<ul>${ex.wall.map(w => `<li>${w}</li>`).join("")}</ul>`}
          ${ex.sections ? `<div class="sec stack"><h3>Tech stack</h3></div>` : ""}${ex.tags.length ? `<p class="tags">${ex.tags.join("  ·  ")}</p>` : ""}
          <div class="acts">
            ${!ex.sections && (ex.points || []).some(p => !ex.wall.includes(p)) ? `<button type="button" class="more">Read more</button>` : ""}
            ${(ex.links || []).map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join("")}
          </div>
        </div>
      </div>`;
    el.querySelector(".more")?.addEventListener("click", () => openModal(i));
    // phones: one section open at a time, so the exhibit always fits above the floor
    if (SMALL) el.querySelectorAll("details.sec").forEach(d => d.addEventListener("toggle", () => {
      if (d.open) el.querySelectorAll("details.sec").forEach(o => { if (o !== d) o.open = false; });
    }));
    // scrolling inside a section shouldn't make the visitor walk
    if (SMALL) el.querySelectorAll(".sec ul, .sec p").forEach(n => ["pointerdown", "touchstart"].forEach(t => n.addEventListener(t, e => e.stopPropagation(), { passive: true })));
    const f = el.querySelector(".frame-btn");
    f.addEventListener("click", () => { if (!dragMoved) openModal(i); });
    f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(i); } });
    f.addEventListener("focus", () => glideTo(i));
  } else if (ex.type === "summary") {
    el.innerHTML = `
      <div class="walltext summary">
        <p class="eyebrow">Summary</p>
        <h2>About Me</h2>
        <p class="lead">Third-year Computer Engineering student working on AI, data science and full-stack projects.</p>
        <p class="body">At Nosh Robotics I worked on LLM apps, agentic workflows, recommenders and LLM evaluation. On my own I\'ve built three live apps with Python, PyTorch, React, Spring Boot and PHP.</p>
        <div class="facts">
          <div><h4>Experience</h4><p>AI Intern, Nosh Robotics</p></div>
          <div><h4>Projects</h4><p>Khau Galli · Unfiltered · COOKED</p></div>
          <div><h4>Beyond tech</h4><p>First-Year Representative, ISTE, coordinating PRAKALPA'25 · District bronze medallist, Karate · Certified in Elementary &amp; Intermediate Drawing · Homi Bhabha, Math Olympiad &amp; State Scholarship exams</p></div>
        </div>
      </div>`;
  } else if (ex.type === "tools") {
    el.innerHTML = `
      <div class="walltext">
        <p class="eyebrow">Materials &amp; Methods</p>
        <h2>The Tools Behind the Work</h2>
        <div class="tool-rows">${TOOLS.map(t => `<div class="tool-row"><h4>${t.name}</h4><p>${t.items}</p></div>`).join("")}</div>
      </div>`;
  } else if (ex.type === "exit") {
    el.innerHTML = `
      <div class="exit-wrap">
        <div class="doorway" aria-hidden="true"></div>
        <div class="walltext">
          <p class="eyebrow">Thank you for visiting &lt;3</p>
          <h2>Let's work together</h2>
          <p class="body" style="margin-top:0">I'm open to internships in AI/ML, data science and software engineering.</p>
          <p class="email-show"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a class="email-2" href="mailto:${EMAIL_2}">${EMAIL_2}</a></p>
          <div class="links-row">
            <a href="resume.pdf" target="_blank" rel="noopener">Resume</a>
            <a href="mailto:${EMAIL}" class="email-link">Email</a>
            <a href="https://github.com/gb2246" target="_blank" rel="noopener">GitHub</a>
            <a href="https://www.linkedin.com/in/gayatri-bedekar" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>`;
  }
  host.appendChild(el);
  els.push(el);
});

/* props: stanchions in front of each artwork, a bench and plants between */
const props = [];
function addProp(html, at, depth, extra = "") {
  const p = document.createElement("div");
  p.className = "prop " + extra;
  p.innerHTML = html;
  p.style.setProperty("--depth", depth);
  host.appendChild(p);
  props.push({ p, at });
}
EXHIBITS.forEach((ex, i) => { if (ex.type === "art") addProp("", i, "4vh", "stanchion"); });
addProp(SVG_BENCH, 2.5, "5.5vh", "bench");
addProp(SVG_BENCH, 5.5, "5.5vh", "bench");
addProp(svgPlant(1), 0.38, "1vh", "plant");
addProp(svgPlant(2), 6.42, "1vh", "plant");
addProp(svgPlant(3), 7.58, "1vh", "plant");

/* ---------------- Layout ---------------- */
const puppy = document.getElementById("puppy");
const progress = document.getElementById("progress");
const guide = document.getElementById("guide");
let centers = [], maxX = 0, gap = 820;

function layout() {
  const vw = window.innerWidth;
  gap = vw < 760 ? Math.max(vw * 1.02, 380) : Math.max(1400, vw * 1.04);
  centers = EXHIBITS.map((_, i) => vw / 2 + i * gap);
  els.forEach((el, i) => { el.style.left = centers[i] + "px"; });
  const stW = Math.min(vw < 760 ? vw * 0.8 : 900, 980);
  props.forEach(({ p, at }) => {
    p.style.left = (vw / 2 + at * gap) + "px";
    if (p.classList.contains("stanchion")) p.innerHTML = SVG_STANCHIONS(Math.round(stW));
  });
  const worldW = centers[centers.length - 1] + vw / 2;
  world.style.width = worldW + "px";
  maxX = worldW - vw;
  x = clamp(x, 0, maxX);
}

/* Shrink any text panel that would run under the top menu or onto the floor (short laptop screens) */
function fitPanels() {
  if (window.innerWidth < 761) return;
  const hud = document.querySelector(".hud");
  const top = (hud ? hud.getBoundingClientRect().bottom : 70) + 10;
  const bottom = (document.querySelector(".floor")?.getBoundingClientRect().top ?? window.innerHeight) - 10;
  document.querySelectorAll(".exhibit .panel, .exhibit .walltext").forEach(el => {
    el.style.transform = "";
    const r = el.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    const room = 2 * Math.min(mid - top, bottom - mid);
    const scale = Math.max(0.66, Math.min(1, room / r.height));
    if (scale < 1) { el.style.transformOrigin = "left center"; el.style.transform = `scale(${scale.toFixed(3)})`; }
  });
}
window.addEventListener("resize", () => requestAnimationFrame(fitPanels));
if (document.fonts?.ready) document.fonts.ready.then(fitPanels);
window.addEventListener("load", fitPanels);

/* ---------------- Night mode: dim the room, keep the paintings lit ---------------- */
const lightsBtn = document.getElementById("lights");
function setNight(on) {
  document.body.classList.toggle("night", on);
  lightsBtn.textContent = on ? "Lights on" : "Lights off";
  lightsBtn.setAttribute("aria-pressed", String(on));
  try { localStorage.setItem("gallery-night", on ? "1" : "0"); } catch (e) { /* storage blocked: fine */ }
}
try { if (localStorage.getItem("gallery-night") === "1") setNight(true); } catch (e) { /* ignore */ }
lightsBtn.addEventListener("click", () => setNight(!document.body.classList.contains("night")));

/* ---------------- Little interactions ---------------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".exhibit .gilt").forEach(f => {
    f.addEventListener("pointermove", e => {
      const r = f.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      f.style.transform = `perspective(900px) rotateY(${(px * 8).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg)`;
      f.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(0)}%`);
      f.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(0)}%`);
    });
    f.addEventListener("pointerleave", () => { f.style.transform = ""; });
  });
}
const woofs = ["woof!", "hi :)", "arf!", "<3", "hire her!"];
let woofN = 0;
puppy.addEventListener("click", () => {
  const b = document.createElement("span");
  b.className = "woof"; b.textContent = woofs[woofN++ % woofs.length];
  puppy.appendChild(b);
  for (let k = 0; k < 3; k++) {
    const h = document.createElement("span");
    h.className = "heart"; h.textContent = "\u2665";
    h.style.left = (40 + k * 22) + "%"; h.style.animationDelay = (k * 0.12) + "s";
    puppy.appendChild(h);
  }
  puppy.classList.add("happy");
  setTimeout(() => { puppy.querySelectorAll(".woof, .heart").forEach(n => n.remove()); puppy.classList.remove("happy"); }, 1400);
});

/* ---------------- Movement ---------------- */
let x = 0, vx = 0, intent = 0, goal = null, wheelVel = 0;
let pointer = { active: false, x: 0, type: "mouse" };
let keyDir = 0, active = -1, dragMoved = false, hasMoved = false;
const MAX_SPEED = 620;        // px per second
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

guide.textContent = isTouch
  ? "Touch and hold either side to walk · Tap a painting to view"
  : "Move your cursor left or right to walk · Click a painting to view";
if (isTouch) document.getElementById("beginText").textContent = "Touch the right side of the screen to begin";

// Desktop: cursor position steers the puppy (edge = faster, middle = stop)
window.addEventListener("pointermove", e => {
  if (e.pointerType === "mouse") { pointer.active = true; pointer.x = e.clientX; pointer.y = e.clientY; pointer.type = "mouse"; }
  else if (pointer.active) { if (Math.abs(e.clientX - pointer.startX) > 8) dragMoved = true; pointer.x = e.clientX; }
});
document.addEventListener("mouseleave", () => { pointer.active = false; });
window.addEventListener("blur", () => { pointer.active = false; keyDir = 0; });

// Touch: hold left/right side to walk
const stage = document.getElementById("stage");
stage.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse") return;
  pointer = { active: true, x: e.clientX, startX: e.clientX, type: "touch", t: performance.now() };
  dragMoved = false;
});
const endTouch = e => { if (e.pointerType !== "mouse") { if (performance.now() - (pointer.t || 0) > 260) dragMoved = true; pointer.active = false; } };
window.addEventListener("pointerup", endTouch);
window.addEventListener("pointercancel", endTouch);

// Wheel / trackpad also walks
window.addEventListener("wheel", e => {
  if (!modal.hidden) return;
  e.preventDefault();
  wheelVel += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.9;
  goal = null;
}, { passive: false });

// Keyboard
document.addEventListener("keydown", e => {
  if (!modal.hidden) { if (e.key === "Escape") closeModal(); return; }
  if (e.key === "ArrowRight") { keyDir = 1; goal = null; }
  if (e.key === "ArrowLeft") { keyDir = -1; goal = null; }
  if (e.key === "Enter" && active >= 0 && EXHIBITS[active].type === "art" && document.activeElement === document.body) openModal(active);
});
document.addEventListener("keyup", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") keyDir = 0; });

function overUI(px, py) {
  if (py === undefined) return false;
  return py < 70;   // header bar
}

function readIntent() {
  if (!modal.hidden) return 0;
  if (keyDir) return keyDir;
  if (pointer.active) {
    const vw = window.innerWidth;
    if (pointer.type === "mouse") {
      if (overUI(pointer.x, pointer.y)) return 0;
      const d = (pointer.x - vw / 2) / (vw / 2);          // -1 .. 1
      const dead = 0.22;
      if (Math.abs(d) < dead) return 0;
      return Math.sign(d) * Math.pow((Math.abs(d) - dead) / (1 - dead), 1.25);
    }
    return pointer.x > vw / 2 ? 1 : -1;                   // touch: hold a side
  }
  return 0;
}

function glideTo(i) { goal = centers[clamp(i, 0, EXHIBITS.length - 1)] - window.innerWidth / 2; }

let last = performance.now(), walkingFor = 0;
function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  intent = readIntent();
  let target = intent * MAX_SPEED;
  if (intent) goal = null;
  if (goal !== null) {
    const d = goal - x;
    target = clamp(d * 4, -MAX_SPEED * 1.4, MAX_SPEED * 1.4);
    if (Math.abs(d) < 1) { x = goal; goal = null; target = 0; }
  }
  // wheel impulses decay smoothly
  target += wheelVel * 6; wheelVel *= Math.pow(0.0008, dt);
  if (Math.abs(wheelVel) < 0.5) wheelVel = 0;

  vx += (target - vx) * Math.min(1, dt * 7);             // ease in/out
  if (Math.abs(vx) < 2 && !target) vx = 0;
  x = clamp(x + vx * dt, 0, maxX);
  if ((x === 0 && vx < 0) || (x === maxX && vx > 0)) vx = 0;

  render();
  requestAnimationFrame(tick);
}

function render() {
  world.style.transform = `translate3d(${-x}px,0,0)`;
  progress.style.width = (maxX ? (x / maxX) * 100 : 0) + "%";

  const moving = Math.abs(vx) > 18;
  puppy.classList.toggle("walking", moving);
  if (vx > 18) puppy.classList.remove("left");
  if (vx < -18) puppy.classList.add("left");
  if (moving && !hasMoved && x > 40) { hasMoved = true; setTimeout(() => guide.classList.add("hide"), 4000); }

  const pos = x + window.innerWidth / 2;
  let near = -1, best = Infinity;
  centers.forEach((c, i) => { const d = Math.abs(c - pos); if (d < best) { best = d; near = i; } });
  if (best > Math.min(360, gap * 0.3)) near = -1;
  if (near !== active) {
    els.forEach((el, i) => el.classList.toggle("active", i === near));
    active = near;
    if (near >= 0 && EXHIBITS[near].type === "art") {
      puppy.classList.remove("looking"); void puppy.offsetWidth; puppy.classList.add("looking");
    } else puppy.classList.remove("looking");
  }
}

document.getElementById("toStart").onclick = e => { e.preventDefault(); glideTo(0); };

/* ---------------- Detail view ---------------- */
const modal = document.getElementById("modal");
let lastFocus = null;

function openModal(i) {
  const ex = EXHIBITS[i];
  if (!ex || ex.type !== "art") return;
  lastFocus = document.activeElement;
  pointer.active = false; vx = 0;
  const img = document.getElementById("m-img");
  img.src = ex.img; img.alt = `${ex.artTitle} by ${ARTIST}`;
  document.getElementById("m-kicker").textContent = ex.kicker;
  document.getElementById("m-title").textContent = ex.title;
  document.getElementById("m-sub").textContent = ex.sub;
  document.getElementById("m-points").innerHTML = (ex.points || (ex.sections ? ex.sections.flatMap(x => x.items || [x.text]) : ex.wall)).map(p => `<li>${p}</li>`).join("");
  document.getElementById("m-tags").textContent = ex.tags.join("  ·  ");
  document.getElementById("m-links").innerHTML = (ex.links || [])
    .map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join("");
  document.getElementById("m-label").innerHTML =
    `<b>${ARTIST}</b><br><i>${ex.artTitle}</i>`;
  modal.hidden = false;
  document.getElementById("close").focus();
}
function closeModal() {
  modal.hidden = true;
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
document.getElementById("close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("modal-inner")) closeModal(); });

/* ---------------- Email: copy address + try mail app ---------------- */
const toast = document.createElement("div");
toast.className = "toast"; document.body.appendChild(toast);
let toastTimer;
function showToast(msg) {
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function copyEmail(addr) {
  const done = () => showToast("Email copied: " + addr);
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(addr).then(done, () => showToast(addr));
  else {
    const t = document.createElement("textarea"); t.value = addr; document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); done(); } catch (e) { showToast(addr); }
    t.remove();
  }
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="mailto:"]');
  if (a) copyEmail(a.getAttribute("href").replace("mailto:", ""));   // the mail app still opens if one is set up
});

window.addEventListener("resize", layout);
layout();
requestAnimationFrame(tick);

/* ==== extras: pet sign, puppy spots + collar, furniture on phones ==== */
(() => {
  // "pet the dog" sign on the first wall
  const sign = document.createElement("button");
  sign.type = "button";
  sign.className = "pet-sign";
  sign.innerHTML = `<span>${isTouch ? "Tap" : "Click"} the dog to pet!</span><svg viewBox="0 0 46 40" aria-hidden="true"><path d="M3 5 C20 1 36 10 38 33"/><path d="M30.5 26.5 L38.3 34.5 L43.5 25"/></svg>`;
  document.getElementById("beginText").insertAdjacentElement("afterend", sign);
  sign.addEventListener("click", () => puppy.dispatchEvent(new MouseEvent("click")));

  // petting shouldn't make the gallery walk away
  [sign, puppy].forEach(el => {
    el.addEventListener("pointerdown", e => e.stopPropagation());
    el.addEventListener("pointermove", e => { if (e.pointerType === "mouse") { e.stopPropagation(); pointer.active = false; } });
  });

  // small brown spots and a blue collar with a heart tag
  const svg = puppy.querySelector("svg"), head = svg && svg.querySelector(".head");
  const body = svg && [...svg.querySelectorAll(".body")].find(n => !n.closest(".head"));
  if (head && body) {
    const NS = "http://www.w3.org/2000/svg";
    const spots = document.createElementNS(NS, "g");
    spots.setAttribute("fill", "#8A4B20");
    spots.innerHTML = `<ellipse cx="33" cy="54" rx="4.6" ry="3.6" transform="rotate(-15 33 54)"/><circle cx="43" cy="60.5" r="2.5"/><ellipse cx="28" cy="65" rx="2.6" ry="3.2"/><circle cx="51" cy="52.5" r="2.2"/><circle cx="38" cy="70" r="2"/>`;
    body.after(spots);
    const collar = document.createElementNS(NS, "g");
    collar.innerHTML = `<path d="M57.5 49.5 C63 60.5 75 66 88 62.5 L87 52 C77 54 68 50 63 43 Z" style="fill:#2F86E5;stroke:#1d1a24;stroke-width:2.8"/><path d="M77 78 C70.5 73.5 71 68.5 74.3 68.5 C76 68.5 77 70 77 71 C77 70 78 68.5 79.7 68.5 C83 68.5 83.5 73.5 77 78 Z" style="fill:#F2789A;stroke:#1d1a24;stroke-width:1.8"/><path d="M77 65.5 V69.5" style="stroke-width:1.8"/>`;
    head.before(collar);
  }

  // phones: stand the plants between two walls so they never cover text
  if (SMALL) props.forEach(o => { if (o.p.classList.contains("plant")) { o.at = Math.floor(o.at) + 0.5; o.p.style.setProperty("--depth", "7vh"); } });
  layout();
  requestAnimationFrame(fitPanels);
})();
/* ==== end extras ==== */
