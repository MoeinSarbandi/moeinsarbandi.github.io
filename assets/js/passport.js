// Research passport for the gallery page. No dependencies.
// To add a trip: append one entry to TRIPS. Its `id` is the event id in _data/gallery.yml (or "" if there is none).
// The text here is English. The French page uses the same script, with its text from _data/passport_fr.yml.
(() => {
  const root = document.getElementById("passport");
  if (!root) return;
  const base = root.dataset.images || "";
  const gallery = root.dataset.gallery || "";
  // French page only: tr() gives the French version of a text, or the text itself if there is none ({n} is any number).
  const french = document.getElementById("passport-text");
  const words = (french && JSON.parse(french.textContent)) || {};
  const tr = (s) => {
    const n = String(s).match(/\d+/g) || [];
    const q = words[s] || words[String(s).replace(/\d+/g, "{n}")];
    // Plain text only: remove what could start a tag or end an attribute, because the text is written into the page as HTML
    return q ? q.replace(/[<>"]/g, "").replace(/\{n\}/g, () => n.shift()) : s;
  };
  const W = 420;
  const H = 596;
  const INK = { conference: "#1b4790", visit: "#a62d1c", workshop: "#5d3587", talk: "#08614f", course: "#85540a", seminar: "#22566b" };

  // kind, label, city, country, event, short event, dates, short date, role, detail, scene, gallery id, photo
  const TRIPS = [
    [
      "workshop",
      "Network meeting",
      "Cottbus",
      "Germany",
      "DENSE Welcome Meeting",
      "DENSE",
      "2025",
      "2025",
      "Doctoral researcher",
      "Topics and work packages, at BTU and Fraunhofer IEG.",
      "library",
      "dense-welcome-cottbus",
      "2025-dense-cottbus/campus.webp",
    ],
    [
      "visit",
      "Research visit",
      "Cottbus",
      "Germany",
      "Secondment at BTU",
      "BTU",
      "April to May 2025",
      "APR to MAY 2025",
      "Visiting doctoral researcher",
      "Data-driven control, with Prof. J. Schiffer and Dr. J. E. Machado.",
      "pyramid",
      "btu-secondment",
      "2026-btu-cottbus/campus.webp",
    ],
    [
      "conference",
      "Conference",
      "Nantes",
      "France",
      "Wind Energy Science Conference",
      "WESC 2025",
      "24 to 27 June 2025",
      "24-27 JUN 2025",
      "Organizer and presenter",
      "Talk on robust adaptive super-twisting control.",
      "crane",
      "wesc-nantes",
      "2025-wesc-nantes/wesc.webp",
    ],
    [
      "workshop",
      "Workshop",
      "Genk",
      "Belgium",
      "DENSE Workshop and DHC Symposium",
      "DENSE + DHC",
      "7 to 10 September 2025",
      "7-10 SEP 2025",
      "Presenter",
      "At EnergyVille, with the 19th DHC Symposium.",
      "mine",
      "dense-genk",
      "2025-dense-genk/workshop.webp",
    ],
    [
      "talk",
      "Invited talk",
      "Toulouse",
      "France",
      "GDR MACS Workshop on Data-Driven Control",
      "GDR MACS",
      "30 Sep to 1 Oct 2025",
      "SEP 2025",
      "Invited speaker",
      "Data-based sliding-mode control, at ENSEEIHT.",
      "bridge",
      "gdr-macs-toulouse",
      "2025-gdr-macs-toulouse/toulouse.webp",
    ],
    [
      "conference",
      "Scientific meeting",
      "Marseille",
      "France",
      "Journées Scientifiques de l’Éolien",
      "JSE 2026",
      "5 to 6 February 2026",
      "5-6 FEB 2026",
      "Presenter",
      "Talk on wind speed estimation with sliding modes.",
      "sail",
      "jse-marseille",
      "2026-jse-marseille/presentation.webp",
    ],
    [
      "talk",
      "Lecture",
      "Nantes",
      "France",
      "EU-CORE Winter School",
      "EU-CORE",
      "February 2026",
      "FEB 2026",
      "Lecturer",
      "Data-based control applied to wind turbines.",
      "castle",
      "",
      "",
    ],
    [
      "course",
      "Advanced course",
      "Paris-Saclay",
      "France",
      "Nonlinear and Data-Driven MPC",
      "EECI",
      "9 to 12 March 2026",
      "9-12 MAR 2026",
      "Participant",
      "By Prof. F. Allgöwer and Prof. M. A. Müller.",
      "tower",
      "eeci-paris-saclay",
      "2026-eeci-paris-saclay/course.webp",
    ],
    [
      "workshop",
      "Workshop",
      "Manchester",
      "UK",
      "First DENSE Thematic Workshop",
      "DENSE",
      "April 2026",
      "APR 2026",
      "Presenter",
      "Six-month progress, at The University of Manchester.",
      "bee",
      "dense-manchester",
      "2026-dense-manchester/group-day.webp",
    ],
    [
      "conference",
      "Conference",
      "Bruges",
      "Belgium",
      "TORQUE 2026",
      "TORQUE 2026",
      "2 to 5 June 2026",
      "2-5 JUN 2026",
      "Presenter",
      "Talk on CLF-QP control with adaptive super-twisting.",
      "gables",
      "torque-bruges",
      "2026-torque-bruges/presentation-2.webp",
    ],
    [
      "conference",
      "Conference",
      "Busan",
      "Republic of Korea",
      "23rd IFAC World Congress",
      "IFAC 2026",
      "23 to 28 August 2026",
      "23-28 AUG 2026",
      "Presenter and reviewer",
      "Talk on robust control with a new wind speed observer.",
      "harbour",
      "ifac-busan",
      "2026-ifac-busan/presentation.webp",
    ],
    [
      "seminar",
      "Seminar",
      "Nantes",
      "France",
      "Journée CODEx",
      "CODEx",
      "11 September 2026",
      "11 SEP 2026",
      "Speaker",
      "Data-based sliding-mode control, from estimation to design.",
      "board",
      "",
      "",
    ],
    [
      "workshop",
      "Workshop and training",
      "Berlin",
      "Germany",
      "ENERTRAG Blocker Workshop",
      "ENERTRAG",
      "30 Sep to 2 Oct 2026",
      "SEP to OCT 2026",
      "Participant",
      "F# training and visits to hydrogen and battery sites.",
      "berlin",
      "blocker-workshop-berlin",
      "2026-enertrag-berlin/site-visit.webp",
    ],
    [
      "conference",
      "Conference",
      "Paphos",
      "Cyprus",
      "MEDPOWER 2026",
      "MEDPOWER",
      "4 November 2026",
      "4 NOV 2026",
      "Presenter",
      "DENSE special session, on grid-connected floating turbines.",
      "temple",
      "cyprus-research-visit-2026",
      "2026-cyprus-research-visit/01-medpower-dense-special-session.jpg",
    ],
    [
      "visit",
      "Research visit",
      "Limassol",
      "Cyprus",
      "Secondment at CUT",
      "CUT",
      "November 2026",
      "NOV 2026",
      "Visiting doctoral researcher",
      "Cyprus University of Technology, with Prof. P. Aristidou.",
      "palms",
      "cyprus-research-visit-2026",
      "2026-cyprus-research-visit/06-limassol-waterfront.jpg",
    ],
  ].map((t) => t.map(tr));

  // Linocut scenes: p = paper fill, i = ink fill, l = paper line, k = ink line. Ground line is y = 30.
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const p = (d) => `<path class="p" d="${d}"/>`;
  const i = (d) => `<path class="i" d="${d}"/>`;
  const l = (d, w = 1.6) => `<path class="l" stroke-width="${w}" d="${d}"/>`;
  const k = (d, w = 1.3) => `<path class="k" stroke-width="${w}" d="${d}"/>`;
  const waves = (y, n = 3) => many(n, (r) => l(`M${-64 + r * 5} ${y + r * 5}${"q5 -4 10 0t10 0".repeat(7)}`, 1.4));
  const sun = (x, y, r) => `<circle class="p" cx="${x}" cy="${y}" r="${r}"/>`;
  const SCENE = {
    library: () =>
      sun(34, -36, 5) +
      p("M-40 24V-10Q-40-26-23-26Q-9-26-3-19Q6-10 15-20Q25-31 36-22Q42-17 42-8V24Z") +
      many(6, (r) => k(`M-41 ${-14 + r * 7}Q-22 ${-20 + r * 7}-3 ${-12 + r * 7}T43 ${-14 + r * 7}`)) +
      i("M-58 24q6-14 12 0zM-46 24q5-11 10 0zM36 24q6-13 12 0z") +
      l("M-64 24H64", 2),
    pyramid: () =>
      sun(34, -34, 7) +
      p("M-42 14L-4-30L10 14Z") +
      l("M-4-30L40 14H10") +
      many(7, (r) => l(`M${-1 + r * 5.6} ${-22 + r * 5.6}L${10.5 + r * 0.3} ${14 - 0}`, 1)) +
      p("M-60 14q7-12 14 0zM42 14q7-13 15 0z") +
      waves(20),
    crane: () =>
      p("M-44-20H42V-11H-44ZM-9-11H9V20H-9ZM-6-20L1-38L8-20Z") +
      k("M-44-11L-35-20L-26-11L-17-20L-8-11M8-11L17-20L26-11L35-20L42-13M-9 20L9 4L-9-11M9 20L-9 4L9-11") +
      l("M1-38L-42-20M1-38L40-20M-32-11V2M-36 2H-28V8H-36Z") +
      p("M16 12H60L54 20H20ZM28 4H44V12H28Z") +
      waves(24, 2),
    mine: () =>
      l("M-6-24L-20 24M6-24L20 24M-10-8H10M-14 6H14M-17 16H17M-10-8L14 6M10-8L-14 6M8-20L46 24", 3.2) +
      p("M-11-26H11V-21H-11ZM-14-42L0-48L14-42V-39H-14Z") +
      `<circle class="l" cx="-6" cy="-33" r="6" stroke-width="2.6"/><circle class="l" cx="7" cy="-33" r="6" stroke-width="2.6"/>` +
      p("M-60 4H-30V24H-60Z") +
      k("M-54 10V18M-48 10V18M-42 10V18M-36 10V18", 2.6) +
      l("M-64 25H64", 2.4),
    bridge: () =>
      sun(32, -34, 8) +
      p("M-64-4Q0-22 64-4V20H-64Z") +
      i("M-48 20V10a11 13 0 0 1 22 0V20ZM-15 20V5a15 17 0 0 1 30 0V20ZM26 20V10a11 13 0 0 1 22 0V20Z") +
      `<circle class="i" cx="-20.5" cy="-1" r="3.6"/><circle class="i" cx="20.5" cy="-1" r="3.6"/>` +
      k("M-64 0Q0-18 64 0") +
      waves(25, 2),
    sail: () =>
      sun(-34, -36, 6) +
      p("M-8 18Q10-2 25-6Q44 0 62 18ZM15-18H34V-5H15ZM19-36H27V-18H19ZM21.5-44H24.500V-36H21.500Z") +
      k("M19-31H27M19-26H27M19-21H27M4 12Q18 2 27 0M30 12Q36 6 44 8") +
      p("M-34 12V-24L-14 12ZM-37 12V-14L-52 12ZM-56 15H-12L-19 23H-48Z") +
      waves(27, 1) +
      l("M-10 20H62", 1.6),
    castle: () =>
      p("M-46-8H-20V24H-46ZM20-8H46V24H20ZM-20 2H20V24H-20ZM-49-10L-33-36L-17-10ZM17-10L33-36L49-10Z") +
      p("M-20-3H-14V2H-20ZM-8-3H-2V2H-8ZM3-3H9V2H3ZM14-3H20V2H14Z") +
      i("M-7 24V14a7 8 0 0 1 14 0V24ZM-35-2H-31V6H-35ZM31-2H35V6H31Z") +
      k("M-46 12H-20M20 12H46") +
      l("M-64 25H64M-33-36V-44L-24-41L-33-38M33-36V-44L42-41L33-38", 1.8),
    tower: () =>
      sun(-32, -34, 6) +
      p("M-24 24Q-7 0-2.5-44H2.500Q7 0 24 24H13Q9 11 0 11T-13 24ZM-1-50H1V-44H-1Z") +
      k("M-13 2H13M-8-13H8M-10 2L7-13M10 2L-7-13M-5-13L3-30M5-13L-3-30", 1.5) +
      p("M-62 24q9-16 18 0zM-46 24q7-11 14 0zM34 24q8-14 16 0zM48 24q8-18 16 0z") +
      l("M-64 25H64", 2.2),
    bee: () =>
      many(5, (r) => many(3, (c) => l(`M${-50 + r * 25} ${-52 + c * 29 + (r % 2) * 14.5}l8.3-14.500h-16.600l-8.3 14.500l8.3 14.500h16.600z`, 0.9))) +
      `<g transform="translate(0 -8)"><ellipse class="i" rx="42" ry="33"/><path class="p" d="M-6-8Q-40-30-39-9Q-37 9-8 2ZM6-8Q40-30 39-9Q37 9 8 2Z"/><ellipse class="p" cy="6" rx="12" ry="21"/><circle class="p" cy="-19" r="8"/>${k("M-11 0H11M-12 7H12M-10 14H10", 3.6)}${k("M-30-14Q-20-10-9-4M30-14Q20-10 9-4")}${l("M-4-26Q-6-33-12-33M4-26Q6-33 12-33", 1.8)}</g>`,
    gables: () =>
      p("M-9-22H9V20H-9ZM-6-36H6V-22H-6ZM-3-46L0-52L3-46V-36H-3Z") +
      p(
        "M-58 20V0H-53V-7H-48V-14H-38V-7H-33V0H-28V20ZM-30 20V-6H-25V-13H-20V-20H-10V-13H-5V-6H0V20ZM8 20V-2H13V-9H18V-16H28V-9H33V-2H38V20ZM36 20V4H41V-3H46V-10H54V-3H59V4H64V20Z"
      ) +
      i(
        "M-47-4H-39V3H-47ZM-52 8H-46V20H-52ZM-40 8H-34V14H-40ZM-19-10H-11V-2H-19ZM-24 4H-18V20H-24ZM-12 4H-6V11H-12ZM19-6H27V2H19ZM13 7H19V20H13ZM26 7H32V13H26ZM47 1H53V8H47ZM42 11H48V20H42ZM-2-32H2V-26H-2Z"
      ) +
      k("M-29 20V0M37 20V4") +
      waves(25, 2),
    harbour: () =>
      l("M-64 6L-44-14L-30-2L-8-26L12-4L30-18L64 8", 1.2) +
      p("M-30-40H-25V18H-30ZM25-40H30V18H25ZM-64 2H64V7H-64Z") +
      p("M-30-30H-25V-26H-30Z") +
      l("M-64-2Q-40-8-27.5-38Q0 14 27.5-38Q40-8 64-2", 2.2) +
      many(9, (r) => l(`M${-20 + r * 5} ${[-22, -14, -8.5, -5.5, -4.5, -5.5, -8.5, -14, -22][r]}V2`, 1)) +
      l("M-40-13V2M-50-5V2M40-13V2M50-5V2", 1) +
      i("M-12 7H12V9H-12Z") +
      waves(18),
    berlin: () =>
      sun(-34, -34, 6) +
      p("M-3 24L-1.5-28H1.500L3 24ZM-1-52H1V-36H-1Z") +
      `<circle class="p" cy="-30" r="8.5"/>` +
      k("M-8.5-30H8.500M-7-26.500H7") +
      p("M-60 24V4H-44V24ZM-42 24V-6H-28V24ZM-26 24V10H-10V24ZM12 24V-2H24V24ZM26 24V8H42V24ZM44 24V-10H56V24Z") +
      i(
        "M-39-2H-36V2H-39ZM-34-2H-31V2H-34ZM-39 6H-36V10H-39ZM-34 6H-31V10H-34ZM15 3H21V6H15ZM15 10H21V13H15ZM47-5H53V-2H47ZM47 3H53V6H47ZM-56 9H-48V12H-56ZM30 13H38V16H30Z"
      ) +
      l("M-64 25H64", 2.2),
    board: () =>
      p("M-48-42H48V8H-48Z") +
      k("M-40-17H40M0-38V4", 1.2) +
      k("M32-34C-20-44-44-14-18 0C6 10 24-10 8-22C-4-30-14-20-6-14C-1-11 3-14 0-17", 2.4) +
      `<circle class="i" cx="32" cy="-34" r="2.8"/>` +
      p("M-44 30a9 9 0 0 1 18 0ZM-15 30a9 9 0 0 1 18 0ZM14 30a9 9 0 0 1 18 0Z") +
      `<circle class="p" cx="-35" cy="16" r="5"/><circle class="p" cx="-6" cy="16" r="5"/><circle class="p" cx="23" cy="16" r="5"/>`,
    temple: () =>
      `<circle class="p" cx="30" cy="-30" r="9"/>` +
      p("M-44-14L-4-36L36-14ZM-42-12H34V-7H-42ZM-46 18H38V24H-46Z") +
      p("M-38-7H-30V18H-38ZM-24-7H-16V18H-24ZM-10-7H-2V18H-10ZM4-7H12V18H4ZM18-7H26V6L18 10Z") +
      k("M-34-5V16M-20-5V16M-6-5V16M8-5V16M22-5V6M-26-17H18", 1.1) +
      p("M42 24V8H50V24ZM40 8H52V4H40Z") +
      l("M-64 25H64", 2),
    palms: () =>
      sun(2, 2, 14) +
      i("M-64 8H64V40H-64Z") +
      l("M-14 13H18M-10 18H14M-20 23H22", 1.8) +
      p("M-36 30Q-33 0-30-22L-27-22Q-29 2-30 30ZM36 30Q36 2 30-16L33-17Q40 4 42 30Z") +
      l(
        "M-28-23Q-44-34-52-20M-28-23Q-42-24-46-10M-28-23Q-14-36-4-24M-28-23Q-16-24-12-10M-28-23Q-30-38-20-44M31-17Q16-28 10-14M31-17Q20-16 18-4M31-17Q44-30 54-18M31-17Q44-18 48-4M31-17Q30-32 40-38",
        3.2
      ) +
      l("M-64 30H64", 2),
  };

  let seed = 11;
  let uid = 0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const txt = (x, y, size, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.a || "middle"}" font-weight="${o.w || 600}" ${o.s ? `letter-spacing="${o.s}"` : ""} fill="${o.f || "currentColor"}" ${o.fit ? `textLength="${o.fit}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(s)}</text>`;
  const PAPER = "var(--paper)";
  const RED = "#c0271a";
  const scene = (name, clip, tf) => {
    const id = `pp-c${uid++}`;
    return `<clipPath id="${id}">${clip}</clipPath><g clip-path="url(#${id})"><g fill="currentColor">${clip}</g><g class="sky">${many(12, (r) => `<path d="M-110 ${-90 + r * 6.5}H110"/>`)}</g><g transform="${tf}">${SCENE[name]()}</g></g>`;
  };
  const wear = (w, h) =>
    `<g fill="${PAPER}">${many(70, () => `<circle cx="${((rnd() - 0.5) * w).toFixed(1)}" cy="${((rnd() - 0.5) * h).toFixed(1)}" r="${(0.3 + rnd() * rnd() * 1.5).toFixed(2)}"/>`)}</g>`;
  const wavy = (r, n, d) => {
    let s = "";
    for (let t = 0; t <= n * 10; t++) {
      const a = (t / (n * 10)) * 2 * Math.PI;
      const q = r + d * Math.cos(n * a);
      s += `${t ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`;
    }
    return `${s}Z`;
  };
  const star = (x, y, r) =>
    `<path fill="currentColor" d="M${many(10, (t) => `${t ? "L" : ""}${(x + (t % 2 ? r * 0.42 : r) * Math.sin((t * Math.PI) / 5)).toFixed(1)} ${(y - (t % 2 ? r * 0.42 : r) * Math.cos((t * Math.PI) / 5)).toFixed(1)}`)}Z"/>`;

  function medal(t, seal) {
    const id = `pp-a${uid++}`;
    const rim = seal
      ? `<path d="${wavy(91, 30, 3)}" stroke-width="2.8"/><circle r="84" stroke-width="1"/>`
      : `<circle r="93" stroke-width="3"/><circle r="87.5" stroke-width="4" stroke-dasharray="1.4 3.1"/><circle r="83" stroke-width="1"/>`;
    return (
      `<g fill="none" stroke="currentColor">${rim}<circle r="56" stroke-width="1.2"/></g>` +
      `<path id="${id}" d="M-63 0A63 63 0 0 1 63 0" fill="none"/><path id="${id}b" d="M-76.5 0A76.5 76.5 0 0 0 76.5 0" fill="none"/>` +
      `<text font-size="23" font-weight="700" letter-spacing="2" text-anchor="middle" fill="currentColor"><textPath href="#${id}" startOffset="50%">${esc(t[2].toUpperCase())}</textPath></text>` +
      `<text font-size="15.5" font-weight="600" letter-spacing="1.6" text-anchor="middle" fill="currentColor"><textPath href="#${id}b" startOffset="50%">${esc(t[1].toUpperCase())}</textPath></text>` +
      (seal
        ? star(-70, 3, 5.5) + star(70, 3, 5.5)
        : `<circle cx="-70" cy="3" r="3" fill="currentColor"/><circle cx="70" cy="3" r="3" fill="currentColor"/>`) +
      scene(t[10], '<circle r="52"/>', "translate(0 -17) scale(.84)") +
      `<path d="M-60 6H60V24H-60Z" fill="${PAPER}" stroke="currentColor" stroke-width="1.6"/>${txt(0, 20.5, 16, t[5], { w: 700, s: 0.6 })}` +
      txt(0, 37.5, 12, t[7], { f: PAPER, s: 0.2, fit: t[7].length > 14 ? 69 : 0 })
    );
  }
  function visa(t) {
    const long = t[1].length > 16;
    return (
      `<g fill="none" stroke="currentColor"><rect x="-99" y="-74" width="198" height="148" rx="7" stroke-width="3"/><rect x="-93.5" y="-68.5" width="187" height="137" rx="3" stroke-width="1"/></g>` +
      `<path d="M-93-68H93V-44H-93Z" fill="currentColor"/>${txt(-84, -50.5, 17, t[1].toUpperCase(), { a: "start", w: 700, s: long ? 0 : 1.8, fit: long ? 156 : 0, f: PAPER })}${star(82, -56, 6).replace("currentColor", PAPER)}` +
      scene(t[10], '<rect x="-86" y="-36" width="76" height="76"/>', "translate(-48 5) scale(.8)") +
      txt(-1, -13, 26, t[2], { a: "start", w: 700 }) +
      txt(0, 4, 13.5, t[3], { a: "start", w: 500 }) +
      `<path d="M0 11H86" stroke="currentColor"/>` +
      txt(0, 30, 21, t[5], { a: "start", w: 700, s: 1 }) +
      `<path d="M-86 47H86" stroke="currentColor" stroke-dasharray="1.5 3"/>` +
      txt(-86, 62, 14.5, t[7], { a: "start", w: 700, f: RED, s: 0.8 }) +
      `<g fill="currentColor">${many(16, (r) => `<rect x="${32 + r * 3.4}" y="52" width="${[1, 2.2, 1.4][(r * 7) % 3]}" height="11"/>`)}</g>`
    );
  }
  function panel(t, shape) {
    const out = {
      workshop: ["M-62-84H62L94-48V48L62 84H-62L-94 48V-48Z", "M-59.5-78H59.500L88-46V46L59.5 78H-59.500L-88 46V-46Z", "M-57-73H57L83-44V8H-83V-44Z"],
      course: [
        "M-72-86H72A16 16 0 0 0 88-70V70A16 16 0 0 0 72 86H-72A16 16 0 0 0-88 70V-70A16 16 0 0 0-72-86Z",
        "M-68-80H68A17 17 0 0 0 82-66V66A17 17 0 0 0 68 80H-68A17 17 0 0 0-82 66V-66A17 17 0 0 0-68-80Z",
        "M-64-75H64A18 18 0 0 0 77-62V8H-77V-62A18 18 0 0 0-64-75Z",
      ],
      seminar: ["M-84 86V-20A84 72 0 0 1 84-20V86Z", "M-78 80V-20A78 66 0 0 1 78-20V80Z", "M-73 8V-20A73 61 0 0 1 73-20V8Z"],
    }[shape];
    const w = shape === "workshop" ? 128 : 150;
    const fit = t[1].length > 16 ? w - 6 : 0;
    return (
      `<g fill="none" stroke="currentColor"><path d="${out[0]}" stroke-width="3" stroke-linejoin="round"/><path d="${out[1]}" stroke-width="1"/></g>` +
      scene(t[10], `<path d="${out[2]}"/>`, "translate(0 -27) scale(1.14)") +
      `<path d="M${-w / 2}-1H${w / 2}V18H${-w / 2}Z" fill="${PAPER}" stroke="currentColor" stroke-width="1.6"/>${txt(0, 13.5, 14.5, t[1].toUpperCase(), { w: 700, s: fit ? 0 : 1.8, fit })}` +
      txt(0, 43, 27, t[2], { w: 700, s: 0.5 }) +
      txt(0, 58, 13.5, t[5], { w: 600, s: 0.6 }) +
      txt(0, 73, 13, t[7], { w: 700, f: RED, s: 0.5 })
    );
  }
  const draw = (t) => (t[0] === "conference" ? medal(t) : t[0] === "talk" ? medal(t, true) : t[0] === "visit" ? visa(t) : panel(t, t[0]));
  const TILT = [-5, 4, 6, -4, -7, 5, -4, 4, -5, 6, -6, 3, -4, 5, -3];
  // Stamp centres and size for a page with 2, 3, 4 or 5 stamps
  const SPOTS = {
    2: [1, [298, 158], [124, 294]],
    3: [1, [118, 152], [298, 296], [122, 446]],
    4: [0.94, [114, 146], [304, 214], [116, 362], [302, 446]],
    5: [0.88, [112, 142], [307, 160], [210, 299], [112, 446], [308, 454]],
  };
  const stamps = (from, to) => {
    const [z, ...at] = SPOTS[to - from];
    return at
      .map(([x, y], q) => {
        const t = TRIPS[from + q];
        const w = 212 * z;
        const h = 200 * z;
        return `<svg class="st" viewBox="-106 -100 212 200" style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;color:${INK[t[0]]}" role="button" tabindex="0" data-trip="${from + q}" aria-label="${esc(`${t[1]}, ${t[2]}, ${t[4]}, ${t[6]}`)}"><g transform="rotate(${TILT[from + q]})"><g class="hit">${draw(t)}${wear(196, 176)}</g></g></svg>`;
      })
      .join("");
  };

  // Security-print style background: fine relief lines with an iris (rainbow) colour change across the page.
  const guil = (cols) => {
    const id = `pp-g${uid++}`;
    let o = "";
    for (let r = 0; r < 78; r++) {
      let s = "";
      for (let x = -6; x <= 426; x += 9) {
        const y = r * 8 - 10 + 9 * Math.sin(x / 61 + r * 0.09) + 5 * Math.sin(x / 23 - r * 0.21) * Math.sin(r * 0.13 + x / 140);
        s += `${s ? "L" : "M"}${x} ${y.toFixed(1)}`;
      }
      o += `<path d="${s}"/>`;
    }
    const micro = `${tr("RESEARCH PASSPORT")}  MOEIN SARBANDI  `.repeat(5);
    return `<svg class="bg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0">${cols.map((c, n) => `<stop offset="${n / (cols.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})" opacity=".13"/><g fill="none" stroke="url(#${id})" stroke-width=".8" opacity=".5">${o}</g><text x="30" y="562" font-size="4.2" letter-spacing=".5" fill="url(#${id})" textLength="360">${micro}</text></svg>`;
  };
  const TINT = {
    teal: ["#c98292", "#7d9fc4", "#6fb09f"],
    coral: ["#d98f7a", "#d8b06a", "#8fb58a"],
    blue: ["#7fa3cf", "#86bdb4", "#c9a0bb"],
    violet: ["#a78bc4", "#d093a8", "#d9ac83"],
    green: ["#83b48d", "#c9b873", "#7fb0b8"],
    slate: ["#8fb0c9", "#b4b9c4", "#d0a89b"],
    grey: ["#b9b3aa", "#a9b6ba", "#b9b3aa"],
  };
  const count = (y) => TRIPS.filter((t) => t[6].includes(y)).length;
  const REVIEWS = { 2024: 8, 2025: 15, 2026: 25 };
  // One year fills one spread: the first half of its stamps on the left page, the rest on the right.
  const year = (y, extra = "") => {
    const a = TRIPS.findIndex((t) => t[6].includes(y));
    const n = count(y);
    const m = a + Math.ceil(n / 2);
    return [
      `<div class="yr">${y}</div>${stamps(a, m)}`,
      `<div class="yr nr">${n} stamps, ${REVIEWS[y]} peer reviews</div>${stamps(m, a + n)}${extra}`,
    ];
  };
  const inner = (h, body) => `<div class="in"><h2>${h}</h2>${body}</div>`;
  const list = (rows, c) => `<div class="tp">${rows.map((r) => `<div style="--q:${c || r[2]}"><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join("")}</div>`;
  const in2025 = TRIPS.filter((t) => t[6].includes("2025"));
  const summary = `<dl class="sum"><div><dt>countries</dt><dd>${new Set(in2025.map((t) => t[3])).size}</dd></div><div><dt>research visit</dt><dd>${in2025.filter((t) => t[0] === "visit").length}</dd></div><div><dt>talks given</dt><dd>${in2025.filter((t) => /presenter|speaker|orateur/i.test(t[8])).length}</dd></div></dl>`;

  const JOURNALS = [
    ["Wind Engineering", 16],
    ["IEEE Transactions on Cybernetics", 7],
    ["ISA Transactions", 7],
    ["Automatica", 2],
    ["Energy", 2],
    ["Scientific Reports", 2],
    ["Int. J. of Machine Learning and Cybernetics", 2],
    ["IEEE Transactions on Power Systems", 1],
    ["IEEE Trans. on Aerospace and Electronic Systems", 1],
    ["Energy Reports", 1],
    ["The Journal of Supercomputing", 1],
    ["Int. J. of Intelligent Robotics and Applications", 1],
  ];

  // Route map: name, x, y, big, label dx, label dy, anchor, detail, trip index
  const STOPS = [
    ["Nantes", 70, 290, 1, 0, 40, "middle", "The PhD starts at École Centrale Nantes."],
    ["Marseille", 235, 170, 0, 0, -22, "middle", "Scientific meeting, February 2026. Wind speed estimation with sliding modes."],
    ["WES paper", 345, 170, 0, 0, -22, "middle", "Journal paper, 2026. Second-order sliding-mode observers, tested in OpenFAST and in a wave tank."],
    ["VSS paper", 490, 170, 0, 0, -22, "middle", "Workshop paper, 2026. Online power coefficient estimation with adaptive observers."],
    ["WESC", 235, 290, 0, 0, 32, "middle", "Conference in Nantes, June 2025. Adaptive super-twisting control above rated wind speed."],
    ["TORQUE, Bruges", 345, 290, 0, 0, 32, "middle", "Conference, June 2026. CLF-based quadratic programming with adaptive super-twisting."],
    ["IFAC, Busan", 610, 290, 1, 0, 40, "middle", "Interchange, August 2026. The observer meets the controller."],
    ["Cottbus", 235, 410, 0, 0, 32, "middle", "Research visit at BTU, April to May 2025. Data-driven control."],
    ["GDR MACS, Toulouse", 345, 410, 0, 0, 32, "middle", "Invited talk, autumn 2025. Data-based sliding-mode control."],
    ["CODEx seminar", 520, 410, 0, 0, 32, "middle", "Seminar in Nantes, September 2026. From estimation to data-driven design."],
    ["MEDPOWER, Paphos", 745, 290, 1, 0, -26, "middle", "Conference, November 2026. Control of grid-connected floating turbines."],
    ["CUT, Limassol", 745, 410, 1, -22, -14, "end", "Research visit, November 2026. Data-driven control for distribution networks."],
    ["Next stop", 745, 492, 0, 0, 30, "middle", "Not decided yet."],
  ].map((t) => t.map(tr));
  const LINES = [
    ["#1d9e75", "Observers", "M70 290L190 170H490L610 290", 9],
    ["#d85a30", "Robust control", "M70 290H745", 11],
    ["#7f77dd", "Data-driven control", "M70 290L190 410H745", 10],
    ["#378add", "Power grid", "M745 290V410", 3],
  ];
  const map = (x) =>
    `<svg class="map" viewBox="${x} 0 420 580" role="group" aria-label="Route map of the PhD, ${x ? "right" : "left"} half">${LINES.map((q) => `<path d="${q[2]}" fill="none" stroke="${q[0]}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}<path d="M745 428V480" stroke="#5b686c" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/>${LINES.map((q) => `<circle class="train" r="6.5" fill="#fff"><animateMotion dur="${q[3]}s" repeatCount="indefinite" path="${q[2]}"/></circle>`).join("")}${STOPS.map((s, n) => (s[1] >= x && s[1] < x + 420 ? `<g class="stop" role="button" tabindex="0" data-stop="${n}"><circle cx="${s[1]}" cy="${s[2]}" r="22" fill="transparent"/><circle class="dot" cx="${s[1]}" cy="${s[2]}" r="${s[3] ? 13 : 9}"/><text x="${s[1] + s[4]}" y="${s[2] + s[5]}" text-anchor="${s[6]}">${s[0]}</text></g>` : "")).join("")}</svg>`;
  const KINDS = [
    ["conference", "Conference"],
    ["visit", "Research visit"],
    ["workshop", "Workshop or network meeting"],
    ["talk", "Invited talk or lecture"],
    ["course", "Advanced course"],
    ["seminar", "Seminar"],
  ];
  const ICON = {
    conference: '<circle r="9"/><circle r="5" fill="currentColor"/>',
    talk: `<path d="${wavy(9, 10, 1.3)}"/><circle r="4.5" fill="currentColor"/>`,
    visit: '<rect x="-11" y="-8" width="22" height="16" rx="1.5"/><path d="M-11-3.500H11" stroke-width="4"/>',
    workshop: '<path d="M-6-9H6L10-5V5L6 9H-6L-10 5V-5Z"/><path d="M-9-1H9" stroke-width="5"/>',
    course: '<path d="M-6-9H6A3 3 0 0 0 9-6V6A3 3 0 0 0 6 9H-6A3 3 0 0 0-9 6V-6A3 3 0 0 0-6-9Z"/><path d="M-8-1H8" stroke-width="5"/>',
    seminar: '<path d="M-9 9V-1A9 8.5 0 0 1 9-1V9Z"/><path d="M-8 1H8" stroke-width="5"/>',
  };

  const PAGES = [
    [
      "",
      `<svg class="bg full" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="pp-foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf8f"/><stop offset=".45" stop-color="#c9a258"/><stop offset=".6" stop-color="#f1dca6"/><stop offset="1" stop-color="#bd9449"/></linearGradient><filter id="pp-grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.33"/></filter></defs><rect width="${W}" height="${H}" filter="url(#pp-grain)" opacity=".55"/><g fill="url(#pp-foil)" font-family="Marcellus,Georgia,serif" text-anchor="middle"><text x="210" y="96" font-size="27" letter-spacing="3">MOEIN SARBANDI</text><text x="210" y="126" font-size="14.5" letter-spacing="2.6">NANTES, FRANCE</text><text x="210" y="452" font-size="33" letter-spacing="4">RESEARCH</text><text x="210" y="492" font-size="33" letter-spacing="4">PASSPORT</text></g><g transform="translate(210 288)" fill="none" stroke="#d9b76f" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6"><path d="M0 44Q-32 22-78 30V-26Q-32-34 0-12Q32-34 78-26V30Q32 22 0 44ZM0-12V44"/><path d="M-66-14Q-34-20-11-3M-66 0Q-34-6-11 11M-66 14Q-34 8-11 25" stroke-width="1.6"/><path d="M11 25q9-20 18-13t18-5t18-7M11 8q9-16 18-10t18-4t18-6" stroke-width="1.6"/><path d="M-86 58q14-10 28.6 0t28.6 0t28.6 0t28.6 0t28.6 0t28.6 0M-58 72q14-10 29 0t29 0t29 0t29 0"/><path fill="#d9b76f" stroke="none" d="M0-86L6-56L36-50L6-44L0-20L-6-44L-36-50L-6-56Z"/></g></svg><h2 class="vh">Research passport of Moein Sarbandi</h2>`,
    ],
    [
      "teal",
      `<div class="in hd"><h2>Research passport</h2><div class="id"><img src="${root.dataset.portrait}" width="142" height="183" alt="Portrait of Moein Sarbandi on the Limassol waterfront"><dl><div><dt>Surname / Nom</dt><dd>Sarbandi</dd></div><div><dt>Given name / Prénom</dt><dd>Moein</dd></div><div><dt>Role / Fonction</dt><dd>MSCA doctoral researcher</dd></div><div><dt>Home port / Port d’attache</dt><dd>Nantes, France</dd></div></dl></div><dl class="lo"><div><dt>Laboratory / Laboratoire</dt><dd>LS2N, École Centrale Nantes</dd></div><div><dt>Network / Réseau</dt><dd>DENSE Doctoral Network, Horizon Europe</dd></div><div><dt>Field / Domaine</dt><dd>Robust, data-driven and learning-based control</dd></div><div><dt>Countries stamped / Pays visités</dt><dd>${[...new Set(TRIPS.map((t) => t[3]))].join(", ")}</dd></div></dl><img class="gh" src="${root.dataset.portrait}" width="62" height="80" alt=""><p class="nt2">Not a travel document. Valid for conferences only.</p></div>`,
    ],
    [
      "teal",
      inner(
        "How to read the stamps",
        `<p class="ld">The shape and the ink show what kind of event it was.</p><ul class="kd">${KINDS.map((q) => `<li style="color:${INK[q[0]]}"><svg width="34" height="30" viewBox="-14 -12 28 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${ICON[q[0]]}</svg><b>${q[1]}</b><span>${TRIPS.filter((t) => t[0] === q[0]).length}</span></li>`).join("")}</ul><p class="ld">Click a stamp to see the event and a photo.</p>`
      ),
    ],
    ...year("2025", summary).map((h) => ["coral", h]),
    ...year("2026").map((h) => ["blue", h]),
    [
      "violet",
      inner(
        "Reviewer",
        `<div class="big" style="color:#5d3587">48</div><p class="un">reviews on record, 43 of them for journals</p><div class="br">${[
          [2024, 8],
          [2025, 15],
          [2026, 25],
        ]
          .map((y) => `<div><b>${y[0]}</b><i style="width:${y[1] * 9}px"></i><span>${y[1]}</span></div>`)
          .join("")}</div><div class="vs">${[
          ["IFAC World Congress 2026", "2 reviews"],
          ["American Control Conf. 2026", "2 reviews"],
          ["European Control Conf. 2027", "1 review"],
        ]
          .map((q) => `<div><b>${q[0]}</b><i>${q[1]}</i></div>`)
          .join("")}</div>`
      ),
    ],
    [
      "violet",
      inner(
        "Journals",
        `<ul class="jr">${JOURNALS.map((j) => `<li>${j[0]}<svg width="${Math.min(8, j[1]) * 13}" height="${j[1] > 8 ? 27 : 13}" role="img" aria-label="${j[1]} review${j[1] > 1 ? "s" : ""}" fill="#5d3587">${many(j[1], (r) => `<circle cx="${6.5 + (r % 8) * 13}" cy="${6.5 + (r >> 3) * 14}" r="${4.6 + ((r * 7) % 3) * 0.4}" opacity="${0.75 + ((r * 5) % 3) * 0.12}"/>`)}</svg></li>`).join("")}</ul><p class="sm">Also for IFAC Journal of Systems and Control, and Advanced Modeling and Simulation in Engineering Sciences.</p>`
      ),
    ],
    [
      "green",
      inner(
        "Teaching",
        list(
          [
            ["Nonlinear Wind Turbine Control", "Course and lab, fall 2026. Lab, fall 2025. With Prof. Franck Plestan."],
            ["Introduction to MATLAB and Simulink", "Fall 2025."],
            ["Introduction to OpenFAST", "Tutorial for new EU-CORE students, 2025."],
            ["Optimal Control", "Teaching assistant, 2021 to 2022."],
            ["System Identification", "Teaching assistant, 2021."],
          ],
          "#08614f"
        )
      ),
    ],
    [
      "green",
      inner(
        "Supervision",
        `<div class="big" style="color:#08614f">15</div><p class="un">EU-CORE MSc students in 7 research projects</p>${list(
          [
            ["Learning and data", "Data-driven control, neural-network sliding mode, Koopman models."],
            ["Estimation", "Blade-effective wind speed, adaptive observer gains, power-coefficient models."],
            ["Sensing", "Wind preview from LiDAR data."],
          ],
          "#08614f"
        )}`
      ),
    ],
    [
      "slate",
      `<div class="in"><h2>Route map</h2><p class="ld">Each line is a research topic.</p></div>${map(0)}<div class="lg">${LINES.slice(0, 2)
        .map((q) => `<span style="--q:${q[0]}">${q[1]}</span>`)
        .join("")}</div>`,
    ],
    [
      "slate",
      `<div class="in"><p class="ld" style="margin-top:42px">Lines meet where topics were combined.</p></div>${map(420)}<div class="lg">${LINES.slice(
        2
      )
        .map((q) => `<span style="--q:${q[0]}">${q[1]}</span>`)
        .join("")}</div>`,
    ],
    [
      "grey",
      inner(
        "2027",
        `<p class="un">These pages are still empty.</p><p class="ld">For a talk, a visit or a joint project, write to<br><b>moein.sarbandi@ec-nantes.fr</b></p>`
      ),
    ],
    [
      "grey",
      `<svg class="map" viewBox="-210 -290 420 580" aria-hidden="true" color="#5b686c"><g transform="rotate(-8)" fill="none" stroke="currentColor" stroke-dasharray="7 7"><circle r="104" stroke-width="2.5"/><circle r="66" stroke-width="1.6"/></g><g transform="rotate(-8)">${txt(0, 0, tr("Next stop").length > 10 ? 21 : 32, tr("Next stop"))}${txt(0, 26, 19, "2027", { w: 500 })}</g></svg>`,
    ],
  ];
  const TABS = [
    ["Cover", 0],
    ["Holder", 1],
    ["2025", 2],
    ["2026", 3],
    ["Reviewer", 4],
    ["Teaching", 5],
    ["Route map", 6],
    ["2027", 7],
  ].map((t) => t.map(tr));
  const HINT = [
    "Turn the cover to open.",
    "Each shape is one kind of event.",
    "Click a stamp to see the event.",
    "Click a stamp to see the event.",
    "Peer review for journals and conferences.",
    "Courses and supervised projects.",
    "Click a station.",
    "Room for the next stamps.",
  ].map(tr);
  const N = PAGES.length / 2 + 0.5;
  const page = (n, b) => {
    const q = PAGES[n];
    return q
      ? `<div class="pg ${b ? "b" : ""} ${q[0] ? "" : "pp-cover"}" data-p="${n}">${q[0] ? guil(TINT[q[0]]) : ""}${q[1]}${q[0] ? `<span class="no">${n}</span>` : ""}</div>`
      : '<div class="pg b pp-cover"></div>';
  };
  root.innerHTML = `<nav class="tabs" aria-label="Passport sections">${TABS.map((t) => `<button type="button" data-g="${t[1]}">${t[0]}</button>`).join("")}</nav><div class="stage"><div class="book">${many(N, (n) => `<div class="leaf">${page(n * 2)}${page(n * 2 + 1, 1)}</div>`)}</div></div><div class="bar"><button type="button" class="ar" data-d="-1" aria-label="Previous page">‹</button><button type="button" class="zm" data-zoom>Zoom in</button><div class="cap" aria-live="polite"></div><button type="button" class="ar" data-d="1" aria-label="Next page">›</button></div>`;
  if (french) {
    // Headings, lists, map and buttons, then the labels for screen readers
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.nodeValue.trim();
      if (text) walker.currentNode.nodeValue = walker.currentNode.nodeValue.replace(text, () => tr(text));
    }
    for (const name of ["aria-label", "alt"]) {
      root.querySelectorAll(`[${name}]`).forEach((e) => e.setAttribute(name, tr(e.getAttribute(name))));
    }
  }

  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const stage = $(".stage");
  const book = $(".book");
  const cap = $(".cap");
  const leaves = $$(".leaf");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let s = +root.dataset.open || 0;
  let side = 0;
  let narrow = false; // one page at a time: a phone that is zoomed in
  let phone = false;
  let zoom = false;
  let swiped = false;
  let timer = 0;
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const say = (head, text, extra) => {
    const d = el("div");
    d.append(el("b", "", head), el("span", "", text));
    if (extra && extra.link) {
      const a = el("a", "", tr("See all photos"));
      a.href = extra.link;
      d.append(" ", a);
    }
    cap.replaceChildren();
    if (extra && extra.photo) {
      const m = el("img");
      m.src = extra.photo;
      m.alt = extra.alt;
      m.loading = "lazy";
      cap.append(m);
    }
    cap.append(d);
    if (extra) cap.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  };
  const rest = () =>
    leaves.forEach((f, n) => {
      f.style.zIndex = n < s ? n + 1 : N - n;
      f.style.visibility = n === s || n === s - 1 ? "visible" : "hidden";
    });
  const place = () => {
    const w = stage.clientWidth;
    phone = w < 620;
    narrow = phone && zoom;
    root.classList.toggle("phone", phone && s > 0);
    $("[data-zoom]").textContent = tr(zoom ? "Two pages" : "Zoom in");
    const both = Math.min(1, w / (2 * W));
    const z = narrow ? w / W : phone && s === 0 ? 0.62 : both;
    const x = narrow ? (s === 0 || side ? -W * z : 0) : (w - 2 * W * z) / 2 - (s === 0 ? (W * z) / 2 : 0);
    book.style.transform = `translate(${x}px,0) scale(${z})`;
    stage.style.height = `${H * z + 24}px`;
  };
  const show = (to, sd = 0, first) => {
    const from = s;
    s = Math.max(0, Math.min(N - 1, to));
    side = sd;
    clearTimeout(timer);
    if (!first && from !== s) {
      leaves.forEach((f) => (f.style.visibility = "visible"));
      const a = Math.min(from, s);
      const b = Math.max(from, s);
      for (let n = a; n < b; n++) {
        leaves[n].style.zIndex = 40 + (s > from ? b - n : n - a);
        leaves[n].style.transitionDelay = `${(s > from ? n - a : b - 1 - n) * 70}ms`;
      }
      timer = setTimeout(
        () => {
          leaves.forEach((f) => (f.style.transitionDelay = "0ms"));
          rest();
        },
        calm ? 0 : 950 + 70 * (b - a)
      );
    } else rest();
    leaves.forEach((f, n) => f.classList.toggle("f", n < s));
    $$(".pg[data-p]").forEach((g) => {
      const n = +g.dataset.p;
      g.inert = !(narrow && s ? n === s * 2 - 1 + side : n === s * 2 - 1 || n === s * 2);
    });
    let cur = 0;
    TABS.forEach((t, n) => t[1] <= s && (cur = n));
    $$(".tabs button").forEach((b, n) => b.setAttribute("aria-current", n === cur));
    $$(".on").forEach((q) => q.classList.remove("on"));
    say(TABS[cur][0], HINT[s] + (phone && !zoom && s ? ` ${tr("Tap a page to zoom in.")}` : ""));
    $$(".ar").forEach((b) => b.setAttribute("aria-disabled", b.dataset.d < 0 ? s === 0 : s === N - 1 && (!narrow || side === 1)));
    place();
  };
  const step = (d) => {
    if (narrow && s > 0) {
      if (d > 0 && !side) return show(s, 1);
      if (d < 0 && side) return show(s, 0);
      if (d < 0) return show(s - 1, s > 1 ? 1 : 0);
    }
    if (s + d >= 0 && s + d < N) show(s + d);
  };
  const pick = (e) => {
    $$(".on").forEach((q) => q !== e && q.classList.remove("on"));
    e.classList.remove("on");
    void e.getBoundingClientRect();
    e.classList.add("on");
    if (e.dataset.stop) return say(STOPS[e.dataset.stop][0], STOPS[e.dataset.stop][7]);
    const t = TRIPS[e.dataset.trip];
    say(`${t[1]}${french ? "\u00a0" : ""}: ${t[4]}`, `${t[2]}, ${t[3]}. ${t[6]}. ${t[8]}. ${t[9]}`, {
      photo: t[12] && base + t[12],
      alt: `${t[4]}, ${t[2]}`,
      link: t[11] && `${gallery}#${t[11]}`,
    });
  };
  const HOT = "[data-trip],[data-stop]";
  root.addEventListener("click", (e) => {
    const g = e.target.closest("[data-g]");
    const d = e.target.closest("[data-d]");
    const h = e.target.closest(HOT);
    if (g) show(+g.dataset.g);
    else if (d) step(+d.dataset.d);
    else if (e.target.closest("[data-zoom]")) {
      zoom = !zoom;
      narrow = zoom;
      show(s);
    } else if (h) pick(h);
    else if (e.target.closest(".pp-cover") && s === 0) show(1);
    else if (phone && !swiped && e.target.closest(".pg[data-p]")) {
      zoom = !zoom;
      narrow = zoom;
      show(s, zoom && e.target.closest(".pg").dataset.p % 2 === 0 ? 1 : 0);
    }
  });
  root.addEventListener("keydown", (e) => {
    const h = e.target.closest(HOT);
    if (h && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      pick(h);
    } else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  let x0 = null;
  stage.addEventListener("pointerdown", (e) => {
    x0 = e.clientX;
    swiped = false;
  });
  window.addEventListener("pointerup", (e) => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 40) {
      swiped = true;
      step(e.clientX < x0 ? 1 : -1);
    }
    x0 = null;
  });
  stage.addEventListener("pointercancel", () => (x0 = null));
  if (calm) $$(".map").forEach((m) => m.pauseAnimations && m.pauseAnimations());
  book.style.transition = "none";
  phone = stage.clientWidth < 620;
  show(s, 0, true);
  requestAnimationFrame(() => requestAnimationFrame(() => (book.style.transition = "")));
  let last = stage.clientWidth;
  new ResizeObserver(() => {
    if (stage.clientWidth === last) return;
    const was = phone;
    last = stage.clientWidth;
    place();
    if (was !== phone) {
      zoom = false;
      narrow = false;
      show(s, 0, true);
    }
  }).observe(stage);
})();
