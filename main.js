/* All site content lives here. Keep it in sync with the CVs: Documents/hussamCV.pdf (French) and Documents/hussamCV-en.pdf (English).
   Text that changes with the language is written as { en: "...", fr: "..." };
   L(value) in i18n.js picks the right one. */
const DATA = {
  personal: {
    name: "Hussam Majid",
    title: { en: "Computer Science student, EPITECH Lyon", fr: "Étudiant en informatique, EPITECH Lyon" },
    status: { en: "Looking for a 4-month internship from April", fr: "Recherche un stage de 4 mois à partir d'avril" },
    tagline: {
      en: "Web development, automation and applied AI, with a focus on tests, code review and documentation.",
      fr: "Développement web, automatisation et IA appliquée, avec une attention particulière aux tests, à la revue de code et à la documentation."
    },
    location: "Lyon, France",
    email: "hussamaghwan@gmail.com",
    social: {
      github: "https://github.com/HM-019",
      linkedin: "https://www.linkedin.com/in/hussam-majid-30a9b1333"
    },
    about: [
      {
        en: "I'm a second-year Computer Science student at EPITECH Lyon. I'm mostly interested in web development, automation and applied AI.",
        fr: "Je suis en deuxième année du Bachelor Informatique à EPITECH Lyon. Je m'intéresse surtout au développement web, à l'automatisation et à l'IA appliquée."
      },
      {
        en: "I'm comfortable working from the front-end to the back-end, I use Docker day to day, and I care about software quality: tests, code review and clear documentation.",
        fr: "Je suis à l'aise du front-end au back-end, j'utilise Docker au quotidien et je tiens à la qualité logicielle : tests, revue de code et documentation claire."
      },
      {
        en: "I'm looking for a 4-month internship starting in April, to work on real projects inside a technical team.",
        fr: "Je recherche un stage de 4 mois à partir d'avril, pour travailler sur des projets concrets au sein d'une équipe technique."
      }
    ],
    languages: [
      { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
      { name: { en: "English", fr: "Anglais" }, level: { en: "Fluent", fr: "Courant" } },
      { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Fluent", fr: "Courant" } }
    ],
    softSkills: [
      { en: "Analytical and logical thinking", fr: "Esprit d'analyse et de logique" },
      { en: "Autonomous, rigorous and motivated", fr: "Autonome, rigoureux et motivé" },
      { en: "Team player, easy to work with", fr: "Esprit d'équipe, bon relationnel" },
      { en: "Adaptable, used to multicultural settings", fr: "Adaptable, habitué aux environnements multiculturels" },
      { en: "Careful about tests and clear documentation", fr: "Attentif aux tests et à une documentation claire" }
    ]
  },

  /* `group` is a stable id (also used by the game's skill chips); `label` is what is shown. */
  skills: [
    { group: "Languages", label: { en: "Languages", fr: "Langages" },
      items: ["Python", "Java", "JavaScript", "PHP", "SQL", "Bash", "HTML / CSS"] },
    { group: "Web & frameworks", label: { en: "Web & frameworks", fr: "Web & frameworks" },
      items: ["React", "Vite", "Tailwind CSS", "Node.js", "Electron", { en: "REST APIs", fr: "API REST" }, "AJAX"] },
    { group: "Data", label: { en: "Data", fr: "Données" },
      items: ["PostgreSQL", { en: "Relational SQL", fr: "SQL relationnel" }, { en: "RSS feeds", fr: "Flux RSS" }] },
    { group: "DevOps & tools", label: { en: "DevOps & tools", fr: "DevOps & outils" },
      items: ["Docker", "Docker Compose", "Git / GitHub", "Linux", "CI", "n8n"] },
    { group: "AI", label: { en: "AI", fr: "IA" },
      items: [{ en: "AI agents", fr: "Agents IA" }, "Tool calling", { en: "Ollama (local LLMs)", fr: "Ollama (LLM en local)" }] },
    { group: "Quality & testing", label: { en: "Quality & testing", fr: "Qualité & tests" },
      items: ["Vitest", "ESLint", "Prettier", { en: "Refactoring", fr: "Refactorisation" }] },
    { group: "Security", label: { en: "Security", fr: "Sécurité" },
      items: ["OSINT", { en: "SSRF protection", fr: "Protection SSRF" }, { en: "GDPR", fr: "RGPD" }] }
  ],

  education: [
    {
      period: { en: "2025 – present", fr: "2025 – aujourd'hui" },
      title: { en: "Bachelor in Computer Science", fr: "Bachelor Informatique" },
      school: "EPITECH Lyon",
      note: { en: "Project-based learning, currently in 2nd year.", fr: "Pédagogie par projets, actuellement en 2e année." }
    },
    {
      period: "2020 – 2022",
      title: { en: "Licence 1 in Computer Science", fr: "Licence 1 Informatique" },
      school: "INU Champollion",
      note: "France"
    },
    {
      period: "2018 – 2019",
      title: "IGCSE",
      school: "Roots International School",
      note: { en: "Egypt", fr: "Égypte" }
    }
  ],

  /* README files: README.md in English, README.fr.md in French. */
  projects: [
    {
      short: "SupportDesk",
      title: { en: "SupportDesk: monitoring, attacking and securing a web app", fr: "SupportDesk : surveiller, attaquer et sécuriser une application web" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "We put a deliberately vulnerable help desk app under Wazuh, Prometheus and Grafana, wrote scripts to attack it, then fixed what we found.",
        fr: "Nous avons placé une application de support volontairement vulnérable sous Wazuh, Prometheus et Grafana, écrit des scripts pour l'attaquer, puis corrigé ce que nous avions trouvé."
      },
      points: [
        { en: "Custom Wazuh detection rules and a Grafana dashboard of alerts by severity, event type and source IP.",
          fr: "Des règles de détection Wazuh écrites par l'équipe et un tableau de bord Grafana des alertes par gravité, type d'événement et IP source." },
        { en: "An attack script that proves each flaw with evidence: SQL injection, stored XSS, IDOR, SSRF, path traversal.",
          fr: "Un script d'attaque qui prouve chaque faille : injection SQL, XSS stockée, IDOR, SSRF, path traversal." },
        { en: "19 fixes, one commit each: findings went from 22 to 5, and all 23 functional tests still pass.",
          fr: "19 correctifs, un commit chacun : de 22 à 5 alertes du scanner, et les 23 tests fonctionnels passent toujours." }
      ],
      stack: ["Node.js", "Express", "Wazuh", "Prometheus", "Grafana", "Docker Compose"],
      logo: "Projects/supportdesk/logo.svg", screenshots: [],
      readme: "Projects/supportdesk/README", code: null
    },
    {
      short: "Persona",
      title: { en: "Persona: a newsletter you set up by chatting", fr: "Persona : une newsletter qui se configure en discutant" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "No interface, just a chatbot. It creates your account, learns your topics and preferred hour, and emails you a daily digest with links and short summaries.",
        fr: "Pas d'interface, seulement un chatbot. Il crée votre compte, retient vos sujets et votre heure préférée, puis vous envoie chaque jour un résumé avec des liens."
      },
      points: [
        { en: "Six n8n workflows: chat routing, login, newsletter building, feed checks, hourly schedule, unsubscribe.",
          fr: "Six workflows n8n : routage du chat, connexion, création de la newsletter, vérification des flux, planification horaire, désinscription." },
        { en: "Plain rules run before the AI, passwords never reach the model, and user ids come from the session, never from the model.",
          fr: "Des règles simples passent avant l'IA, les mots de passe n'atteignent jamais le modèle et l'identifiant vient de la session, jamais du modèle." },
        { en: "Local models in Ollama and 841 RSS feeds sorted into 66 themes.",
          fr: "Des modèles locaux avec Ollama et 841 flux RSS classés en 66 thèmes." }
      ],
      stack: ["n8n", "Ollama", "PostgreSQL", "Docker Compose", "RSS"],
      logo: "Projects/persona/logo.svg",
      screenshots: ["Projects/persona/1.webp", "Projects/persona/2.webp", "Projects/persona/3.webp", "Projects/persona/4.webp"],
      readme: "Projects/persona/README", code: null
    },
    {
      short: "CodeWash",
      title: { en: "CodeWash: taking over a vibe-coded game", fr: "CodeWash : reprendre un jeu codé à l'arrache" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "An educational game nobody could safely change. We locked in its behaviour with tests, cleaned it up, documented it, then added features.",
        fr: "Un jeu éducatif que personne ne pouvait modifier sans risque. Nous avons figé son comportement avec des tests, nettoyé et documenté le code, puis ajouté des fonctionnalités."
      },
      points: [
        { en: "Close to 500 characterisation tests, coverage thresholds and one check that must pass before every merge.",
          fr: "Près de 500 tests de caractérisation, des seuils de couverture et une vérification obligatoire avant chaque merge." },
        { en: "Main file cut from about 1,500 to 470 lines, a 41-entry debt register and six architecture decision records.",
          fr: "Fichier principal réduit d'environ 1 500 à 470 lignes, un registre de 41 dettes techniques et six ADR." },
        { en: "Added FR/EN translation, six themes, a trivia quiz, bug reports and a Windows build with Electron.",
          fr: "Ajout de la traduction FR/EN, de six thèmes, d'un quiz, du signalement de bugs et d'une version Windows avec Electron." }
      ],
      stack: ["React", "Vite", "Electron", "Vitest", "ESLint"],
      logo: "Projects/codewash/logo.svg",
      screenshots: ["Projects/codewash/1.webp", "Projects/codewash/2.webp", "Projects/codewash/3.webp", "Projects/codewash/4.webp"],
      readme: "Projects/codewash/README", code: null
    },
    {
      short: "Shoot Them",
      title: { en: "Shoot Them: a shoot 'em up in JavaFX", fr: "Shoot Them : un shoot 'em up en JavaFX" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "A vertical 2D shooter with 25 rounds, five bosses, unlockable weapons and power-ups, built to practise object-oriented design.",
        fr: "Un shooter 2D vertical avec 25 manches, cinq boss, des armes à débloquer et des bonus, pour pratiquer la conception orientée objet."
      },
      points: [
        { en: "Strict MVC: the model never imports JavaFX, so every game rule is tested without a window.",
          fr: "MVC strict : le modèle n'importe jamais JavaFX, donc chaque règle du jeu se teste sans fenêtre." },
        { en: "Template Method for enemies and Strategy for weapons and meteorite paths.",
          fr: "Template Method pour les ennemis, Strategy pour les armes et les trajectoires des météorites." },
        { en: "100 JUnit tests, and the build fails if model coverage drops below 80%.",
          fr: "100 tests JUnit, et le build échoue si la couverture du modèle passe sous 80 %." }
      ],
      stack: ["Java 17", "JavaFX", "Maven", "JUnit 5", "JaCoCo"],
      logo: "Projects/shootthem/logo.svg",
      screenshots: ["Projects/shootthem/1.webp", "Projects/shootthem/2.webp", "Projects/shootthem/3.webp", "Projects/shootthem/4.webp", "Projects/shootthem/5.webp"],
      readme: "Projects/shootthem/README", code: null
    },
    {
      short: "Needle in a Haystack",
      title: { en: "Needle in a Haystack: an OSINT investigation", fr: "Needle in a Haystack : une enquête OSINT" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "Someone was using a client's car. The job was to find out who, using only public sources and without contacting anyone.",
        fr: "Quelqu'un utilisait la voiture d'un client. Il fallait découvrir qui, uniquement à partir de sources publiques et sans contacter personne."
      },
      points: [
        { en: "Followed the intelligence cycle and tested seven hypotheses, each with a stated confidence level.",
          fr: "Suivi du cycle du renseignement et test de sept hypothèses, chacune avec un niveau de confiance." },
        { en: "Delivered a client report, a Mermaid mind map and 55 dated screenshots, each linked to its source.",
          fr: "Livraison d'un rapport client, d'une carte mentale Mermaid et de 55 captures datées, chacune liée à sa source." }
      ],
      stack: ["OSINT", { en: "Source analysis", fr: "Analyse de sources" }, { en: "Report writing", fr: "Rédaction de rapport" }],
      logo: "Projects/needle/logo.svg", screenshots: [],
      readme: "Projects/needle/README", code: null
    },
    {
      short: "CineBot",
      title: { en: "CineBot: film recommendations from a local model", fr: "CineBot : des recommandations de films par un modèle local" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "A chatbot that suggests films and series from a conversation, available on a web page and as a Discord bot.",
        fr: "Un chatbot qui propose des films et des séries à partir d'une conversation, disponible sur une page web et en bot Discord."
      },
      points: [
        { en: "Retrieval-augmented generation: film data is embedded and searched before LLaMA 3.2 writes the answer.",
          fr: "Génération augmentée par la recherche : les données de films sont vectorisées et interrogées avant que LLaMA 3.2 ne rédige la réponse." },
        { en: "The model runs locally through Ollama, behind a Flask API shared by the web page and the Discord bot.",
          fr: "Le modèle tourne en local avec Ollama, derrière une API Flask partagée par la page web et le bot Discord." },
        { en: "Everything starts with Docker.",
          fr: "L'ensemble se lance avec Docker." }
      ],
      stack: ["Python", "Flask", "LlamaIndex", "Ollama", "Docker"],
      logo: "Projects/project1/logo.svg",
      screenshots: ["Projects/project1/1.png", "Projects/project1/2.png", "Projects/project1/3.png"],
      readme: "Projects/project1/README", code: null
    },
    {
      short: "TARDIS",
      title: { en: "TARDIS: predicting SNCF train delays", fr: "TARDIS : prédire les retards de la SNCF" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "A Streamlit dashboard built on historical SNCF data, with a model that estimates how late a train will be.",
        fr: "Un tableau de bord Streamlit construit sur l'historique de la SNCF, avec un modèle qui estime le retard d'un train."
      },
      points: [
        { en: "Cleaning and feature engineering on the raw railway data with Pandas and NumPy.",
          fr: "Nettoyage et préparation des données ferroviaires brutes avec Pandas et NumPy." },
        { en: "A scikit-learn regression model that predicts the length of a delay.",
          fr: "Un modèle de régression scikit-learn qui prédit la durée d'un retard." },
        { en: "Charts of delay distributions, route comparisons and a map of the stations.",
          fr: "Des graphiques sur la répartition des retards, une comparaison des trajets et une carte des gares." }
      ],
      stack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
      logo: "Projects/project2/logo.svg",
      screenshots: ["Projects/project2/1.png", "Projects/project2/2.png", "Projects/project2/3.png", "Projects/project2/4.png"],
      readme: "Projects/project2/README", code: null
    },
    {
      short: "Job Aggregator",
      title: { en: "Job Aggregator: internships and jobs in one place", fr: "Job Aggregator : stages et emplois au même endroit" },
      context: { en: "EPITECH project", fr: "Projet EPITECH" },
      summary: {
        en: "A platform for students that collects job and internship offers from the WeLoveDevs API and lets you filter and save them.",
        fr: "Une plateforme pour étudiants qui récupère les offres de stage et d'emploi de l'API WeLoveDevs et permet de les filtrer et de les enregistrer."
      },
      points: [
        { en: "A Node.js REST API with JWT login, user and admin roles, and a MySQL database.",
          fr: "Une API REST Node.js avec connexion JWT, rôles utilisateur et administrateur, et une base MySQL." },
        { en: "A Python pipeline that collects the offers and normalises them before they are stored.",
          fr: "Un pipeline Python qui récupère les offres et les normalise avant de les enregistrer." },
        { en: "A small Flask service that translates offers locally with Argos Translate.",
          fr: "Un petit service Flask qui traduit les offres en local avec Argos Translate." }
      ],
      stack: ["Node.js", "Express", "MySQL", "Python", "Docker"],
      logo: "Projects/project3/logo.svg",
      screenshots: ["Projects/project3/1.png", "Projects/project3/2.png", "Projects/project3/3.png", "Projects/project3/4.png"],
      readme: "Projects/project3/README", code: null
    }
  ]
};

const ICONS = {
  github: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  file: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
};

function initials(name) { return name.split(' ').map(w => w[0]).join(''); }

function renderPersonal(data) {
  const p = data.personal;
  document.getElementById('navName').textContent = initials(p.name);
  const names = p.name.split(' ');
  document.getElementById('heroFirst').textContent = names[0];
  document.getElementById('heroLast').textContent = names.slice(1).join(' ');
  document.getElementById('heroBadgeText').textContent = L(p.status);
  document.getElementById('heroRole').textContent = L(p.title);
  document.getElementById('heroTagline').textContent = L(p.tagline);

  document.getElementById('heroStats').innerHTML = [
    { num: t('stat.year'), label: t('stat.yearLabel') },
    { num: data.projects.length, label: t('stat.projects') },
    { num: p.languages.length, label: t('stat.langs') }
  ].map(s => `<div class="stat-card"><div class="stat-number">${s.num}</div><div class="stat-label">${s.label}</div></div>`).join('');

  document.getElementById('aboutTextCol').innerHTML = `
    <div class="about-text">${p.about.map(x => `<p>${L(x)}</p>`).join('')}</div>
  `;

  document.getElementById('aboutSide').innerHTML = `
    <div class="about-photo"><img src="Documents/hussamimg.jpg" alt="${t('about.photo')}"/></div>
    <dl class="facts">
      <div><dt>${t('fact.based')}</dt><dd>${p.location}</dd></div>
      <div><dt>${t('fact.studying')}</dt><dd>${t('fact.studyingValue')}</dd></div>
      <div><dt>${t('fact.looking')}</dt><dd>${t('fact.lookingValue')}</dd></div>
      <div><dt>${t('fact.interests')}</dt><dd>${t('fact.interestsValue')}</dd></div>
      <div><dt>${t('fact.langs')}</dt><dd>${p.languages.map(l => L(l.name)).join(', ')}</dd></div>
    </dl>
  `;

  document.getElementById('contactInfo').innerHTML = `
    <div class="contact-email-card">
      <p class="contact-kicker">${t('contact.email')}</p>
      <a href="mailto:${p.email}">${p.email}</a>
      <p>${t('contact.based')}</p>
    </div>
    <div class="social-row">
      <a href="${p.social.github}" class="social-btn" target="_blank" rel="noopener noreferrer">
        <div class="social-icon">${ICONS.github}</div>
        <div class="social-btn-text"><span>GitHub</span><span>HM-019</span></div>
      </a>
      <a href="${p.social.linkedin}" class="social-btn" target="_blank" rel="noopener noreferrer">
        <div class="social-icon">${ICONS.linkedin}</div>
        <div class="social-btn-text"><span>LinkedIn</span><span>${p.name}</span></div>
      </a>
      <a href="${cvUrl()}" download class="social-btn">
        <div class="social-icon">${ICONS.file}</div>
        <div class="social-btn-text"><span>CV</span><span>${t('contact.cvSub')}</span></div>
      </a>
    </div>
  `;

  document.getElementById('footerName').textContent = initials(p.name);
  document.getElementById('footerCopy').textContent = `© ${new Date().getFullYear()} ${p.name}, ${p.location}`;
  document.getElementById('footerLinks').innerHTML = `
    <a href="${p.social.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="${p.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <a href="mailto:${p.email}">${t('contact.email')}</a>
  `;
}

function renderSkills(skills) {
  document.getElementById('skillsList').innerHTML = skills.map(g => `
    <div class="skill-group reveal">
      <h3>${L(g.label)}</h3>
      <ul>${g.items.map(i => `<li>${L(i)}</li>`).join('')}</ul>
    </div>
  `).join('');
}

/* Logos are SVG files; they are inlined so their accent strokes follow the theme. */
const svgCache = {};
function loadLogos(root = document) {
  root.querySelectorAll('[data-logo]').forEach(el => {
    const url = el.dataset.logo;
    (svgCache[url] = svgCache[url] || fetch(url).then(r => r.ok ? r.text() : ''))
      .then(svg => { el.innerHTML = svg; el.removeAttribute('data-logo'); })
      .catch(() => {});
  });
}

function projectLinks(proj, i) {
  return `
    ${proj.readme ? `<button class="btn-link btn-demo" onclick="event.stopPropagation();openReadme(${i})">${t('proj.readme')}</button>` : ''}
    ${proj.screenshots.length ? `<button class="btn-link" onclick="event.stopPropagation();openLightbox(${i})">${t('proj.shots')}</button>` : ''}
    ${proj.code ? `<a href="${proj.code}" class="btn-link" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">GitHub</a>` : ''}`;
}

function renderProjects(projects) {
  document.getElementById('projectsList').innerHTML = projects.map((proj, i) => `
    <article class="project-card reveal" style="transition-delay:${(i % 2) * 0.06}s;" onclick="openReadme(${i})">
      <div class="project-img project-logo-wrap">
        <span class="project-num">${String(i + 1).padStart(2, '0')}</span>
        <div class="project-logo" data-logo="${proj.logo}" role="img" aria-label="${proj.short} ${t('proj.logo')}"></div>
      </div>
      <div class="project-body">
        <div class="project-tags"><span class="tag">${L(proj.context)}</span></div>
        <h3 class="project-title">${L(proj.title)}</h3>
        <p class="project-desc">${L(proj.summary)}</p>
        <ul class="project-points">${proj.points.map(pt => `<li>${L(pt)}</li>`).join('')}</ul>
        <div class="project-tech">${proj.stack.map(s => `<span>${L(s)}</span>`).join('')}</div>
        <div class="project-links">${projectLinks(proj, i)}
          <button class="btn-link" onclick="event.stopPropagation();window.Quest&&Quest.open('project-${i}')" title="${t('proj.questTitle')}">${t('proj.quest')}</button>
        </div>
      </div>
    </article>
  `).join('');
  loadLogos();
}

function renderEducation(data) {
  document.getElementById('eduTimeline').innerHTML = data.education.map(e => `
    <li class="edu-item">
      <div class="edu-period">${L(e.period)}</div>
      <h3>${L(e.title)}</h3>
      <div class="edu-school">${e.school}</div>
      <p>${L(e.note)}</p>
    </li>
  `).join('');

  const p = data.personal;
  document.getElementById('eduSide').innerHTML = `
    <div class="side-card">
      <h3>${t('edu.langs')}</h3>
      <ul class="lang-list">${p.languages.map(l => `<li><span>${L(l.name)}</span><span>${L(l.level)}</span></li>`).join('')}</ul>
    </div>
    <div class="side-card">
      <h3>${t('edu.work')}</h3>
      <ul class="plain-list">${p.softSkills.map(s => `<li>${L(s)}</li>`).join('')}</ul>
    </div>
  `;
}

/* Welcome bar: shown until the visitor closes it. */
function initWelcome() {
  const bar = document.getElementById('welcomeBar');
  if (!bar) return;
  let closed = false;
  try { closed = localStorage.getItem('hm-welcome-closed') === '1'; } catch (e) { /* ignore */ }
  if (closed) { bar.remove(); return; }
  bar.hidden = false;
  document.body.classList.add('has-welcome');
  // The nav sits under the bar; the bar's height changes with wrapping and language.
  const fit = () => document.body.style.setProperty('--welcome-h', bar.offsetHeight + 'px');
  fit();
  window.addEventListener('resize', fit);
  document.addEventListener('langchange', () => requestAnimationFrame(fit));
  bar.querySelector('.welcome-close').addEventListener('click', () => {
    try { localStorage.setItem('hm-welcome-closed', '1'); } catch (e) { /* ignore */ }
    document.body.classList.remove('has-welcome');
    window.removeEventListener('resize', fit);
    bar.remove();
  });
}

/* Everything that depends on the language. Called on load and on 'langchange'. */
function renderAll() {
  document.documentElement.lang = getLang();
  applyI18n();
  renderPersonal(DATA);
  renderSkills(DATA.skills);
  renderProjects(DATA.projects);
  renderEducation(DATA);
  if (window.Quest) Quest.renderTeaser();
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/* Hero background: 'particles' (interactive network), 'matrix' (code rain) or 'none'.
   Reads window.SITE_PREFS.bg so the customize panel can switch it live. */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  const hero = document.getElementById('home');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], drops = [], visible = true;
  const mouse = { x: -9999, y: -9999 };
  const glyphs = 'アカサタナハマヤラワ01<>/{}[]=+*#$HM'.split('');

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    drops = Array.from({ length: Math.ceil(W / 22) }, () => Math.random() * -H / 16);
  }
  resize();
  window.addEventListener('resize', resize);
  hero.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5, alpha: Math.random() * 0.5 + 0.1
    });
  }

  function drawParticles(rgb) {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
      if (d < 160 && d > 1) { p.vx += dx / d * 0.012; p.vy += dy / d * 0.012; }
      const sp = Math.hypot(p.vx, p.vy);
      if (sp > 0.9) { p.vx *= 0.9 / sp; p.vy *= 0.9 / sp; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},${p.alpha})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${rgb},${0.08 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
      const md = Math.hypot(particles[i].x - mouse.x, particles[i].y - mouse.y);
      if (md < 160) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${rgb},${0.18 * (1 - md / 160)})`;
        ctx.stroke();
      }
    }
  }

  let last = 0;
  function drawMatrix(rgb, t) {
    if (t - last < 50) return;
    last = t;
    ctx.fillStyle = `rgba(${cssVar('--bg-rgb')},0.12)`;
    ctx.fillRect(0, 0, W, H);
    ctx.font = '14px "JetBrains Mono", monospace';
    drops.forEach((y, i) => {
      ctx.fillStyle = `rgba(${rgb},${Math.random() * 0.3 + 0.12})`;
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * 22, y * 16);
      drops[i] = y * 16 > H && Math.random() > 0.96 ? 0 : y + 1;
    });
  }

  let mode = null;
  function frame(t) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const prefs = window.SITE_PREFS || {};
    const want = prefs.reducedMotion ? 'none' : (prefs.bg || 'particles');
    if (want !== mode) { mode = want; ctx.clearRect(0, 0, W, H); }
    const rgb = cssVar('--accent-rgb') || '124,255,196';
    if (mode === 'particles') drawParticles(rgb);
    else if (mode === 'matrix') drawMatrix(rgb, t);
  }
  requestAnimationFrame(frame);
}

let revealObs = null;
function revealOnScroll() {
  revealObs = revealObs || new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObs.observe(el));
}

function initNav() {
  const nav      = document.getElementById('nav');
  const backTop  = document.getElementById('backTop');
  const progBar  = document.getElementById('progressBar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const total   = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', scrollY > 60);
    backTop.classList.toggle('visible', scrollY > 400);
    progBar.style.width = (scrollY / total * 100) + '%';
    let current = '';
    sections.forEach(s => { if (scrollY >= s.offsetTop - 200) current = s.id; });
    navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
  });

  const toggle = document.getElementById('mobileToggle');
  const mobNav = document.getElementById('mobile-nav');
  toggle.addEventListener('click', () => {
    const open = mobNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.mob-link').forEach(a => {
    a.addEventListener('click', () => mobNav.classList.remove('open'));
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

/* Contact form, sent with FormSubmit's AJAX endpoint (https://formsubmit.co/ajax/<email>).
   The plain endpoint in the form's action answers with an HTML page whatever happens
   (including "this form needs activation"), so it can't tell us whether a message was
   delivered. The AJAX endpoint answers JSON with a `success` field, which is checked here.
   The very first message triggers an activation email from FormSubmit to the address;
   messages are only delivered once the "Activate Form" link in it has been clicked. */
function initForm() {
  const form = document.getElementById('contactForm');
  const endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const done = () => {
      success.textContent = t('form.ok');
      success.style.display = 'block';
      form.reset();
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    };
    // Honeypot filled in => bot. Pretend it worked, but send nothing.
    if (form.elements['_honey'] && form.elements['_honey'].value) { done(); return; }
    const btn = form.querySelector('.btn-submit');
    btn.disabled = true;
    btn.textContent = t('form.sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'HTTP ' + res.status);
      done();
    } catch (error) {
      console.warn('Contact form:', error.message);
      alert(t('form.fail') + ' ' + DATA.personal.email);
    }
    btn.disabled = false;
    btn.textContent = t('form.send');
  });
}

function openLightbox(projectIndex) {
  const screenshots = DATA.projects[projectIndex].screenshots;
  let current = 0;

  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;
    display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;
  `;

  overlay.innerHTML = `
    <button onclick="document.getElementById('lightbox').remove()" style="
      position:absolute;top:24px;right:32px;background:none;border:none;
      color:#fff;font-size:2rem;cursor: url('Documents/hand_cursor.png') 4 4, pointer;font-family:inherit;
    ">✕</button>
    <div style="display:flex;align-items:center;gap:24px;">
      <button id="lb-prev" style="background:none;border:1px solid rgba(255,255,255,0.2);
        color:#fff;width:44px;height:44px;border-radius:50%;font-size:1.2rem;cursor: url('Documents/hand_cursor.png') 4 4, pointer;">‹</button>
      <img id="lb-img" src="${screenshots[0]}" style="
        max-width:80vw;max-height:70vh;border-radius:12px;object-fit:contain;
        border:1px solid rgba(var(--accent-rgb),0.2);
      "/>
      <button id="lb-next" style="background:none;border:1px solid rgba(255,255,255,0.2);
        color:#fff;width:44px;height:44px;border-radius:50%;font-size:1.2rem;cursor: url('Documents/hand_cursor.png') 4 4, pointer;">›</button>
    </div>
    <div id="lb-dots" style="display:flex;gap:8px;"></div>
    <div id="lb-counter" style="color:#8892A4;font-family:'Space Mono',monospace;font-size:0.75rem;">
      1 / ${screenshots.length}
    </div>
  `;

  document.body.appendChild(overlay);

  function updateDots() {
    const dots = document.getElementById('lb-dots');
    dots.innerHTML = screenshots.map((_, i) =>
      `<div style="width:8px;height:8px;border-radius:50%;background:${i === current ? 'var(--accent-1)' : 'rgba(255,255,255,0.2)'};transition:background 0.2s;"></div>`
    ).join('');
  }

  function goTo(n) {
    current = (n + screenshots.length) % screenshots.length;
    document.getElementById('lb-img').src = screenshots[current];
    document.getElementById('lb-counter').textContent = `${current + 1} / ${screenshots.length}`;
    updateDots();
  }

  document.getElementById('lb-prev').onclick = () => goTo(current - 1);
  document.getElementById('lb-next').onclick = () => goTo(current + 1);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.addEventListener('keydown', function handler(e) {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', handler); }
  });

  updateDots();
}

