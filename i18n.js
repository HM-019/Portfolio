/* ==========================================================================
   FR / EN translations for the interface.
   Content (bio, projects, skills...) lives in main.js as { en, fr } pairs.

   t('key')      -> interface string in the current language
   L(value)      -> picks .en / .fr from a { en, fr } pair, returns other values as they are
   applyI18n(el) -> fills every [data-i18n], [data-i18n-html], [data-i18n-ph],
                    [data-i18n-aria] and [data-i18n-title] inside el
   Changing language: Prefs.set('lang', 'fr'); a 'langchange' event follows.
   ========================================================================== */
(function () {
  const STRINGS = {
    en: {
      'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects', 'nav.quest': 'Quest',
      'nav.education': 'Education', 'nav.contact': 'Contact', 'nav.cv': 'Download CV',
      'nav.terminal': 'Open terminal (Ctrl+K)', 'nav.mode': 'Toggle light or dark mode',
      'nav.lang': 'Passer le site en français', 'nav.menu': 'Open menu', 'nav.top': 'Back to top',

      'welcome.text': "Hi, I'm Hussam. I'm looking for a 4-month internship starting in April.",
      'welcome.play': 'Play the roadmap', 'welcome.cv': 'Download my CV', 'welcome.close': 'Close this message',

      'hero.projects': 'View projects', 'hero.play': 'Play the roadmap', 'hero.contact': 'Contact', 'hero.cv': 'Download CV',
      'stat.year': '2nd year', 'stat.yearLabel': 'at EPITECH Lyon', 'stat.projects': 'projects on this page', 'stat.langs': 'languages spoken',

      'about.label': '01 / About', 'about.title': 'About me', 'about.photo': 'Portrait of Hussam Majid',
      'fact.based': 'Based in', 'fact.studying': 'Studying', 'fact.studyingValue': 'Bachelor in Computer Science, EPITECH Lyon (2nd year)',
      'fact.looking': 'Looking for', 'fact.lookingValue': 'A 4-month internship, starting in April',
      'fact.interests': 'Interests', 'fact.interestsValue': 'Cybersecurity, web development, automation', 'fact.langs': 'Languages',

      'skills.label': '02 / Skills', 'skills.title': 'Technical skills',
      'skills.body': 'What I use in my projects, grouped the same way as on my CV.',

      'projects.label': '03 / Projects', 'projects.title': 'Projects',
      'projects.body': 'School projects, most of them from EPITECH. Each one has a README with the details.',
      'proj.readme': 'README', 'proj.shots': 'Screenshots', 'proj.quest': 'Find in quest',
      'proj.questTitle': 'Find this project in the Roadmap Quest', 'proj.logo': 'logo',
      'readme.missing': 'README not found for this project.',

      'roadmap.label': '04 / Roadmap Quest', 'roadmap.title': 'My path,<br/><span class="name-accent">as a small game</span>',
      'roadmap.body': 'A side project inside the portfolio: fly a small robot along my timeline, stop at each school and project, and pick up the skill chips on the way. Your best time is saved in your browser.',
      'roadmap.start': 'Start the quest', 'roadmap.terminal': '>_ Open the terminal',
      'roadmap.keys': '<kbd>WASD</kbd> / <kbd>ZQSD</kbd> to move, <kbd>E</kbd> to open, <kbd>M</kbd> for the map. Works on mobile too.',
      'roadmap.aria': 'Start the Roadmap Quest',
      'rm.stations': 'stations', 'rm.chips': 'skill chips', 'rm.best': 'your best', 'rm.found': 'discovered',

      'edu.label': '05 / Education', 'edu.title': 'Education', 'edu.langs': 'Languages', 'edu.work': 'How I work',

      'contact.label': '06 / Contact', 'contact.title': 'Get in touch',
      'contact.body': "I'm looking for a 4-month internship starting in April. The quickest way to reach me is by email.",
      'contact.email': 'Email', 'contact.based': 'Based in Lyon, France.', 'contact.cvSub': 'PDF, in English',
      'form.name': 'Name', 'form.namePh': 'Your name', 'form.email': 'Email', 'form.emailPh': 'your@email.com',
      'form.msg': 'Message', 'form.msgPh': 'Your message', 'form.send': 'Send message', 'form.sending': 'Sending...',
      'form.ok': "Message sent. Thanks, I'll get back to you soon.",
      'form.fail': 'The message could not be sent. You can email me directly at',

      'cz.open': 'Customize the site', 'cz.kicker': 'Preferences', 'cz.title': 'Customize the site', 'cz.close': 'Close',
      'cz.lang': 'Language', 'cz.accent': 'Accent', 'cz.mode': 'Mode', 'cz.dark': 'Dark', 'cz.light': 'Light',
      'cz.bg': 'Hero background', 'cz.network': 'Network', 'cz.matrix': 'Matrix', 'cz.off': 'Off',
      'cz.font': 'Font', 'cz.cursor': 'Cursor', 'cz.custom': 'Custom', 'cz.system': 'System',
      'cz.motion': 'Reduce motion', 'cz.reset': 'Reset to defaults', 'cz.resetDone': 'Preferences reset',
      'cz.tip': 'Tip: <kbd>Ctrl</kbd>+<kbd>K</kbd> opens the terminal', 'cz.konami': 'Cheat code accepted: matrix theme on.'
    },

    fr: {
      'nav.about': 'À propos', 'nav.skills': 'Compétences', 'nav.projects': 'Projets', 'nav.quest': 'Quête',
      'nav.education': 'Formation', 'nav.contact': 'Contact', 'nav.cv': 'Télécharger le CV',
      'nav.terminal': 'Ouvrir le terminal (Ctrl+K)', 'nav.mode': 'Passer en mode clair ou sombre',
      'nav.lang': 'Switch the site to English', 'nav.menu': 'Ouvrir le menu', 'nav.top': 'Revenir en haut',

      'welcome.text': "Bonjour, je suis Hussam. Je recherche un stage de 4 mois à partir d'avril.",
      'welcome.play': 'Jouer au parcours', 'welcome.cv': 'Télécharger mon CV', 'welcome.close': 'Fermer ce message',

      'hero.projects': 'Voir les projets', 'hero.play': 'Jouer au parcours', 'hero.contact': 'Contact', 'hero.cv': 'Télécharger le CV',
      'stat.year': '2e année', 'stat.yearLabel': 'à EPITECH Lyon', 'stat.projects': 'projets sur cette page', 'stat.langs': 'langues parlées',

      'about.label': '01 / À propos', 'about.title': 'À propos de moi', 'about.photo': 'Portrait de Hussam Majid',
      'fact.based': 'Basé à', 'fact.studying': 'Formation', 'fact.studyingValue': 'Bachelor Informatique, EPITECH Lyon (2e année)',
      'fact.looking': 'Recherche', 'fact.lookingValue': "Un stage de 4 mois, à partir d'avril",
      'fact.interests': "Centres d'intérêt", 'fact.interestsValue': 'Cybersécurité, développement web, automatisation', 'fact.langs': 'Langues',

      'skills.label': '02 / Compétences', 'skills.title': 'Compétences techniques',
      'skills.body': "Ce que j'utilise dans mes projets, regroupé comme sur mon CV.",

      'projects.label': '03 / Projets', 'projects.title': 'Projets',
      'projects.body': "Des projets d'école, pour la plupart réalisés à EPITECH. Chacun a un README avec les détails.",
      'proj.readme': 'README', 'proj.shots': 'Captures', 'proj.quest': 'Voir dans la quête',
      'proj.questTitle': 'Retrouver ce projet dans la Roadmap Quest', 'proj.logo': 'logo',
      'readme.missing': 'README introuvable pour ce projet.',

      'roadmap.label': '04 / Roadmap Quest', 'roadmap.title': 'Mon parcours,<br/><span class="name-accent">en petit jeu</span>',
      'roadmap.body': 'Un projet dans le projet : pilotez un petit robot le long de mon parcours, arrêtez-vous à chaque école et à chaque projet, et ramassez les compétences en chemin. Votre meilleur temps est enregistré dans votre navigateur.',
      'roadmap.start': 'Lancer la quête', 'roadmap.terminal': '>_ Ouvrir le terminal',
      'roadmap.keys': '<kbd>ZQSD</kbd> / <kbd>WASD</kbd> pour avancer, <kbd>E</kbd> pour ouvrir, <kbd>M</kbd> pour la carte. Fonctionne aussi sur mobile.',
      'roadmap.aria': 'Lancer la Roadmap Quest',
      'rm.stations': 'étapes', 'rm.chips': 'compétences', 'rm.best': 'votre record', 'rm.found': 'découvertes',

      'edu.label': '05 / Formation', 'edu.title': 'Formation', 'edu.langs': 'Langues', 'edu.work': 'Ma façon de travailler',

      'contact.label': '06 / Contact', 'contact.title': 'Me contacter',
      'contact.body': "Je recherche un stage de 4 mois à partir d'avril. Le plus simple pour me joindre reste l'e-mail.",
      'contact.email': 'E-mail', 'contact.based': 'Basé à Lyon, France.', 'contact.cvSub': 'PDF, en français',
      'form.name': 'Nom', 'form.namePh': 'Votre nom', 'form.email': 'E-mail', 'form.emailPh': 'vous@exemple.com',
      'form.msg': 'Message', 'form.msgPh': 'Votre message', 'form.send': 'Envoyer', 'form.sending': 'Envoi...',
      'form.ok': 'Message envoyé. Merci, je vous réponds rapidement.',
      'form.fail': "Le message n'a pas pu être envoyé. Vous pouvez m'écrire directement à",

      'cz.open': 'Personnaliser le site', 'cz.kicker': 'Préférences', 'cz.title': 'Personnaliser le site', 'cz.close': 'Fermer',
      'cz.lang': 'Langue', 'cz.accent': 'Couleur', 'cz.mode': 'Mode', 'cz.dark': 'Sombre', 'cz.light': 'Clair',
      'cz.bg': "Fond de l'accueil", 'cz.network': 'Réseau', 'cz.matrix': 'Matrix', 'cz.off': 'Aucun',
      'cz.font': 'Police', 'cz.cursor': 'Curseur', 'cz.custom': 'Personnalisé', 'cz.system': 'Système',
      'cz.motion': 'Réduire les animations', 'cz.reset': 'Réinitialiser', 'cz.resetDone': 'Préférences réinitialisées',
      'cz.tip': 'Astuce : <kbd>Ctrl</kbd>+<kbd>K</kbd> ouvre le terminal', 'cz.konami': 'Code de triche accepté : thème Matrix activé.'
    }
  };

  const lang = () => ((window.SITE_PREFS || {}).lang === 'fr' ? 'fr' : 'en');

  function t(key) {
    const l = lang();
    return (STRINGS[l] && STRINGS[l][key]) ?? STRINGS.en[key] ?? key;
  }

  function L(v) {
    if (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v) return v[lang()] ?? v.en;
    return v;
  }

  // The CV follows the language: French PDF in French, English PDF in English.
  const cvUrl = () => (lang() === 'fr' ? 'Documents/hussamCV.pdf' : 'Documents/hussamCV-en.pdf');

  function applyI18n(root = document) {
    root.querySelectorAll('a[data-cv]').forEach(a => { a.href = cvUrl(); });
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  }

  window.t = t;
  window.L = L;
  window.applyI18n = applyI18n;
  window.getLang = lang;
  window.cvUrl = cvUrl;
  document.documentElement.lang = lang();
})();
