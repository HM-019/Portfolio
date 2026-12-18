/* ==========================================================================
   ROADMAP QUEST: a small top-down exploration game through the portfolio.
   Fly a little bot along the roadmap, discover stations (about, education,
   projects, skills, contact), collect skill chips, beat your best time.

   Controls: WASD / ZQSD / arrows to move · Shift boost · E / Space interact
             M map · Esc close · click / tap anywhere to auto-travel there.
   Uses the global DATA object plus openLightbox / openReadme from main.js.
   ========================================================================== */
(function () {
  const SAVE_KEY = 'hm-quest-v1';
  const WORLD = { w: 4500, h: 2000 };
  const INTERACT_R = 95;
  const CHIP_R = 42;

  /* ---------------- helpers ---------------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const fmtTime = ms => {
    const s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };
  const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }


  /* ---------------- text (EN / FR) ---------------- */
  const GT = {
    en: {
      start: 'Start', welcome: 'Welcome', howTo: 'How to play',
      howIntro: n => `This road follows ${n}'s path, from school to the projects built at EPITECH.`,
      how1: '<kbd>WASD</kbd>, <kbd>ZQSD</kbd> or the arrow keys to move, <kbd>Shift</kbd> to go faster',
      how2: 'Click or tap anywhere to travel there',
      how3: '<kbd>E</kbd> or <kbd>Space</kbd> opens a station, <kbd>M</kbd> opens the map',
      how4: 'Pick up the glowing skill chips on the way',
      howEnd: 'Visit every station to finish. Your time is saved in this browser.',
      about: 'About', whoAmI: 'who I am', education: 'Education',
      skills: 'Skills', groups: 'groups', toolbox: 'Toolbox', techSkills: 'Technical skills',
      chipGot: n => `◆ chip collected (${n})`, project: 'Project', shots: 'Screenshots',
      next: 'Next step', fromApril: 'from April', internship: 'A 4-month internship',
      nextP1: "I'm looking for a 4-month internship starting in April, to work on real projects inside a technical team.",
      nextP2: "Areas I'd like to work in: cybersecurity first, and also web development and automation.",
      contactMe: 'Contact me', contact: 'Contact', lastStation: 'Last station', getInTouch: 'Get in touch',
      contactP: "That's the whole road. If you'd like to talk about an internship, here is how to reach me.",
      email: 'Email', contactForm: 'Contact form', cv: 'Download CV',
      zones: ['SCHOOL', 'EPITECH', 'PROJECTS', 'NEXT'],
      gameLabel: 'Roadmap Quest game', stations: 'Stations', chips: 'Chips', time: 'Time',
      map: 'Map', mapTitle: 'Map and fast travel (M)', sound: 'Sound', soundTitle: 'Toggle sound', soundOn: 'Sound on', soundOff: 'Sound off',
      exit: 'Exit', exitTitle: 'Exit (Esc)', clickTravel: 'Click to travel', interactLabel: 'Interact', close: 'Close',
      prev: '‹ Prev', nextBtn: 'Next ›', fastTravel: 'Fast travel',
      fastTravelP: "Jump straight to any station. Runs that use fast travel don't count for best time.",
      reset: 'Reset progress', resetAsk: 'Reset your quest progress?',
      kicker: 'Portfolio game',
      intro: (n, k, c) => `Follow <strong>${n}</strong>'s path from school to EPITECH projects. Visit <b>${k}</b> stations and collect <b>${c}</b> skill chips along the road.`,
      kMove: 'or ZQSD / arrows: move', kBoost: 'boost', kOpen: 'open station', kMap: 'map', kClick: 'Click', kTravel: 'travel there',
      go: 'Start', skip: 'Just show me the map',
      done: 'COMPLETE', keepExploring: 'Keep exploring', again: 'Play again',
      allFound: (n, tm) => `All <b>${n}</b> stations discovered in <b class="q-acc">${tm}</b>`,
      newBest: ' (new best!)', notRanked: '(fast travel used: not ranked)', bestWord: 'best', chipsWord: 'Skill chips',
      allChips: 'all chips collected', complete: 'Roadmap Quest complete', bestTime: 'Best time',
      visited: 'visited', tapE: 'Tap E', pressE: 'Press E', toOpen: 'to open',
      hintTouch: 'Drag to fly · tap to travel', hintKeys: 'WASD / ZQSD to fly · Shift boost · M map · click to travel',
      nextArrow: 'NEXT', preview: n => `Roadmap preview with ${n} stations`,
      rmStations: 'stations', rmChips: 'skill chips', rmBest: 'your best', rmFound: 'discovered'
    },
    fr: {
      start: 'Départ', welcome: 'Bienvenue', howTo: 'Comment jouer',
      howIntro: n => `Cette route suit le parcours de ${n}, de l'école jusqu'aux projets réalisés à EPITECH.`,
      how1: '<kbd>ZQSD</kbd>, <kbd>WASD</kbd> ou les flèches pour avancer, <kbd>Shift</kbd> pour aller plus vite',
      how2: "Cliquez ou touchez n'importe où pour y aller",
      how3: '<kbd>E</kbd> ou <kbd>Espace</kbd> ouvre une étape, <kbd>M</kbd> ouvre la carte',
      how4: 'Ramassez les puces de compétences en chemin',
      howEnd: 'Visitez toutes les étapes pour terminer. Votre temps est enregistré dans ce navigateur.',
      about: 'À propos', whoAmI: 'qui je suis', education: 'Formation',
      skills: 'Compétences', groups: 'groupes', toolbox: 'Boîte à outils', techSkills: 'Compétences techniques',
      chipGot: n => `◆ puce récupérée (${n})`, project: 'Projet', shots: 'Captures',
      next: 'Prochaine étape', fromApril: "dès avril", internship: 'Un stage de 4 mois',
      nextP1: "Je recherche un stage de 4 mois à partir d'avril, pour travailler sur des projets concrets au sein d'une équipe technique.",
      nextP2: "Les domaines qui m'intéressent : d'abord la cybersécurité, mais aussi le développement web et l'automatisation.",
      contactMe: 'Me contacter', contact: 'Contact', lastStation: 'Dernière étape', getInTouch: 'Me contacter',
      contactP: "C'est la fin de la route. Pour parler d'un stage, voici comment me joindre.",
      email: 'E-mail', contactForm: 'Formulaire de contact', cv: 'Télécharger le CV',
      zones: ['ÉCOLE', 'EPITECH', 'PROJETS', 'SUITE'],
      gameLabel: 'Jeu Roadmap Quest', stations: 'Étapes', chips: 'Puces', time: 'Temps',
      map: 'Carte', mapTitle: 'Carte et voyage rapide (M)', sound: 'Son', soundTitle: 'Activer ou couper le son', soundOn: 'Son activé', soundOff: 'Son coupé',
      exit: 'Quitter', exitTitle: 'Quitter (Échap)', clickTravel: 'Cliquez pour y aller', interactLabel: 'Interagir', close: 'Fermer',
      prev: '‹ Préc.', nextBtn: 'Suiv. ›', fastTravel: 'Voyage rapide',
      fastTravelP: "Allez directement à n'importe quelle étape. Une partie avec voyage rapide ne compte pas pour le record.",
      reset: 'Réinitialiser la progression', resetAsk: 'Réinitialiser votre progression ?',
      kicker: 'Jeu du portfolio',
      intro: (n, k, c) => `Suivez le parcours de <strong>${n}</strong>, de l'école aux projets EPITECH. Visitez <b>${k}</b> étapes et ramassez <b>${c}</b> puces de compétences en chemin.`,
      kMove: 'ou WASD / flèches : avancer', kBoost: 'accélérer', kOpen: 'ouvrir une étape', kMap: 'carte', kClick: 'Clic', kTravel: 'y aller',
      go: 'Jouer', skip: 'Voir directement la carte',
      done: 'TERMINÉE', keepExploring: 'Continuer à explorer', again: 'Rejouer',
      allFound: (n, tm) => `Les <b>${n}</b> étapes découvertes en <b class="q-acc">${tm}</b>`,
      newBest: ' (nouveau record !)', notRanked: '(voyage rapide utilisé : non classé)', bestWord: 'record', chipsWord: 'Puces de compétences',
      allChips: 'toutes les puces récupérées', complete: 'Roadmap Quest terminée', bestTime: 'Meilleur temps',
      visited: 'visité', tapE: 'Touchez E', pressE: 'Appuyez sur E', toOpen: 'pour ouvrir',
      hintTouch: 'Glissez pour voler · touchez pour y aller', hintKeys: 'ZQSD / WASD pour voler · Shift accélérer · M carte · clic pour y aller',
      nextArrow: 'SUITE', preview: n => `Aperçu du parcours, ${n} étapes`,
      rmStations: 'étapes', rmChips: 'compétences', rmBest: 'votre record', rmFound: 'découvertes'
    }
  };
  const g = k => (GT[(window.getLang && getLang()) || 'en'] || GT.en)[k] ?? GT.en[k];
  const tx = v => (window.L ? L(v) : v);

  /* ---------------- stations ---------------- */
  function buildStations() {
    const P = DATA.personal, ED = DATA.education, PR = DATA.projects;
    const toContact = () => { close(); setTimeout(() => $('#contact').scrollIntoView({ behavior: 'smooth' }), 200); };
    const eduCard = (e, kicker) => () => ({
      kicker: kicker + ' · ' + tx(e.period),
      title: tx(e.title),
      html: `<p class="q-acc">${esc(e.school)}</p><p>${esc(tx(e.note))}</p>`
    });
    // Hand-placed positions so the road winds through the whole world.
    const projectPos = [[1950, 330], [2400, 560], [2150, 950], [2550, 1250], [2250, 1620], [2800, 1760], [3250, 1500], [3050, 1050]];

    const list = [
      {
        id: 'start', x: 300, y: 1750, label: g('start'), sub: P.location,
        card: () => ({
          kicker: g('welcome'),
          title: g('howTo'),
          html: `<p>${g('howIntro')(esc(P.name))}</p>
            <ul class="q-list">
              <li>${g('how1')}</li>
              <li>${g('how2')}</li>
              <li>${g('how3')}</li>
              <li>${g('how4')}</li>
            </ul>
            <p class="q-dim">${g('howEnd')}</p>`
        })
      },
      {
        id: 'about', x: 650, y: 1420, label: g('about'), sub: g('whoAmI'),
        card: () => ({
          kicker: g('about'),
          title: P.name,
          html: `<div class="q-about"><img src="Documents/hussamimg.jpg" alt=""/><div><p class="q-acc">${esc(tx(P.title))}</p><p class="q-dim">${esc(tx(P.status))}</p></div></div>
            ${P.about.map(t => `<p>${esc(tx(t))}</p>`).join('')}`
        })
      },
      { id: 'igcse', x: 1050, y: 1720, label: 'IGCSE', sub: tx(ED[2].period), card: eduCard(ED[2], g('education')) },
      { id: 'licence', x: 1400, y: 1350, label: 'Licence 1', sub: tx(ED[1].period), card: eduCard(ED[1], g('education')) },
      { id: 'epitech', x: 1100, y: 950, label: 'EPITECH Lyon', sub: tx(ED[0].period), card: eduCard(ED[0], g('education')) },
      {
        id: 'skills', x: 1450, y: 560, label: g('skills'), sub: DATA.skills.length + ' ' + g('groups'),
        card: () => ({
          kicker: g('toolbox'),
          title: g('techSkills'),
          html: `<div class="q-skills">${DATA.skills.map(g => `
              <div class="q-skill ${state.chips.includes(g.group) ? 'got' : ''}">
                <span>${state.chips.includes(g.group) ? '◆' : '◇'} ${esc(tx(g.label))}</span>
                <p>${g.items.map(i => esc(tx(i))).join(', ')}</p>
              </div>`).join('')}</div>
            <p class="q-dim">${GT[getLang()].chipGot(state.chips.length + '/' + DATA.skills.length)}</p>`
        })
      },
      ...PR.map((p, i) => ({
        id: 'project-' + i,
        x: projectPos[i % projectPos.length][0], y: projectPos[i % projectPos.length][1],
        label: p.short, sub: tx(p.context), project: i,
        card: () => ({
          kicker: tx(p.context),
          title: tx(p.title),
          html: `${p.logo ? `<div class="q-cover q-logo"><div class="project-logo" data-logo="${esc(p.logo)}"></div></div>` : p.image ? `<div class="q-cover"><img src="${esc(p.image)}" alt=""/></div>` : ''}
            <p>${esc(tx(p.summary))}</p>
            ${p.points.length ? `<ul class="q-list q-bullets">${p.points.map(pt => `<li>${esc(tx(pt))}</li>`).join('')}</ul>` : ''}
            <div class="q-tags">${p.stack.map(t => `<span>${esc(tx(t))}</span>`).join('')}</div>`,
          actions: [
            p.readme && { label: 'README', fn: () => openReadme(i) },
            p.screenshots?.length && { label: g('shots'), fn: () => openLightbox(i) },
            p.code && { label: 'GitHub', href: p.code }
          ].filter(Boolean)
        })
      })),
      {
        id: 'next', x: 3550, y: 760, label: g('next'), sub: g('fromApril'),
        card: () => ({
          kicker: g('next'),
          title: g('internship'),
          html: `<p>${g('nextP1')}</p>
            <p>${g('nextP2')}</p>`,
          actions: [{ label: g('contactMe'), fn: toContact }]
        })
      },
      {
        id: 'contact', x: 4000, y: 400, label: g('contact'), sub: g('lastStation').toLowerCase(), portal: true,
        card: () => ({
          kicker: g('lastStation'),
          title: g('getInTouch'),
          html: `<p>${g('contactP')}</p>
            <ul class="q-list">
              <li>${g('email')}: <a href="mailto:${esc(P.email)}">${esc(P.email)}</a></li>
              <li>GitHub: <a href="${esc(P.social.github)}" target="_blank" rel="noopener">HM-019</a></li>
              <li>LinkedIn: <a href="${esc(P.social.linkedin)}" target="_blank" rel="noopener">${esc(P.name)}</a></li>
            </ul>`,
          actions: [
            { label: g('contactForm'), fn: toContact },
            { label: g('cv'), href: cvUrl(), download: true }
          ]
        })
      }
    ];
    list.forEach((s, i) => { s.num = String(i).padStart(2, '0'); });
    return list;
  }

  /* ---------------- road (Catmull-Rom through stations) ---------------- */
  const SEG = 28;
  const IS_TOUCH = window.matchMedia('(pointer: coarse)').matches;
  function buildRoad(pts) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < SEG; s++) {
        const t = s / SEG, t2 = t * t, t3 = t2 * t;
        out.push({
          x: 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
        });
      }
    }
    out.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y });
    return out;
  }
  function distToRoad(x, y) {
    let best = Infinity;
    for (let i = 0; i < road.length; i += 2) best = Math.min(best, Math.hypot(road[i].x - x, road[i].y - y));
    return best;
  }

  /* ---------------- state ---------------- */
  let stations = [], road = [], chips = [], decor = [], zones = [];
  let canvas, ctx, mini, mctx, root, cardEl, mapEl, introEl, doneEl;
  let running = false, raf = 0, lastT = 0, dpr = 1, zoom = 1, vw = 0, vh = 0;
  let colors = {}, colorTick = 0;
  const player = { x: 300, y: 1780, vx: 0, vy: 0, angle: -Math.PI / 2, bob: 0 };
  const cam = { x: 0, y: 0 };
  const keys = new Set();
  let moveTarget = null, nearStation = null, openStation = null, boostHeld = false;
  let particles = [], fireflies = [], confetti = [], floaters = [];
  let joy = null;
  let built = false;
  let ui = {};

  let state = { visited: [], chips: [], elapsed: 0, best: null, done: false, started: false, muted: false };
  function load() { try { Object.assign(state, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { /* ignore */ } }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  /* ---------------- audio (tiny WebAudio synth) ---------------- */
  let actx = null;
  function tone(freqs, dur = 0.12, type = 'sine', vol = 0.06) {
    if (state.muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        const t0 = actx.currentTime + i * dur * 0.6;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g).connect(actx.destination);
        o.start(t0); o.stop(t0 + dur + 0.02);
      });
    } catch (e) { /* audio unavailable */ }
  }
  const sfx = {
    chip: () => tone([880, 1320], 0.09, 'triangle'),
    discover: () => tone([523, 659, 784], 0.16, 'sine', 0.07),
    open: () => tone([440], 0.06, 'square', 0.03),
    warp: () => tone([300, 600, 1200], 0.08, 'sawtooth', 0.03),
    win: () => tone([523, 659, 784, 1047, 1319], 0.18, 'triangle', 0.08)
  };

  /* ---------------- world generation ---------------- */
  function buildWorld() {
    stations = buildStations();
    road = buildRoad(stations);

    // skill chips spread evenly along the road, alternating sides
    const skills = DATA.skills;
    chips = skills.map((s, i) => {
      const idx = Math.floor((i + 0.55) / skills.length * (road.length - SEG * 1.2)) + Math.floor(SEG * 0.5);
      const a = road[idx], b = road[Math.min(road.length - 1, idx + 1)];
      const nx = -(b.y - a.y), ny = b.x - a.x, nl = Math.hypot(nx, ny) || 1;
      const side = i % 2 ? 1 : -1;
      return { name: s.group, label: tx(s.label), x: a.x + nx / nl * 70 * side, y: a.y + ny / nl * 70 * side, phase: i };
    });

    // decorative data-pillars / trees placed away from the road
    const r = rng(42);
    decor = [];
    let tries = 0;
    while (decor.length < 120 && tries++ < 4000) {
      const x = 60 + r() * (WORLD.w - 120), y = 60 + r() * (WORLD.h - 120);
      if (distToRoad(x, y) < 120) continue;
      if (stations.some(s => Math.hypot(s.x - x, s.y - y) < 150)) continue;
      if (decor.some(d => Math.hypot(d.x - x, d.y - y) < 70)) continue;
      decor.push({ x, y, kind: r() < 0.55 ? 'tree' : 'pillar', s: 0.7 + r() * 0.6, ph: r() * 6.28 });
    }

    zones = [
      { x: 800, y: 1880, t: g('zones')[0] },
      { x: 700, y: 700, t: g('zones')[1] },
      { x: 2700, y: 1100, t: g('zones')[2] },
      { x: 4000, y: 1300, t: g('zones')[3] }
    ];

    const fr = rng(7);
    fireflies = Array.from({ length: 70 }, () => ({ x: fr() * WORLD.w, y: fr() * WORLD.h, ph: fr() * 6.28, sp: 0.3 + fr() * 0.6 }));
  }

  /* ---------------- DOM ---------------- */
  function buildDOM() {
    root = document.createElement('div');
    root.id = 'quest';
    root.className = 'quest';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', g('gameLabel'));
    root.innerHTML = `
      <canvas class="q-canvas" aria-hidden="true"></canvas>

      <div class="q-hud q-hud-tl">
        <div class="q-title">ROADMAP<span>QUEST</span></div>
        <div class="q-stat"><span>${g('stations')}</span><div class="q-prog"><i id="qProgBar"></i></div><b id="qProg">0/0</b></div>
        <div class="q-stat"><span>${g('chips')}</span><b id="qChips">0/0</b><span class="q-sep">·</span><span>${g('time')}</span><b id="qTime">00:00</b></div>
      </div>

      <div class="q-hud q-hud-tr">
        <button type="button" class="q-btn" id="qMapBtn" title="${g('mapTitle')}">${g('map')}</button>
        <button type="button" class="q-btn" id="qSoundBtn" title="${g('soundTitle')}">${g('sound')}</button>
        <button type="button" class="q-btn" id="qExitBtn" title="${g('exitTitle')}">${g('exit')}</button>
      </div>

      <canvas class="q-mini" width="200" height="112" title="${g('clickTravel')}"></canvas>

      <div class="q-hint" id="qHint"></div>

      <button type="button" class="q-action" id="qAction" aria-label="${g('interactLabel')}">E</button>

      <aside class="q-card" id="qCard" aria-live="polite">
        <button type="button" class="q-card-x" aria-label="${g('close')}">✕</button>
        <div class="q-card-body"></div>
        <div class="q-card-nav">
          <button type="button" id="qPrev">${g('prev')}</button>
          <span id="qCardIdx"></span>
          <button type="button" id="qNext">${g('nextBtn')}</button>
        </div>
      </aside>

      <div class="q-screen" id="qMap" hidden>
        <div class="q-panel">
          <div class="q-panel-head"><h3>${g('fastTravel')}</h3><button type="button" class="q-card-x" data-close aria-label="${g('close')}">✕</button></div>
          <p class="q-dim">${g('fastTravelP')}</p>
          <ol class="q-stations" id="qStationList"></ol>
          <div class="q-panel-foot"><button type="button" class="q-link" id="qReset">${g('reset')}</button></div>
        </div>
      </div>

      <div class="q-screen" id="qIntro" hidden>
        <div class="q-panel q-intro">
          <div class="q-kicker">${g('kicker')}</div>
          <h2>ROADMAP <span>QUEST</span></h2>
          <p>${g('intro')(esc(DATA.personal.name), stations.length, DATA.skills.length)}</p>
          <div class="q-keys">
            <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>${g('kMove')}</span></div>
            <div><kbd>Shift</kbd><span>${g('kBoost')}</span></div>
            <div><kbd>E</kbd><span>${g('kOpen')}</span></div>
            <div><kbd>M</kbd><span>${g('kMap')}</span></div>
            <div><kbd>${g('kClick')}</kbd><span>${g('kTravel')}</span></div>
          </div>
          <div class="q-intro-actions">
            <button type="button" class="btn-primary" id="qStart">${g('go')}</button>
            <button type="button" class="btn-secondary" id="qSkip">${g('skip')}</button>
          </div>
          <p class="q-dim" id="qBest"></p>
        </div>
      </div>

      <div class="q-screen" id="qDone" hidden>
        <div class="q-panel q-intro">
          <h2>QUEST <span>${g('done')}</span></h2>
          <p id="qDoneText"></p>
          <div class="q-intro-actions">
            <button type="button" class="btn-primary" id="qDoneContact">${g('getInTouch')}</button>
            <button type="button" class="btn-secondary" id="qDoneStay">${g('keepExploring')}</button>
            <button type="button" class="btn-secondary" id="qDoneAgain">${g('again')}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    canvas = root.querySelector('.q-canvas');
    ctx = canvas.getContext('2d');
    mini = root.querySelector('.q-mini');
    mctx = mini.getContext('2d');
    cardEl = $('#qCard');
    mapEl = $('#qMap');
    introEl = $('#qIntro');
    doneEl = $('#qDone');
    ui = { action: $('#qAction'), hint: $('#qHint'), time: $('#qTime') };

    $('#qExitBtn').onclick = close;
    $('#qMapBtn').onclick = () => toggleMap();
    $('#qSoundBtn').onclick = () => { state.muted = !state.muted; save(); syncHUD(); };
    $('#qAction').onclick = interact;
    cardEl.querySelector('.q-card-x').onclick = closeCard;
    $('#qPrev').onclick = () => stepStation(-1);
    $('#qNext').onclick = () => stepStation(1);
    mapEl.querySelector('[data-close]').onclick = () => toggleMap(false);
    mapEl.addEventListener('click', e => { if (e.target === mapEl) toggleMap(false); });
    $('#qReset').onclick = () => {
      if (!confirm(g('resetAsk'))) return;
      Object.assign(state, { visited: [], chips: [], elapsed: 0, done: false, started: true, warped: false });
      save(); spawn(); toggleMap(false); syncHUD();
    };
    $('#qStart').onclick = () => startRun();
    $('#qSkip').onclick = () => { startRun(); toggleMap(true); };
    $('#qDoneContact').onclick = () => { close(); setTimeout(() => $('#contact').scrollIntoView({ behavior: 'smooth' }), 200); };
    $('#qDoneStay').onclick = () => { doneEl.hidden = true; };
    $('#qDoneAgain').onclick = () => {
      Object.assign(state, { visited: [], chips: [], elapsed: 0, done: false, warped: false });
      save(); doneEl.hidden = true; spawn(); syncHUD();
    };

    mini.addEventListener('click', e => {
      const r = mini.getBoundingClientRect();
      moveTarget = { x: (e.clientX - r.left) / r.width * WORLD.w, y: (e.clientY - r.top) / r.height * WORLD.h };
    });

    bindPointer();
    window.addEventListener('resize', resize);
  }

  function startRun() {
    introEl.hidden = true;
    state.started = true;
    save();
    canvas.focus?.();
  }

  function spawn() {
    player.x = stations[0].x; player.y = stations[0].y + 90;
    player.vx = player.vy = 0;
    moveTarget = null;
    closeCard();
    snapCamera();
  }

  /* ---------------- input ---------------- */
  const DIRS = {
    up: ['ArrowUp', 'w', 'z'], down: ['ArrowDown', 's'],
    left: ['ArrowLeft', 'a', 'q'], right: ['ArrowRight', 'd']
  };
  function onKey(e) {
    if (!running) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (e.type === 'keyup') { keys.delete(k); if (k === 'Shift') boostHeld = false; return; }
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    if (document.getElementById('lightbox') || document.getElementById('readme-modal')) return;

    if (k === 'Escape') {
      e.preventDefault();
      if (!mapEl.hidden) toggleMap(false);
      else if (openStation) closeCard();
      else if (!doneEl.hidden) doneEl.hidden = true;
      else close();
      return;
    }
    if (!introEl.hidden) { if (k === 'Enter' || k === ' ') { e.preventDefault(); startRun(); } return; }
    if (k === 'm') { e.preventDefault(); toggleMap(); return; }
    if (!mapEl.hidden || !doneEl.hidden) return;
    if (k === 'e' || k === ' ' || k === 'Enter') {
      if (k !== 'e' && /BUTTON|A/.test(e.target.tagName)) return;
      e.preventDefault(); interact(); return;
    }
    if (k === 'Shift') boostHeld = true;
    if (Object.values(DIRS).some(list => list.includes(k))) { e.preventDefault(); keys.add(k); moveTarget = null; }
  }

  function bindPointer() {
    let down = null;
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, type: e.pointerType };
      if (e.pointerType === 'touch') joy = { ox: e.clientX, oy: e.clientY, dx: 0, dy: 0, active: false };
    });
    canvas.addEventListener('pointermove', e => {
      if (!down || e.pointerId !== down.id) return;
      if (joy) {
        joy.dx = e.clientX - joy.ox; joy.dy = e.clientY - joy.oy;
        if (Math.hypot(joy.dx, joy.dy) > 12) { joy.active = true; moveTarget = null; }
      }
    });
    const up = e => {
      if (!down || e.pointerId !== down.id) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (moved < 12 && performance.now() - down.t < 400) {
        const w = screenToWorld(e.clientX, e.clientY);
        const hit = stations.find(s => Math.hypot(s.x - w.x, s.y - w.y) < 60);
        moveTarget = hit ? { x: hit.x, y: hit.y + 40, station: hit } : w;
      }
      down = null; joy = null;
    };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
  }

  function screenToWorld(cx, cy) {
    const r = canvas.getBoundingClientRect();
    return { x: (cx - r.left) / zoom + cam.x, y: (cy - r.top) / zoom + cam.y };
  }

  /* ---------------- cards / map ---------------- */
  function interact() {
    if (openStation) { closeCard(); return; }
    if (nearStation) openCard(nearStation);
  }

  function discover(s) {
    if (state.visited.includes(s.id)) return;
    state.visited.push(s.id);
    save();
    sfx.discover();
    floatText(s.x, s.y - 70, g('visited'));
    burst(s.x, s.y, 26);
    syncHUD();
    if (!state.done && state.visited.length === stations.length) win();
  }

  function openCard(s) {
    openStation = s;
    discover(s);
    sfx.open();
    const c = s.card();
    const body = cardEl.querySelector('.q-card-body');
    body.innerHTML = `
      <div class="q-kicker">${esc(c.kicker)}</div>
      <h3><span class="q-card-icon">${s.num}</span>${esc(c.title)}</h3>
      <div class="q-card-content">${c.html}</div>
      ${c.actions?.length ? `<div class="q-actions">${c.actions.map((a, i) => a.href
        ? `<a class="btn-link" href="${esc(a.href)}" ${a.download ? 'download' : 'target="_blank" rel="noopener"'}>${a.label}</a>`
        : `<button type="button" class="btn-link" data-act="${i}">${a.label}</button>`).join('')}</div>` : ''}`;
    body.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => c.actions[+b.dataset.act].fn(); });
    if (window.loadLogos) loadLogos(body);
    const idx = stations.indexOf(s);
    $('#qCardIdx').textContent = `${idx + 1} / ${stations.length}`;
    $('#qPrev').disabled = idx === 0;
    $('#qNext').disabled = idx === stations.length - 1;
    cardEl.classList.add('open');
    body.scrollTop = 0;
  }

  function closeCard() {
    openStation = null;
    cardEl?.classList.remove('open');
  }

  function warpTo(s, openIt = true) {
    sfx.warp();
    burst(player.x, player.y, 18);
    player.x = s.x - 78; player.y = s.y + 8;
    player.vx = player.vy = 0;
    moveTarget = null;
    if (state.started && !state.done) state.warped = true;
    snapCamera();
    burst(player.x, player.y, 18);
    if (openIt) openCard(s);
  }

  function stepStation(d) {
    const i = stations.indexOf(openStation) + d;
    if (stations[i]) warpTo(stations[i]);
  }

  function toggleMap(force) {
    const show = force ?? mapEl.hidden;
    mapEl.hidden = !show;
    if (show) {
      $('#qStationList').innerHTML = stations.map((s, i) => `
        <li><button type="button" data-i="${i}" class="${state.visited.includes(s.id) ? 'done' : ''}">
          <span class="q-st-icon">${s.num}</span>
          <span class="q-st-name">${esc(s.label)}<small>${esc(s.sub)}</small></span>
          <span class="q-st-check">${state.visited.includes(s.id) ? '✓' : '○'}</span>
        </button></li>`).join('');
      $('#qStationList').querySelectorAll('button').forEach(b => {
        b.onclick = () => { toggleMap(false); warpTo(stations[+b.dataset.i]); };
      });
      $('#qStationList button')?.focus();
    }
  }

  function win() {
    state.done = true;
    const t = state.elapsed;
    const ranked = !state.warped;
    const isBest = ranked && (!state.best || t < state.best);
    if (isBest) state.best = t;
    save();
    sfx.win();
    for (let i = 0; i < 160; i++) {
      confetti.push({
        x: vw / 2, y: vh / 2, vx: (Math.random() - 0.5) * 18, vy: Math.random() * -16 - 4,
        r: 3 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        c: [colors.accent, colors.accent2, '#FBBF24', '#FF6B9D', '#A78BFA'][i % 5], life: 1
      });
    }
    $('#qDoneText').innerHTML = `${g('allFound')(stations.length, fmtTime(t))}${isBest ? g('newBest') : ''}${!ranked ? ` <span class="q-dim">${g('notRanked')}</span>` : ''}${!isBest && state.best ? ` · ${g('bestWord')} ${fmtTime(state.best)}` : ''}.<br>
      ${g('chipsWord')} : <b>${state.chips.length}/${chips.length}</b>${state.chips.length === chips.length ? ` · <span class="q-acc">${g('allChips')}</span>` : ''}`;
    setTimeout(() => { closeCard(); doneEl.hidden = false; }, 700);
    try { window.toast?.(g('complete')); } catch (e) { /* ignore */ }
  }

  function syncHUD() {
    if (!root) return;
    $('#qProg').textContent = `${state.visited.length}/${stations.length}`;
    $('#qProgBar').style.width = (state.visited.length / stations.length * 100) + '%';
    $('#qChips').textContent = `${state.chips.length}/${chips.length}`;
    $('#qSoundBtn').textContent = state.muted ? g('soundOff') : g('soundOn');
    $('#qBest').textContent = state.best ? `${g('bestTime')}: ${fmtTime(state.best)}` : '';
  }

  /* ---------------- effects ---------------- */
  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 4;
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, r: 1.5 + Math.random() * 2.5 });
    }
  }
  function floatText(x, y, text) { floaters.push({ x, y, text, life: 1 }); }

  /* ---------------- loop ---------------- */
  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth; vh = window.innerHeight;
    canvas.width = vw * dpr; canvas.height = vh * dpr;
    canvas.style.width = vw + 'px'; canvas.style.height = vh + 'px';
    zoom = clamp(Math.min(vw / 1150, vh / 720), 0.55, 1.15);
  }
  function snapCamera() {
    cam.x = clamp(player.x - vw / zoom / 2, 0, Math.max(0, WORLD.w - vw / zoom));
    cam.y = clamp(player.y - vh / zoom / 2, 0, Math.max(0, WORLD.h - vh / zoom));
  }
  function readColors() {
    colors = {
      bg: cssVar('--bg') || '#080A0F',
      fg: cssVar('--fg-rgb') || '255,255,255',
      acc: cssVar('--accent-rgb') || '124,255,196',
      acc2: cssVar('--accent-2-rgb') || '56,189,248',
      accent: cssVar('--accent-1') || '#7CFFC4',
      accent2: cssVar('--accent-2') || '#38BDF8',
      text: cssVar('--text-primary') || '#F0F4FF',
      muted: cssVar('--text-secondary') || '#8892A4',
      card: cssVar('--bg-card') || '#111520',
      light: document.documentElement.dataset.mode === 'light'
    };
  }

  function update(dt, t) {
    const f = dt / 16.667;
    const paused = !introEl.hidden || !mapEl.hidden;
    if (!paused && state.started && !state.done) state.elapsed += dt;

    // input direction
    let dx = 0, dy = 0;
    const has = l => l.some(k => keys.has(k));
    if (has(DIRS.up)) dy -= 1;
    if (has(DIRS.down)) dy += 1;
    if (has(DIRS.left)) dx -= 1;
    if (has(DIRS.right)) dx += 1;
    if (joy?.active) {
      const m = Math.hypot(joy.dx, joy.dy);
      const k = Math.min(1, m / 60);
      dx = joy.dx / m * k; dy = joy.dy / m * k;
    }
    if (!dx && !dy && moveTarget) {
      const tx = moveTarget.x - player.x, ty = moveTarget.y - player.y, d = Math.hypot(tx, ty);
      if (d < 18) {
        if (moveTarget.station) openCard(moveTarget.station);
        moveTarget = null;
      } else {
        const k = Math.min(1, d / 120);
        dx = tx / d * k; dy = ty / d * k;
        if (moveTarget.station && d < INTERACT_R * 0.6) { openCard(moveTarget.station); moveTarget = null; }
      }
    }
    const dl = Math.hypot(dx, dy);
    if (dl > 1) { dx /= dl; dy /= dl; }
    if (paused) dx = dy = 0;

    const acc = (boostHeld ? 1.55 : 0.95) * f;
    player.vx += dx * acc; player.vy += dy * acc;
    const fr = Math.pow(0.86, f);
    player.vx *= fr; player.vy *= fr;
    player.x += player.vx * f; player.y += player.vy * f;

    // collisions with decor + bounds
    for (const d of decor) {
      const r = 22 * d.s, ox = player.x - d.x, oy = player.y - d.y, dd = Math.hypot(ox, oy);
      if (dd < r + 14 && dd > 0) { const push = (r + 14 - dd) / dd; player.x += ox * push; player.y += oy * push; }
    }
    player.x = clamp(player.x, 20, WORLD.w - 20);
    player.y = clamp(player.y, 20, WORLD.h - 20);

    const speed = Math.hypot(player.vx, player.vy);
    if (speed > 0.3) player.angle = Math.atan2(player.vy, player.vx);
    player.bob += dt * 0.005;

    // thruster particles
    if (speed > 1.2 && Math.random() < (boostHeld ? 0.9 : 0.5)) {
      particles.push({
        x: player.x - Math.cos(player.angle) * 16, y: player.y - Math.sin(player.angle) * 16 + 4,
        vx: -player.vx * 0.2 + (Math.random() - 0.5), vy: -player.vy * 0.2 + (Math.random() - 0.5),
        life: 1, r: boostHeld ? 3 : 2
      });
    }

    // chips
    for (const c of chips) {
      if (state.chips.includes(c.name)) continue;
      if (Math.hypot(c.x - player.x, c.y - player.y) < CHIP_R) {
        state.chips.push(c.name);
        save();
        sfx.chip();
        burst(c.x, c.y, 14);
        floatText(c.x, c.y - 30, `+ ${c.label}`);
        syncHUD();
      }
    }

    // nearest station
    nearStation = null;
    let best = INTERACT_R;
    for (const s of stations) {
      const d = Math.hypot(s.x - player.x, s.y - player.y);
      if (d < best) { best = d; nearStation = s; }
    }
    if (openStation && Math.hypot(openStation.x - player.x, openStation.y - player.y) > INTERACT_R * 2.2) closeCard();
    ui.action.classList.toggle('ready', !!nearStation && !openStation);

    // camera (shifted so an open card doesn't hide the station)
    let offX = 0, offY = 0;
    if (openStation) { if (vw > 900) offX = 220 / zoom; else offY = cardEl.offsetHeight / 2 / zoom; }
    const tx = clamp(player.x - vw / zoom / 2 + player.vx * 18 + offX, 0, Math.max(0, WORLD.w - vw / zoom));
    const ty = clamp(player.y - vh / zoom / 2 + player.vy * 18 + offY, 0, Math.max(0, WORLD.h - vh / zoom));
    const ck = 1 - Math.pow(0.9, f);
    cam.x = lerp(cam.x, tx, ck); cam.y = lerp(cam.y, ty, ck);

    // particles
    particles = particles.filter(p => (p.life -= 0.025 * f) > 0);
    particles.forEach(p => { p.x += p.vx * f; p.y += p.vy * f; p.vx *= 0.95; p.vy *= 0.95; });
    floaters = floaters.filter(p => (p.life -= 0.012 * f) > 0);
    floaters.forEach(p => { p.y -= 0.6 * f; });
    confetti = confetti.filter(p => (p.life -= 0.006 * f) > 0 && p.y < vh + 20);
    confetti.forEach(p => { p.x += p.vx * f; p.y += p.vy * f; p.vy += 0.35 * f; p.vx *= 0.99; p.rot += p.vr * f; });

    // HUD text
    ui.time.textContent = fmtTime(state.elapsed);
    const hint = ui.hint;
    const touch = IS_TOUCH;
    const msg = nearStation && !openStation
      ? `${touch ? g('tapE') : g('pressE')} ${g('toOpen')} <b>${esc(nearStation.label)}</b>`
      : (touch ? g('hintTouch') : g('hintKeys'));
    if (hint.dataset.msg !== msg) { hint.innerHTML = msg; hint.dataset.msg = msg; }
  }

  function inView(x, y, m = 80) {
    return x > cam.x - m && x < cam.x + vw / zoom + m && y > cam.y - m && y < cam.y + vh / zoom + m;
  }

  function draw(t) {
    const C = colors;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, vw, vh);

    ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -cam.x * dpr * zoom, -cam.y * dpr * zoom);

    // grid
    const g = 80, x0 = Math.floor(cam.x / g) * g, y0 = Math.floor(cam.y / g) * g;
    const x1 = cam.x + vw / zoom, y1 = cam.y + vh / zoom;
    ctx.strokeStyle = `rgba(${C.acc},0.05)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = x0; x < x1; x += g) { ctx.moveTo(x, cam.y); ctx.lineTo(x, y1); }
    for (let y = y0; y < y1; y += g) { ctx.moveTo(cam.x, y); ctx.lineTo(x1, y); }
    ctx.stroke();
    // grid dots at intersections
    ctx.fillStyle = `rgba(${C.acc},0.12)`;
    for (let x = x0; x < x1; x += g * 2) for (let y = y0; y < y1; y += g * 2) ctx.fillRect(x - 1, y - 1, 2, 2);

    // world border
    ctx.strokeStyle = `rgba(${C.acc},0.25)`;
    ctx.setLineDash([12, 10]);
    ctx.strokeRect(8, 8, WORLD.w - 16, WORLD.h - 16);
    ctx.setLineDash([]);

    // zone labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 96px "Space Mono", monospace';
    ctx.fillStyle = `rgba(${C.fg},0.035)`;
    zones.forEach(z => { if (inView(z.x, z.y, 500)) ctx.fillText(z.t, z.x, z.y); });

    // road
    const path = () => { ctx.beginPath(); road.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    path(); ctx.strokeStyle = `rgba(${C.fg},0.06)`; ctx.lineWidth = 78; ctx.stroke();
    path(); ctx.strokeStyle = C.light ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.35)'; ctx.lineWidth = 66; ctx.stroke();
    path(); ctx.strokeStyle = `rgba(${C.acc},0.28)`; ctx.lineWidth = 2; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 0.03; ctx.stroke();
    ctx.setLineDash([]);

    // lit progress: road up to the furthest visited station glows
    let furthest = -1;
    stations.forEach((s, i) => { if (state.visited.includes(s.id)) furthest = i; });
    if (furthest > 0) {
      const end = furthest * SEG;
      ctx.beginPath();
      for (let i = 0; i <= end; i++) i ? ctx.lineTo(road[i].x, road[i].y) : ctx.moveTo(road[i].x, road[i].y);
      ctx.strokeStyle = `rgba(${C.acc},0.85)`;
      ctx.lineWidth = 4;
      ctx.shadowColor = C.accent; ctx.shadowBlur = 16;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // decor
    for (const d of decor) {
      if (!inView(d.x, d.y)) continue;
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.scale(d.s, d.s);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath(); ctx.ellipse(0, 18, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
      if (d.kind === 'tree') {
        // low-poly circuit tree
        ctx.fillStyle = `rgba(${C.fg},0.14)`;
        ctx.fillRect(-2, 2, 4, 16);
        ctx.fillStyle = `rgba(${C.acc},0.10)`;
        ctx.strokeStyle = `rgba(${C.acc},0.35)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(20, 4); ctx.lineTo(-20, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(14, -14); ctx.lineTo(-14, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        // server pillar with blinking LED
        ctx.fillStyle = C.card;
        ctx.strokeStyle = `rgba(${C.fg},0.18)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-12, -34, 24, 50, 4); ctx.fill(); ctx.stroke();
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = `rgba(${C.fg},0.12)`; ctx.fillRect(-8, -28 + k * 14, 16, 2);
          const on = Math.sin(t * 0.004 + d.ph + k * 1.7) > 0.2;
          ctx.fillStyle = on ? C.accent : `rgba(${C.fg},0.15)`;
          ctx.fillRect(5, -24 + k * 14, 3, 3);
        }
      }
      ctx.restore();
    }

    // chips
    ctx.font = '600 11px "JetBrains Mono", monospace';
    for (const c of chips) {
      if (state.chips.includes(c.name) || !inView(c.x, c.y)) continue;
      const bob = Math.sin(t * 0.004 + c.phase) * 4;
      ctx.save();
      ctx.translate(c.x, c.y + bob);
      ctx.shadowColor = C.accent; ctx.shadowBlur = 18;
      ctx.rotate(t * 0.0015 + c.phase);
      ctx.fillStyle = `rgba(${C.acc},0.9)`;
      ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(11, 0); ctx.lineTo(0, 11); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = C.bg;
      ctx.fillRect(-3, -3, 6, 6);
      ctx.restore();
      ctx.fillStyle = `rgba(${C.fg},0.55)`;
      ctx.fillText(c.label, c.x, c.y + 26 + bob);
    }

    // stations
    for (const s of stations) {
      if (!inView(s.x, s.y, 140)) continue;
      const visited = state.visited.includes(s.id);
      const near = s === nearStation;
      const pulse = (Math.sin(t * 0.003 + s.x) + 1) / 2;
      ctx.save();
      ctx.translate(s.x, s.y);

      // platform shadow + base
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(0, 34, 48, 14, 0, 0, Math.PI * 2); ctx.fill();

      if (s.portal) {
        // swirling portal rings
        for (let k = 0; k < 3; k++) {
          ctx.strokeStyle = `rgba(${k % 2 ? C.acc2 : C.acc},${0.5 - k * 0.12})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(0, 0, 58 + k * 10, 58 + k * 10, t * 0.001 * (k % 2 ? -1 : 1), 0.2, Math.PI * 1.6);
          ctx.stroke();
        }
      }

      // pulse ring
      ctx.strokeStyle = `rgba(${C.acc},${(near ? 0.7 : 0.25) * (1 - pulse)})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 44 + pulse * 18, 0, Math.PI * 2); ctx.stroke();

      // disc
      const grd = ctx.createRadialGradient(0, -10, 4, 0, 0, 44);
      grd.addColorStop(0, visited ? `rgba(${C.acc},0.14)` : `rgba(${C.fg},0.12)`);
      grd.addColorStop(1, C.card);
      ctx.fillStyle = grd;
      ctx.strokeStyle = visited || near ? C.accent : `rgba(${C.fg},0.25)`;
      ctx.lineWidth = near ? 3 : 2;
      if (visited || near) { ctx.shadowColor = C.accent; ctx.shadowBlur = near ? 26 : 12; }
      ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;

      // station number
      ctx.font = '700 22px "Space Mono", monospace';
      ctx.fillStyle = C.text;
      ctx.fillText(s.num, 0, 2);

      // visited badge
      if (visited) {
        ctx.fillStyle = C.accent;
        ctx.beginPath(); ctx.arc(30, -30, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.light ? '#fff' : '#000';
        ctx.font = '700 13px sans-serif';
        ctx.fillText('✓', 30, -29);
      }

      // label
      ctx.font = '700 15px "JetBrains Mono", monospace';
      const w = ctx.measureText(s.label).width + 24;
      ctx.fillStyle = C.light ? 'rgba(255,255,255,0.92)' : 'rgba(8,10,15,0.8)';
      ctx.strokeStyle = visited ? `rgba(${C.acc},0.6)` : `rgba(${C.fg},0.15)`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(-w / 2, 52, w, 26, 13); ctx.fill(); ctx.stroke();
      ctx.fillStyle = visited ? C.accent : C.text;
      ctx.fillText(s.label, 0, 65);
      ctx.font = '400 11px "Space Mono", monospace';
      ctx.fillStyle = C.muted;
      ctx.fillText(s.sub, 0, 92);

      // interact prompt
      if (near && !openStation) {
        const y = -78 + Math.sin(t * 0.008) * 3;
        ctx.fillStyle = C.accent;
        ctx.beginPath(); ctx.roundRect(-46, y - 15, 92, 30, 15); ctx.fill();
        ctx.fillStyle = C.light ? '#fff' : '#000';
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText('[E] Open', 0, y + 1);
      }
      ctx.restore();
    }

    // move target marker
    if (moveTarget) {
      const r = 10 + Math.sin(t * 0.01) * 3;
      ctx.strokeStyle = `rgba(${C.acc},0.7)`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(moveTarget.x, moveTarget.y, r, 0, Math.PI * 2); ctx.stroke();
    }

    // particles
    for (const p of particles) {
      ctx.fillStyle = `rgba(${C.acc},${p.life * 0.8})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
    }

    drawPlayer(t);

    // fireflies
    for (const f of fireflies) {
      const x = f.x + Math.sin(t * 0.0005 * f.sp + f.ph) * 30, y = f.y + Math.cos(t * 0.0007 * f.sp + f.ph) * 20;
      if (!inView(x, y, 10)) continue;
      ctx.fillStyle = `rgba(${C.acc},${0.25 + Math.sin(t * 0.003 + f.ph) * 0.2})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // floating texts
    ctx.font = '700 14px "JetBrains Mono", monospace';
    for (const p of floaters) {
      ctx.fillStyle = `rgba(${C.acc},${p.life})`;
      ctx.fillText(p.text, p.x, p.y);
    }

    // ---------- screen space ----------
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGuide(t);
    drawJoystick();
    for (const p of confetti) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    drawMinimap();
  }

  function drawPlayer(t) {
    const C = colors;
    const bob = Math.sin(player.bob) * 3;
    ctx.save();
    ctx.translate(player.x, player.y);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.ellipse(0, 20, 14 - bob, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, bob - 4);
    // glow
    ctx.shadowColor = C.accent; ctx.shadowBlur = boostHeld ? 30 : 16;
    // body
    const grd = ctx.createRadialGradient(-5, -6, 2, 0, 0, 18);
    grd.addColorStop(0, C.light ? '#ffffff' : '#2a3142');
    grd.addColorStop(1, C.card);
    ctx.fillStyle = grd;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    // visor facing movement direction
    const fx = Math.cos(player.angle), fy = Math.sin(player.angle);
    ctx.fillStyle = C.accent;
    ctx.save();
    ctx.translate(fx * 6, fy * 5 - 1);
    ctx.beginPath(); ctx.roundRect(-9, -4, 18, 8, 4); ctx.fill();
    // eyes
    const blink = (t % 3200) < 120;
    ctx.fillStyle = C.light ? '#fff' : '#05070b';
    if (!blink) { ctx.fillRect(-5 + fx * 1.5, -2, 3, 4); ctx.fillRect(2 + fx * 1.5, -2, 3, 4); }
    ctx.restore();
    // antenna
    ctx.strokeStyle = `rgba(${C.fg},0.6)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -25); ctx.stroke();
    ctx.fillStyle = Math.sin(t * 0.01) > 0 ? C.accent : C.accent2;
    ctx.beginPath(); ctx.arc(0, -27, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawGuide(t) {
    const target = stations.find(s => !state.visited.includes(s.id));
    if (!target || openStation) return;
    const sx = (target.x - cam.x) * zoom, sy = (target.y - cam.y) * zoom;
    const C = colors;
    const m = 60;
    if (sx > m && sx < vw - m && sy > m && sy < vh - m) {
      // on screen: bouncing chevron above it
      const y = sy - 72 * zoom - 22 - Math.abs(Math.sin(t * 0.005)) * 8;
      if (target === nearStation) return;
      ctx.fillStyle = C.accent;
      ctx.beginPath(); ctx.moveTo(sx - 9, y - 6); ctx.lineTo(sx + 9, y - 6); ctx.lineTo(sx, y + 6); ctx.closePath(); ctx.fill();
      return;
    }
    const cx = vw / 2, cy = vh / 2;
    const a = Math.atan2(sy - cy, sx - cx);
    const ex = clamp(cx + Math.cos(a) * vw, m, vw - m), ey = clamp(cy + Math.sin(a) * vh, m + 40, vh - m - 40);
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(a);
    ctx.fillStyle = C.accent;
    ctx.shadowColor = C.accent; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-8, -11); ctx.lineTo(-3, 0); ctx.lineTo(-8, 11); ctx.closePath(); ctx.fill();
    ctx.restore();
    const dist = Math.round(Math.hypot(target.x - player.x, target.y - player.y) / 10);
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const label = `${g('nextArrow')} · ${target.label} · ${dist}m`;
    const lx = clamp(ex - Math.cos(a) * 34, 90, vw - 90), ly = clamp(ey - Math.sin(a) * 28, 20, vh - 20);
    const w = ctx.measureText(label).width + 16;
    ctx.fillStyle = C.light ? 'rgba(255,255,255,0.9)' : 'rgba(8,10,15,0.8)';
    ctx.beginPath(); ctx.roundRect(lx - w / 2, ly - 10, w, 20, 10); ctx.fill();
    ctx.fillStyle = C.accent;
    ctx.fillText(label, lx, ly + 1);
  }

  function drawJoystick() {
    if (!joy?.active) return;
    const C = colors;
    const m = Math.min(60, Math.hypot(joy.dx, joy.dy)), a = Math.atan2(joy.dy, joy.dx);
    ctx.strokeStyle = `rgba(${C.acc},0.4)`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 60, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(${C.acc},0.5)`;
    ctx.beginPath(); ctx.arc(joy.ox + Math.cos(a) * m, joy.oy + Math.sin(a) * m, 24, 0, Math.PI * 2); ctx.fill();
  }

  function drawMinimap() {
    const C = colors, W = mini.width, H = mini.height, sx = W / WORLD.w, sy = H / WORLD.h;
    mctx.clearRect(0, 0, W, H);
    mctx.fillStyle = C.light ? 'rgba(255,255,255,0.85)' : 'rgba(8,10,15,0.75)';
    mctx.fillRect(0, 0, W, H);
    mctx.strokeStyle = `rgba(${C.fg},0.25)`;
    mctx.lineWidth = 3;
    mctx.lineCap = 'round';
    mctx.beginPath();
    road.forEach((p, i) => i ? mctx.lineTo(p.x * sx, p.y * sy) : mctx.moveTo(p.x * sx, p.y * sy));
    mctx.stroke();
    chips.forEach(c => {
      if (state.chips.includes(c.name)) return;
      mctx.fillStyle = `rgba(${C.acc},0.6)`;
      mctx.fillRect(c.x * sx - 1, c.y * sy - 1, 2, 2);
    });
    stations.forEach(s => {
      mctx.fillStyle = state.visited.includes(s.id) ? C.accent : `rgba(${C.fg},0.45)`;
      mctx.beginPath(); mctx.arc(s.x * sx, s.y * sy, 3.2, 0, Math.PI * 2); mctx.fill();
    });
    mctx.strokeStyle = `rgba(${C.fg},0.5)`;
    mctx.lineWidth = 1;
    mctx.strokeRect(cam.x * sx, cam.y * sy, vw / zoom * sx, vh / zoom * sy);
    mctx.fillStyle = C.accent;
    mctx.shadowColor = C.accent; mctx.shadowBlur = 6;
    mctx.beginPath(); mctx.arc(player.x * sx, player.y * sy, 3.5, 0, Math.PI * 2); mctx.fill();
    mctx.shadowBlur = 0;
  }

  function loop(t) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(50, t - (lastT || t));
    lastT = t;
    if (colorTick++ % 30 === 0) readColors();
    update(dt, t);
    draw(t);
  }

  /* ---------------- open / close ---------------- */
  let lastFocus = null;
  function open(targetId) {
    if (!built) {
      load();
      buildWorld();
      buildDOM();
      built = true;
      spawn();
    }
    lastFocus = document.activeElement;
    document.body.classList.add('quest-open');
    root.classList.add('open');
    resize();
    readColors();
    syncHUD();
    running = true;
    lastT = 0;
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    window.addEventListener('blur', clearKeys);

    const target = targetId && stations.find(s => s.id === targetId);
    if (target) {
      startRun();
      warpTo(target);
    } else {
      introEl.hidden = state.started && state.visited.length > 0;
      snapCamera();
      if (introEl.hidden) canvas.focus?.(); else $('#qStart').focus();
    }
    raf = requestAnimationFrame(loop);
  }

  function clearKeys() { keys.clear(); boostHeld = false; }

  function close() {
    running = false;
    cancelAnimationFrame(raf);
    clearKeys();
    save();
    root?.classList.remove('open');
    document.body.classList.remove('quest-open');
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keyup', onKey);
    window.removeEventListener('blur', clearKeys);
    lastFocus?.focus?.();
  }

  /* Teaser on the page: an SVG mini-roadmap with a dot travelling along it. */
  function renderTeaser() {
    const host = document.getElementById('roadmapTeaser');
    if (!host) return;
    load();
    const st = buildStations();
    const pts = buildRoad(st);
    const sx = 600 / WORLD.w, sy = 340 / WORLD.h;
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${(p.x * sx).toFixed(1)},${(p.y * sy).toFixed(1)}`).join(' ');
    host.innerHTML = `
      <svg viewBox="0 0 600 340" class="rm-svg" role="img" aria-label="${g('preview')(st.length)}">
        <defs>
          <pattern id="rmGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" class="rm-grid"/></pattern>
        </defs>
        <rect width="600" height="340" fill="url(#rmGrid)"/>
        <path d="${d}" class="rm-road"/>
        <path d="${d}" class="rm-dash" id="rmPath"/>
        ${st.map((s, i) => `
          <g class="rm-node ${state.visited.includes(s.id) ? 'done' : ''}" transform="translate(${(s.x * sx).toFixed(1)},${(s.y * sy).toFixed(1)})" style="--i:${i}">
            <circle r="13"/>
            <text y="1">${s.num}</text>
            <text class="rm-label" y="27">${esc(s.label)}</text>
          </g>`).join('')}
        <circle r="5" class="rm-runner"><animateMotion dur="14s" repeatCount="indefinite" rotate="auto"><mpath href="#rmPath"/></animateMotion></circle>
      </svg>`;
    const stat = document.getElementById('roadmapStats');
    if (stat) {
      stat.innerHTML = `
        <div><b>${st.length}</b><span>${g('rmStations')}</span></div>
        <div><b>${DATA.skills.length}</b><span>${g('rmChips')}</span></div>
        <div><b>${state.best ? fmtTime(state.best) : '--:--'}</b><span>${g('rmBest')}</span></div>
        <div><b>${state.visited.length}/${st.length}</b><span>${g('rmFound')}</span></div>`;
    }
  }

  // Language switch: drop the built game so it is rebuilt in the new language next time it opens.
  document.addEventListener('langchange', () => {
    if (!built) return;
    if (running) close();
    root?.remove();
    root = null;
    built = false;
  });

  window.Quest = { open, close, renderTeaser };
})();
