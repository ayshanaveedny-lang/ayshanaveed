/* =====================================================================
   EDIT HERE. All site text lives in SITE.
   Anything with { t: "...", c: "..." } has a Technical (t) and Community (c) version.
   [PLACEHOLDER] marks things I still need to fill in.
   ===================================================================== */
const SITE = {
  name: "Aysha Naveed",
  heroLine: {
    t: "Civil engineering student. I check how a project performs, then who it protects.",
    c: "Civil engineering student. I ask whom a project protects and who stays exposed."
  },
  email: "an3353@nyu.edu",
  linkedin: "[PLACEHOLDER URL]",   // replace with full https:// link
  resumeFile: "resume.pdf",

    why: {
    // Section title, one version per lens
    title: { t: "About me.", c: "About me, and why I build." },
    // Left column
    story: {
      t: [
        "I'm a civil engineering student at NYU Tandon, with minors in Environmental Engineering and Public Policy. I graduate in May 2027.",
        "So far I've worked on site grading and stormwater planning, a coastal-storm evacuation plan for Staten Island, and lab research on pesticide photodegradation and soil mechanics."
      ],
      c: [
        "In a 2022 conservation and sustainability workshop, I learned about Living Breakwaters, the post-Hurricane Sandy resilience project in my hometown of Staten Island.",
        "It pairs coastal protection engineering with nature-based habitat restoration.",
        "Writing about it made me ask how location and funding decide who benefits and who stays vulnerable."
      ]
    },
    // Right column
    path: {
      t: [
        "Next: a master's in environmental engineering.",
        "Then: environmental consulting, a public agency, or an environmental protection organization, helping move projects from site investigation, to evaluating alternatives, to implementation."
      ],
      c: [
        "I want to help communities recover from climate devastation without rebuilding the vulnerabilities that made the damage so severe.",
        "My priority is work that responds to community needs and addresses environmental risks that marginalized communities carry disproportionately."
      ]
    },
    thesis: "Evaluate a project's technical performance AND ask whom it protects, whether it responds to community needs, and what vulnerabilities remain."
  },
   
  focus: {
    title: "Where soil, water, and people meet.",
    intro: "I'm drawn to environmental restoration and climate resilience, and to how soil, water, and ecosystem health connect.",
    items: [
      { name: "Wetland restoration",
        t: "Habitat that also works as infrastructure. Questions of hydrology, soils, and long-term performance.",
        c: "Who lives next to the wetland, and who gets the benefit of a healthier shoreline?" },
      { name: "Erosion management",
        t: "Understanding how soil, water, and slope interact before choosing a control measure.",
        c: "Whose land and homes are losing ground first, and who gets attention first?" },
      { name: "Stormwater improvements",
        t: "Drainage and runoff planning tied to site grading and local requirements.",
        c: "Flooding rarely lands evenly. Drainage choices decide who stays dry." },
      { name: "Soil and groundwater remediation",
        t: "Site investigation, then evaluating alternatives, then implementation.",
        c: "Contamination is a neighborhood issue first. Cleanup should answer to the people nearby." }
    ]
  },

  education: {
    title: "Learning the engineering and the context.",
    items: [
      { when: "Expected May 2027", name: "NYU Tandon School of Engineering, New York, NY",
        t: "B.S. Civil Engineering. Minors: Environmental Engineering and Public Policy.",
        c: "Minors in Environmental Engineering and Public Policy. Climate justice coursework: [PLACEHOLDER: course name(s)]." },
      { when: "Spring 2024", name: "NYU Abu Dhabi, semester abroad",
        t: "One semester abroad. [PLACEHOLDER: courses]",
        c: "A semester abroad. [PLACEHOLDER: what it changed about how I see my work]" },
      { when: "Sept 2023 – Aug 2025", name: "NYU Global Leaders and Scholars in STEM (GLASS Honors)",
        t: "Selected from 350+ eligible applicants. Entry required a 3.5+ GPA.",
        c: "$10,000 annually to work through the five GLASS windows, including Global Competency." },
      { when: "Spring 2023", name: "Josh Goldfaden Award",
        t: "[PLACEHOLDER: one line on what this award recognizes]",
        c: "[PLACEHOLDER: one line on what this award recognizes]" }
    ]
  },

  experience: {
    title: "Lab benches, classrooms, and event floors.",
    items: [
      { role: "Volunteer Research Assistant, NYU Silverman Laboratory", dates: "[VERIFY DATES]",
        t: ["Ran experiments on indirect photodegradation of pesticides in water, using model photosensitizers, under a PhD student.",
            "Analyzed data and used analytical tools to improve the predictive capabilities of current models.",
            "Presented at a symposium."],
        c: ["I learned the applications are more widespread than I expected, and especially relevant for farming communities.",
            "I connected experimental findings to practical questions about environmental contamination."] },
      { role: "Research Assistant, Soil Mechanics Laboratory", dates: "[VERIFY DATES]",
        t: ["Worked with Ph.D. researchers to verify data accuracy.",
            "Analyzed model images using PIVview to support reliable results and reporting."],
        c: ["[PLACEHOLDER: what this work taught me about how ground behaves under people's homes and infrastructure]"] },
      { role: "Assistant, Undergraduate Academics (UGA), New York, NY", dates: "Aug 2024 – Present",
        t: ["Coordinate events and programming for initiatives such as GLASS, NextGenPhD, and the Pre-Health Community.",
            "Manage logistics and day-of operations for student-facing programs, to increase participation."],
        c: ["Making sure students can actually show up and take part."] },
      { role: "Instructor, NYU Center for K12 STEM Education", dates: "June 2023 – Aug 2023",
        t: ["Co-taught 20 middle school students in the Science of Smart Cities Program (coding, circuitry, engineering concepts).",
            "Created theoretical and practical lesson plans.",
            "Facilitated a model smart city with a working drawbridge, roadways, sensors, solar panels, and windmills."],
        c: ["Helping 20 middle schoolers see themselves as people who build cities."] }
    ]
  },

  projects: {
    title: "Same project. Two questions.",
    intro: "Flip the lens at the top of the page. Each card answers differently.",
    items: [
      { sheet: "C-01", title: "Ashford Wellness Club: Site Development Design",
        sub: "Civil Engineering Capstone · Sept 2026 – Present",
        tools: ["AutoCAD", "Excel"],
        problem: {
          t: "A proposed two-building wellness development needs a site plan that meets zoning, setback, parking, accessibility, and drainage requirements.",
          c: "A new development changes how water and people move through a neighborhood. Accessibility and stormwater are obligations to the people who will use it and live near it." },
        method: {
          t: "Co-developing the site plan in AutoCAD. Building grid-based cut-and-fill estimates in Excel from existing and proposed contours and elevation interpolation. Researching municipal requirements to inform layout, grading, and stormwater planning.",
          c: "Treating accessibility and stormwater as design obligations, not checkboxes. [PLACEHOLDER: add more if relevant]" },
        results: {
          t: "In progress. [PLACEHOLDER: earthwork volumes, sheet set, or milestones when ready]",
          c: "In progress. [PLACEHOLDER: who the design serves, and what I'd flag as a remaining risk]" },
        figure: "[PLACEHOLDER: grading plan or contour sheet]",
        voice: "[PLACEHOLDER: community voice or photo, only with permission]" },
      { sheet: "C-02", title: "Staten Island Multimodal Coastal-Storm Evacuation Plan",
        sub: "Transportation Engineering Capstone · Sept 2025 – Dec 2025",
        tools: ["Topography and population data", "Hurricane Sandy research", "Dashboard prototype"],
        problem: {
          t: "Staten Island needs a coastal-storm evacuation plan with on-island hubs and defined service zones.",
          c: "Not everyone can leave by car. An evacuation plan has to work for people who rely on transit." },
        method: {
          t: "Identified on-island evacuation hubs and delineated preliminary service zones using topography and population data. Contributed to evacuation-demand scenarios and trip-distribution analysis, using Hurricane Sandy research, to assess bus and private-vehicle needs.",
          c: "Looked at transit access and equity gaps alongside the hubs and zones. Co-authored recommendations for equitable, transit-supported evacuations." },
        results: {
          t: "Built an evacuation-dashboard prototype that centralizes project findings and emergency resources.",
          c: "Co-authored recommendations for equitable, transit-supported evacuations. [PLACEHOLDER: key equity-gap finding, if you want to state one]" },
        figure: "[PLACEHOLDER: hub and service-zone map, or dashboard screenshot]",
        voice: "[PLACEHOLDER: community voice or photo, only with permission]" },
      { sheet: "C-03", title: "Indirect Photodegradation of Pesticides in Water",
        sub: "NYU Silverman Laboratory · [VERIFY DATES]",
        tools: ["Model photosensitizers", "Data analysis", "Analytical tools"],
        problem: {
          t: "Current models need better predictive capability for how pesticides break down in water through indirect photodegradation.",
          c: "Pesticides in water matter most to the people living and farming near them." },
        method: {
          t: "Ran experiments with model photosensitizers under a PhD student. Analyzed data with analytical tools to understand photodegradation.",
          c: "Connected experimental findings to practical questions about environmental contamination." },
        results: {
          t: "Worked to improve model predictions. Presented at a symposium. [PLACEHOLDER: add a result if you have one]",
          c: "Learned the applications are broader than I expected, and especially relevant for farming communities." },
        figure: "[PLACEHOLDER: symposium poster or plot]",
        voice: "[PLACEHOLDER: optional photo]" },
      { sheet: "C-04", title: "Soil Mechanics Laboratory Image Analysis",
        sub: "Research Assistant · [VERIFY DATES]",
        tools: ["PIVview"],
        problem: {
          t: "Model results need verified data before anyone can trust them.",
          c: "[PLACEHOLDER: why this matters for people living on or near the ground being studied]" },
        method: {
          t: "Worked with Ph.D. researchers to verify data accuracy and analyze model images in PIVview.",
          c: "[PLACEHOLDER]" },
        results: {
          t: "Supported reliable results and reporting.",
          c: "[PLACEHOLDER]" },
        figure: "[PLACEHOLDER: PIV output figure, if shareable]",
        voice: "[PLACEHOLDER]" }
    ]
  },

  leadership: {
    title: "Making room for others.",
    items: [
      { name: "NYWEA@NYU Student Chapter",
        when: "Co-President (2026) · Treasurer (2025) · Member (since 2022)",
        t: ["Organized employer panels, water treatment plant tours, hikes, and technical talks on environmental engineering.",
            "As treasurer, managed chapter budgeting to increase environmental opportunities within NYU."],
        c: ["Built a space where students can meet people working in water and environmental fields."] },
      { name: "Opportunity Programs (OP) at NYU", when: "[PLACEHOLDER: role and dates]",
        t: ["Community-building and mentoring. [PLACEHOLDER: details]"],
        c: ["Community-building and mentoring. [PLACEHOLDER: a sentence on why it matters to me]"] },
      { name: "Undergraduate Academics (UGA) programming", when: "Aug 2024 – Present",
        t: ["Events and programming for GLASS, NextGenPhD, and the Pre-Health Community."],
        c: ["Logistics so students can focus on the experience."] },
      { name: "NYU Center for K12 STEM Education", when: "June 2023 – Aug 2023",
        t: ["Co-taught 20 middle school students in the Science of Smart Cities Program."],
        c: ["Built a model smart city with students."] },
      { name: "Makmei Children's Home, Volunteer, Nairobi, Kenya", when: "Aug 2025",
        t: ["Prepared and painted walls, adapting techniques to local materials and construction conditions: sanding, undercoating, skimming, and base-coat application."],
        c: ["Working with what was locally available, and with the people who'd use the space."] }
    ]
  },

  glass: {
    title: "GLASS: where I learned to look wider.",
    when: "NYU Global Leaders and Scholars in STEM · Sept 2023 – Aug 2025",
    stats: [
      { n: "350+", l: "eligible applicants. I was chosen." },
      { n: "3.5+", l: "GPA among entry requirements" },
      { n: "$10,000", l: "awarded annually to work through the five GLASS windows, such as Global Competency" }
    ],
    t: "[PLACEHOLDER: one or two specifics, such as a window you completed or a project.]",
    c: "[PLACEHOLDER: how GLASS shaped your global and community perspective. Your Abu Dhabi semester could connect here.]"
  },

  skills: {
    title: "What I work with.",
    groups: [
      { name: "Design and analysis", items: ["AutoCAD", "Excel (cut-and-fill, interpolation)", "Site and stormwater planning", "Transportation demand analysis"] },
      { name: "Lab and research", items: ["Laboratory experimentation", "Data analysis", "PIVview"] },
      { name: "People and programs", items: ["Event logistics", "Budgeting", "Teaching and curriculum design"] },
      { name: "To add", items: ["[PLACEHOLDER: Civil 3D, GIS, Python, HEC-RAS, ASTM/ACI/AISC]"] }
    ]
  },

  resumeTitle: "The short version.",
  contact: { title: "Let's talk.", line: "If you're working on resilient, community-centered engineering, I'd like to hear about it." },
  foot: "© Aysha Naveed · Built by hand with HTML, CSS, and JS."
};

