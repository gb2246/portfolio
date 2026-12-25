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
      "Current GPA: 9.17 / 10",
      "Relevant Coursework: Theory of Automata, Python, Software Engineering, Computer Networks, Soft Computing, Full-stack Django, Computer Organization and Architecture, DBMS, Data Science, Data Structures in C, OOP in Java, Analysis of Algorithms, Operating Systems, Probability and Statistics"
    ],
    points: [
      "Current GPA: 9.17 / 10",
      "Relevant Coursework: Theory of Automata, Python, Software Engineering, Computer Networks, Soft Computing, Full-stack Django, Computer Organization and Architecture, DBMS, Data Science, Data Structures in C, OOP in Java, Analysis of Algorithms, Operating Systems, Probability and Statistics",
      "When I'm not coding, I paint. The works hung beside each section of this portfolio are mine."
    ],
    tags: ["GPA 9.17 / 10", "Computer Engineering", "2024–28"],
    links: [{ label: "Resume", href: "resume.pdf" }]
  },

  {
    type: "art", img: "img/california.jpg", h: "26vh",
    artTitle: "California, Mapped", medium: "Coloured pencil and ink on paper",
    kicker: "Work Experience",
    title: "AI Intern at Nosh Robotics",
    sub: "Summer internship, extended to 6 months (remote). Areas I worked on:",
    wall: [
      "LLM Application Development: LangGraph, OpenRouter",
      "Agentic Workflows: Tool calling, Workflow Orchestration",
      "Recommendation Systems: Hybrid Filtering, Bayesian Scoring",
      "LLM Optimisation: KV Caching, Cache and Token Usage Analysis",
      "LLM Evaluation: Phoenix, LLM-as-a-Judge",
      "Prompt Engineering and Data Analysis"
    ],
    points: [
      "What began as a summer internship turned into a longer learning journey: I had the opportunity to extend my experience and continue working on AI-related projects beyond the initial internship period.",
      "LLM Application Development: LangGraph, OpenRouter",
      "Agentic Workflows: Tool calling, Workflow Orchestration",
      "Recommendation Systems: Hybrid Filtering, Bayesian Scoring",
      "LLM Optimisation: KV Caching, Cache and Token Usage Analysis",
      "LLM Evaluation: Phoenix, LLM-as-a-Judge",
      "Prompt Engineering and Data Analysis",
      "Key takeaway: building AI applications goes beyond integrating an API. It involves designing workflows, optimising model interactions and understanding how intelligent systems work under the hood."
    ],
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
      { h: "Inspiration", text: "Mumbai\u2019s best street food lives in word of mouth and saved reels. I wanted one place to plan a food walk: where to go and what to order." },
      { h: "Features", items: [
        "Food trails as walking routes in Google Maps",
        "Dish search with veg, Jain and vegan filters",
        "Nearby spots sorted by distance",
        "Budget planner, open-now spots, reviews with photos",
        "Food Passport with check-in stamps and badges",
        "Community spot suggestions and user-made trails"
      ] },
      { h: "How I built it", items: [
        "Free Google Maps links and OpenStreetMap, so it costs nothing to run",
        "Admin approval and CSV import to grow the map without spam",
        "Secure logins: hashed passwords, prepared statements, CSRF protection",
        "Auto-deployed on every push with GitHub Actions"
      ] }
    ],
    wall: [],
    tags: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "OpenStreetMap", "GitHub Actions"],
    links: [{ label: "View site", href: "https://khau-galli.free.nf" }, { label: "View code", href: "https://github.com/gb2246/khau-galli" }]
  },

  {
    type: "art", img: "img/winter-cottage.jpg", h: "26vh",
    artTitle: "Winter Cottage", medium: "Digital art, Procreate",
    kicker: "Project",
    title: "Unfiltered \u2013 Is It Worth the Hype?",
    sub: "NLP app that reads YouTube comments on beauty products \u00b7 Live",
    sections: [
      { h: "Inspiration", text: "Sponsored videos make every viral product look perfect. The honest reviews hide in the comments, often in Hinglish." },
      { h: "Features", items: [
        "Verdicts from 42K+ comments, plus live checks",
        "Loves, complaints and cheaper dupes",
        "Buy-or-skip quiz, shop links, compare bag"
      ] },
      { h: "Data science & analytics", items: [
        "Spam and bot removal, personal info hidden, Hinglish handled",
        "RoBERTa vs VADER: 71% on hand labels",
        "Model card: accuracy by language, confusion matrix",
        "Bootstrap confidence intervals for verdicts",
        "Sponsored videos flagged and down-weighted",
        "BERTopic, Girvan\u2013Newman, PageRank, Holt forecast"
      ] },
      { h: "How I built it", items: [
        "Nightly GitHub Actions; Vercel site",
        "Hugging Face GPU live checks with fallback",
        "Cold-start fix: wake-up, retry, keep-warm",
        "Hinglish abuse filter; non-beauty searches blocked"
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
    title: "COOKED",
    sub: "An AI-Powered Cooking Assistant",
    wall: [
      "Developed a full-stack AI cooking assistant using React, Spring Boot and GPT-4o-mini for context-aware recipe recommendations, displayed as scannable recipe cards.",
      "Session-level conversational memory through context engineering (full chat history), and applied basic few-shot and chain-of-thought prompting for structured, preference-aware suggestions.",
      "Built allergy, dietary (vegan, vegetarian, non-vegetarian) and budget filters, with secure login and MySQL logging of user queries and AI responses."
    ],
    tags: ["React", "Spring Boot", "GPT-4o-mini", "Prompt engineering", "MySQL"],
    links: [] // TODO: add { label: "View code", href: "https://github.com/..." }
  },

  { type: "summary" },
  { type: "tools" },
  { type: "exit" }
];

const TOOLS = [
  { name: "Languages", items: "Python, Java, C, SQL, JavaScript, PHP" },
  { name: "AI & LLMs", items: "LangGraph, OpenRouter, GPT-4o-mini, prompt engineering (few-shot, chain-of-thought), KV caching, Phoenix, LLM-as-a-Judge" },
  { name: "Machine learning & data", items: "PyTorch, Hugging Face Transformers, BERTopic, NetworkX, scikit-learn, pandas, NLP, sentiment analysis, topic modelling, time-series forecasting" },
  { name: "Web & databases", items: "React, Spring Boot, Django, PHP, MySQL, HTML/CSS" },
  { name: "Core concepts", items: "Data Structures, OOP, DBMS, Operating Systems, Computer Networks, Analysis of Algorithms, Theory of Automata, Soft Computing, Probability & Statistics" }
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
  // fiddle-leaf fig in a white ceramic planter
  const leaves = [];
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); };
  const stems = [[70, 190, 62, 40], [70, 190, 86, 62], [70, 190, 48, 78]];
  let k = 0;
  stems.forEach(([x0, y0, x1, y1]) => {
    for (let t = 0.25; t <= 1.0001; t += 0.15) {
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const side = (k % 2 ? 1 : -1);
      const ang = side * (35 + rnd(k) * 35) - 10;
      const s = 0.75 + rnd(k + 9) * 0.45;
      const fill = ["#3E6B3A", "#4F7F45", "#355E33", "#5A8C4E"][k % 4];
      leaves.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(0)}) scale(${s.toFixed(2)})">
        <path d="M0 0 C 10 -6 16 -22 12 -38 C 8 -48 -8 -48 -12 -38 C -16 -22 -10 -6 0 0 Z" fill="${fill}"/>
        <path d="M0 0 L 0 -40" stroke="rgba(220,240,200,.35)" stroke-width="1"/></g>`);
      k++;
    }
  });
  return `
<svg width="140" height="270" viewBox="0 0 140 270">
  <defs><linearGradient id="pot${seed}" x1="0" x2="1"><stop offset="0" stop-color="#CFCAC2"/><stop offset=".4" stop-color="#F4F1EC"/><stop offset="1" stop-color="#B9B3AA"/></linearGradient></defs>
  <ellipse cx="70" cy="266" rx="46" ry="4" fill="rgba(60,30,10,.28)"/>
  ${stems.map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0} Q ${(x0 + x1) / 2 + 6} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#5A4630" stroke-width="3" fill="none"/>`).join("")}
  ${leaves.join("")}
  <path d="M34 196 L106 196 L100 264 L40 264 Z" fill="url(#pot${seed})"/>
  <rect x="31" y="190" width="78" height="9" rx="2" fill="#E9E5DF"/>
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
        <p class="sub">Computer Engineering Undergraduate · AI/ML</p>
        <p class="body">Third-year Computer Engineering student at K. J. Somaiya School of Engineering, Mumbai (2024–28, GPA 9.17). My work spans LLM applications, agentic workflows, recommendation systems, NLP and data science, and full-stack development. Each section of this gallery is hung with one of my own paintings.</p>
        <p class="begin" id="beginText">Move your cursor to the right to begin</p>
      </div>`;
  } else if (ex.type === "art") {
    el.style.setProperty("--art-h", ex.h);
    el.innerHTML = `
      <div class="row">
        <div class="piece">
          <div class="gilt frame-btn" tabindex="0" role="button" aria-label="View ${ex.title} in detail">
            <img src="${ex.img}" alt="${ex.artTitle}, ${ex.medium.toLowerCase()}, by ${ARTIST}" loading="${i < 3 ? "eager" : "lazy"}" draggable="false">
          </div>
          <div class="label">
            <div class="artist">${ARTIST}</div>
            <div class="title">${ex.artTitle}</div>
            <div class="medium">${ex.medium}</div>
          </div>
        </div>
        <div class="panel${ex.sections ? " has-secs" : ""}">
          <p class="kicker">${ex.kicker}</p>
          <h2>${ex.title}</h2>
          <p class="sub">${ex.sub}</p>
          ${ex.sections ? ex.sections.map((sec, k) => `<details class="sec"${SMALL ? ` name="secs-${i}"` : ""}${k === 0 || !SMALL ? " open" : ""}><summary><h3>${sec.h}</h3></summary>${sec.items ? `<ul>${sec.items.map(t => `<li>${t}</li>`).join("")}</ul>` : `<p>${sec.text}</p>`}</details>`).join("")
            : `<ul>${ex.wall.map(w => `<li>${w}</li>`).join("")}</ul>`}
          ${ex.sections ? `<div class="sec stack"><h3>Tech stack</h3></div>` : ""}<p class="tags">${ex.tags.join("  ·  ")}</p>
          <div class="acts">
            ${ex.sections ? "" : `<button type="button" class="more">Read more</button>`}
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
        <p class="lead">Third-year Computer Engineering student (GPA 9.17), interested in AI/ML and LLM applications.</p>
        <p class="body">Experience with LLM applications, agentic workflows, recommendation systems and LLM evaluation, plus projects in NLP, data science and full-stack development.</p>
        <div class="facts">
          <div><h4>Experience</h4><p>AI Intern, Nosh Robotics</p></div>
          <div><h4>Projects</h4><p>Khau Galli · Unfiltered · COOKED</p></div>
          <div><h4>Beyond tech</h4><p>District bronze medallist, Karate · Certified in Elementary &amp; Intermediate Drawing · Homi Bhabha, Math Olympiad &amp; State Scholarship exams</p></div>
        </div>
      </div>`;
  } else if (ex.type === "tools") {
    el.innerHTML = `
      <div class="walltext">
        <p class="eyebrow">Materials &amp; Methods</p>
        <h2>The Tools Behind the Work</h2>
        <div class="cols">${TOOLS.map(t => `<div><h4>${t.name}</h4><p>${t.items}</p></div>`).join("")}</div>
        <p class="note"><b>Volunteering:</b> First-Year Representative, ISTE. Coordinated logistics and registrations for PRAKALPA'25, a national-level project and paper competition.</p>
      </div>`;
  } else if (ex.type === "exit") {
    el.innerHTML = `
      <div class="exit-wrap">
        <div class="doorway" aria-hidden="true"></div>
        <div class="walltext">
          <p class="eyebrow">Thank you for visiting</p>
          <h2>Let's work together</h2>
          <p class="body" style="margin-top:0">I'm open to internships in AI/ML, LLM applications and software engineering.</p>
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
addProp(SVG_BENCH, 3.5, "5.5vh", "bench");
addProp(svgPlant(1), 0.62, "1vh", "plant");
addProp(svgPlant(2), 6.5, "1vh", "plant");
addProp(svgPlant(3), 7.55, "1vh", "plant");

/* ---------------- Layout ---------------- */
const puppy = document.getElementById("puppy");
const progress = document.getElementById("progress");
const guide = document.getElementById("guide");
let centers = [], maxX = 0, gap = 820;

function layout() {
  const vw = window.innerWidth;
  gap = vw < 760 ? Math.max(vw * 1.02, 380) : Math.max(1180, vw * 0.86);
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
    `<b>${ARTIST}</b><br><i>${ex.artTitle}</i><br><span class="medium">${ex.medium}</span>`;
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