/* Small Markdown renderer for the project READMEs: headings, paragraphs,
   lists, tables, fenced code, inline code, bold and italics. */
function renderMarkdown(md) {
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = t => esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
      i++; continue;
    }
    const h = line.match(/^(#{1,3}) (.+)/);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^- /.test(line)) {
      const items = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(`<li>${inline(lines[i++].slice(2))}</li>`);
      out.push(`<ul>${items.join('')}</ul>`); continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const body = rows.filter((r, k) => !(k === 1 && /^[\s|:-]+$/.test(r)));
      out.push('<table>' + body.map((r, k) => '<tr>' + cells(r).map(c => k === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</table>');
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |- |\||```)/.test(lines[i])) para.push(lines[i++]);
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

function openReadme(projectIndex) {
  const proj = DATA.projects[projectIndex];
  if (!proj.readme) return;

  // README.fr.md when the site is in French, README.md otherwise (and as a fallback).
  const get = url => fetch(url).then(res => { if (!res.ok) throw new Error('File not found'); return res.text(); });
  (getLang() === 'fr' ? get(proj.readme + '.fr.md').catch(() => get(proj.readme + '.md')) : get(proj.readme + '.md'))
    .then(md => {
      const overlay = document.createElement('div');
      overlay.id = 'readme-modal';
      overlay.className = 'readme-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', proj.short + ' README');
      const file = getLang() === 'fr' ? 'README.fr.md' : 'README.md';
      overlay.innerHTML = `
        <div class="readme-window">
          <div class="readme-head">
            <span class="readme-kicker">${L(proj.context)} · ${file}</span>
            <button type="button" class="readme-close" aria-label="${t('cz.close')}">✕</button>
          </div>
          <article class="readme">${renderMarkdown(md)}</article>
          ${proj.screenshots.length ? `<div class="readme-foot"><button type="button" class="btn-link" data-shots>${t('proj.shots')} (${proj.screenshots.length})</button></div>` : ''}
        </div>
      `;
      document.body.appendChild(overlay);
      const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
      const onKey = e => { if (e.key === 'Escape' && !document.getElementById('lightbox')) close(); };
      overlay.querySelector('.readme-close').onclick = close;
      overlay.querySelector('[data-shots]')?.addEventListener('click', () => openLightbox(projectIndex));
      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
      document.addEventListener('keydown', onKey);
      overlay.querySelector('.readme-close').focus();
    })
    .catch(() => alert(t('readme.missing')));
}

function init() {
  renderAll();
  initWelcome();
  initHeroCanvas();
  initNav();
  initSmoothScroll();
  initForm();
  revealOnScroll();
  // Language switch: re-render the content in place and keep the reader where they were.
  document.addEventListener('langchange', () => {
    renderAll();
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  });
}

document.addEventListener('DOMContentLoaded', init);