/* ===================== Helpers ===================== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Marks [PLACEHOLDER] / [VERIFY ...] so you can spot them easily
const mark = s => esc(s).replace(/\[(PLACEHOLDER|VERIFY)[^\]]*\]/g, m => `<span class="ph">${m}</span>`);
// Renders both lens versions of a text
const dual = (t, c, tag = "span") => `<${tag} class="lens-t">${mark(t)}</${tag}><${tag} class="lens-c">${mark(c)}</${tag}>`;
const list = arr => `<ul>${arr.map(x => `<li>${mark(x)}</li>`).join("")}</ul>`;
const setHTML = (id, html) => { $("#" + id).innerHTML = html; };

/* ===================== Render ===================== */
function render() {
  $("#heroName").textContent = SITE.name;
  setHTML("heroLine", dual(SITE.heroLine.t, SITE.heroLine.c));
  $("#heroResume").href = SITE.resumeFile;

  // Why
  setHTML("whyTitle", dual(SITE.why.title.t, SITE.why.title.c));
  const paras = a => a.map(p => `<p>${mark(p)}</p>`).join("");
  setHTML("whyStory", `<div class="lens-t">${paras(SITE.why.story.t)}</div><div class="lens-c">${paras(SITE.why.story.c)}</div>`);
  setHTML("whyPath", `<h3 class="tag"><span class="lens-t">My path</span><span class="lens-c">What I'm working toward</span></h3>
    <div class="lens-t">${paras(SITE.why.path.t)}</div><div class="lens-c">${paras(SITE.why.path.c)}</div>`);
  setHTML("thesis", mark(SITE.why.thesis));

  // Focus
  $("#focusTitle").textContent = SITE.focus.title;
  $("#focusIntro").textContent = SITE.focus.intro;
  setHTML("focusGrid", SITE.focus.items.map(i =>
    `<article class="card rv"><h3>${esc(i.name)}</h3><p>${dual(i.t, i.c)}</p></article>`).join(""));

  // Education
  $("#eduTitle").textContent = SITE.education.title;
  setHTML("eduList", SITE.education.items.map(i =>
    `<li class="rv"><p class="mono meta">${esc(i.when)}</p><h3>${esc(i.name)}</h3><p>${dual(i.t, i.c)}</p></li>`).join(""));

  // Experience
  $("#expTitle").textContent = SITE.experience.title;
  setHTML("expList", SITE.experience.items.map(i =>
    `<article class="card rv"><p class="mono meta">${mark(i.dates)}</p><h3>${esc(i.role)}</h3>
     <div class="lens-t">${list(i.t)}</div><div class="lens-c">${list(i.c)}</div></article>`).join(""));

  // Projects
  $("#projTitle").textContent = SITE.projects.title;
  $("#projIntro").textContent = SITE.projects.intro;
  setHTML("track", SITE.projects.items.map(p => `
    <article class="pcard" aria-label="${esc(p.title)}">
      <header><p class="mono meta">Sheet ${esc(p.sheet)}</p><h3>${esc(p.title)}</h3><p class="mono meta">${mark(p.sub)}</p></header>
      <div class="body">
        <div><h4>${"Problem"}</h4><p>${dual(p.problem.t, p.problem.c)}</p></div>
        <div><h4>My method</h4><p>${dual(p.method.t, p.method.c)}</p></div>
        <div><h4>Tools</h4><ul class="chips">${p.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
        <div><h4>Results</h4><p>${dual(p.results.t, p.results.c)}</p></div>
        <div class="fig" role="img" aria-label="Figure placeholder">${mark(p.figure)}</div>
        <p class="voice lens-c">${mark(p.voice)}</p>
      </div>
    </article>`).join(""));

  // Leadership
  $("#leadTitle").textContent = SITE.leadership.title;
  setHTML("leadList", SITE.leadership.items.map(i =>
    `<article class="card rv"><p class="mono meta">${mark(i.when)}</p><h3>${esc(i.name)}</h3>
     <div class="lens-t">${list(i.t)}</div><div class="lens-c">${list(i.c)}</div></article>`).join(""));

  // GLASS
  const g = SITE.glass;
  $("#glassTitle").textContent = g.title;
  setHTML("glassBody",
    `<div><p class="mono">${esc(g.when)}</p><p>${dual(g.t, g.c)}</p></div>
     <div>${g.stats.map(s => `<div class="stat" style="margin-bottom:12px"><strong>${esc(s.n)}</strong>${esc(s.l)}</div>`).join("")}</div>`);

  // Skills
  $("#skillsTitle").textContent = SITE.skills.title;
  setHTML("skillsGrid", SITE.skills.groups.map(gr =>
    `<article class="card rv"><h3>${esc(gr.name)}</h3><ul class="chips">${gr.items.map(i => `<li>${mark(i)}</li>`).join("")}</ul></article>`).join(""));

  // Resume + Contact + footer
  $("#resumeTitle").textContent = SITE.resumeTitle;
  $("#contactTitle").textContent = SITE.contact.title;
  $("#contactLine").textContent = SITE.contact.line;
  const li = SITE.linkedin.startsWith("http")
    ? `<a class="btn ghost" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`
    : `<span class="btn ghost ph">LinkedIn: ${esc(SITE.linkedin)}</span>`;
  setHTML("contactLinks", `<a class="btn" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>${li}`);
  $("#footText").textContent = SITE.foot;

  
}

/* ===================== Nav (rebuilds per lens) ===================== */
function buildNav() {
  const lens = document.documentElement.dataset.lens;
  const secs = [...document.querySelectorAll("main section[data-nav]")]
    .filter(s => !s.dataset.only || s.dataset.only === lens);
  setHTML("nav", secs.map(s => `<a href="#${s.id}">${s.dataset.nav}</a>`).join(""));
}

/* ===================== Lens toggle ===================== */
function initLens() {
  const root = document.documentElement, btn = $("#lensToggle"), state = $("#lensState");
  const apply = lens => {
    root.dataset.lens = lens;
    btn.setAttribute("aria-checked", lens === "community");
    state.textContent = lens === "community" ? "Community lens on" : "Technical lens on";
    try { localStorage.setItem("lens", lens); } catch (e) {}
    buildNav();
  };
  let saved = "technical";
  try { saved = localStorage.getItem("lens") || "technical"; } catch (e) {}
  apply(saved);
  btn.addEventListener("click", () => apply(root.dataset.lens === "technical" ? "community" : "technical"));
}

/* ===================== Scroll effects ===================== */
function initScroll() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll(".rv, .hydro").forEach(el => io.observe(el));

  // Decorative gauge. The "ft" reading is not data.
  const fill = $("#gaugeFill"), read = $("#gaugeRead");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    fill.style.height = (p * 100).toFixed(1) + "%";
    read.textContent = (p * 12).toFixed(1) + " ft";
    const y = scrollY + 120;
    document.querySelectorAll("#nav a").forEach(a => {
      const s = $(a.getAttribute("href"));
      a.classList.toggle("on", s.offsetTop <= y && s.offsetTop + s.offsetHeight > y);
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ===================== Carousel ===================== */
function initCarousel() {
  const track = $("#track"), cards = [...track.children], count = $("#count");
  let idx = 0;
  const go = i => {
    idx = Math.max(0, Math.min(cards.length - 1, i));
    const c = cards[idx];
    track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.clientWidth) / 2, behavior: "smooth" });
  };
  $("#prev").addEventListener("click", () => go(idx - 1));
  $("#next").addEventListener("click", () => go(idx + 1));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  });
  track.addEventListener("scroll", () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, d = Infinity;
    cards.forEach((c, i) => { const dd = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid); if (dd < d) { d = dd; best = i; } });
    idx = best;
    count.textContent = `${idx + 1} / ${cards.length}`;
  }, { passive: true });
  count.textContent = `1 / ${cards.length}`;
}


render();
initLens();
initCarousel();
initScroll();
