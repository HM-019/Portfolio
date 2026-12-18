/* ==========================================================================
   Interactive terminal (Ctrl+K, ` or the >_ button)
   Uses the global DATA object from main.js.
   ========================================================================== */
(function () {
  const HISTORY_KEY = 'hm-term-history';
  let overlay, out, input, history = [], hIndex = 0;
  try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch (e) { history = []; }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const go = id => { close(); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150); };

  const SECTIONS = ['home', 'about', 'skills', 'projects', 'roadmap', 'education', 'contact'];

  const COMMANDS = {
    help: {
      desc: 'list available commands',
      run: () => Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden)
        .map(([k, c]) => `  <span class="t-acc">${k.padEnd(12)}</span><span class="t-dim">${c.desc}</span>`)
        .join('\n') + '\n\n<span class="t-dim">Tab completes · ↑/↓ history · Esc closes</span>'
    },
    whoami: {
      desc: 'short bio',
      run: () => `${esc(DATA.personal.name)}\n<span class="t-dim">${esc(L(DATA.personal.title))} · ${esc(L(DATA.personal.status))}</span>\n\n${DATA.personal.about.map(a => esc(L(a))).join('\n\n')}`
    },
    neofetch: {
      desc: 'system info, portfolio edition',
      run: () => {
        const p = DATA.personal;
        const logo = ['  ██╗  ██╗███╗   ███╗', '  ██║  ██║████╗ ████║', '  ███████║██╔████╔██║', '  ██╔══██║██║╚██╔╝██║', '  ██║  ██║██║ ╚═╝ ██║', '  ╚═╝  ╚═╝╚═╝     ╚═╝'];
        const info = [
          `<span class="t-acc">guest</span>@<span class="t-acc">hussam</span>`,
          '-------------------',
          `<span class="t-acc">Name</span>: ${esc(p.name)}`,
          `<span class="t-acc">School</span>: EPITECH Lyon, 2nd year`,
          `<span class="t-acc">Focus</span>: Cybersecurity · Web · Automation`,
          `<span class="t-acc">Projects</span>: ${DATA.projects.length}`,
          `<span class="t-acc">Languages</span>: ${p.languages.map(l => L(l.name)).join(', ')}`,
          `<span class="t-acc">Theme</span>: ${esc(window.SITE_PREFS.accent)} / ${esc(window.SITE_PREFS.mode)}`
        ];
        return logo.map((l, i) => `<span class="t-acc">${l}</span>   ${info[i] || ''}`).join('\n') + '\n' + info.slice(logo.length).map(l => ' '.repeat(24) + l).join('\n');
      }
    },
    skills: {
      desc: 'technical skills by group',
      run: () => DATA.skills.map(g => `  <span class="t-acc">${esc(L(g.label).padEnd(18))}</span>${g.items.map(i => esc(L(i))).join(', ')}`).join('\n')
    },
    projects: {
      desc: 'list projects',
      run: () => DATA.projects.map((p, i) =>
        `  <span class="t-acc">[${i + 1}]</span> ${esc(p.short)} <span class="t-dim">(${esc(L(p.context))}) ${esc(L(p.summary))}</span>`).join('\n') +
        '\n\n<span class="t-dim">Try: open 1 · readme 2 · shots 4</span>'
    },
    open: {
      desc: 'open <n>: jump to a project',
      run: a => {
        const i = parseInt(a[0], 10) - 1;
        if (!DATA.projects[i]) return '<span class="t-err">usage: open &lt;1-' + DATA.projects.length + '&gt;</span>';
        close();
        const card = document.querySelectorAll('.project-card')[i];
        card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card?.classList.add('flash');
        setTimeout(() => card?.classList.remove('flash'), 1600);
        return '';
      }
    },
    readme: {
      desc: 'readme <n>: read a project README',
      run: a => {
        const i = parseInt(a[0], 10) - 1;
        if (!DATA.projects[i]) return '<span class="t-err">usage: readme &lt;n&gt;</span>';
        close(); openReadme(i); return '';
      }
    },
    shots: {
      desc: 'shots <n>: view project screenshots',
      run: a => {
        const i = parseInt(a[0], 10) - 1;
        if (!DATA.projects[i]) return '<span class="t-err">usage: shots &lt;n&gt;</span>';
        close(); openLightbox(i); return '';
      }
    },
    education: {
      desc: 'education',
      run: () => DATA.education.map(e => `  <span class="t-acc">${esc(L(e.period).padEnd(16))}</span>${esc(L(e.title))} <span class="t-dim">${esc(e.school)}, ${esc(L(e.note))}</span>`).join('\n')
    },
    play: {
      desc: 'launch the Roadmap Quest game',
      run: () => { close(); setTimeout(() => window.Quest?.open(), 120); return 'Launching quest…'; }
    },
    goto: {
      desc: 'goto <section>: scroll to a section',
      complete: SECTIONS,
      run: a => SECTIONS.includes(a[0]) ? (go(a[0]), '') : `<span class="t-err">sections: ${SECTIONS.join(', ')}</span>`
    },
    theme: {
      desc: 'theme <name>: change accent colour',
      complete: () => Object.keys(window.Prefs.ACCENTS),
      run: a => {
        const names = Object.keys(window.Prefs.ACCENTS);
        if (!a[0]) return `current: <span class="t-acc">${esc(window.SITE_PREFS.accent)}</span>\navailable: ${names.join(', ')}`;
        if (/^#?[0-9a-f]{6}$/i.test(a[0])) {
          window.SITE_PREFS.custom = a[0].startsWith('#') ? a[0] : '#' + a[0];
          window.Prefs.set('accent', 'custom');
          return 'accent → custom ' + esc(window.SITE_PREFS.custom);
        }
        if (!names.includes(a[0])) return `<span class="t-err">unknown theme. available: ${names.join(', ')}, or a hex like #ff00aa</span>`;
        window.Prefs.set('accent', a[0]);
        return `accent → <span class="t-acc">${a[0]}</span>`;
      }
    },
    mode: {
      desc: 'mode <dark|light>',
      complete: ['dark', 'light'],
      run: a => {
        const m = a[0] || (window.SITE_PREFS.mode === 'dark' ? 'light' : 'dark');
        if (!['dark', 'light'].includes(m)) return '<span class="t-err">usage: mode dark|light</span>';
        window.Prefs.set('mode', m); return 'mode → ' + m;
      }
    },
    bg: {
      desc: 'bg <particles|matrix|none>',
      complete: ['particles', 'matrix', 'none'],
      run: a => ['particles', 'matrix', 'none'].includes(a[0])
        ? (window.Prefs.set('bg', a[0]), 'hero background → ' + a[0])
        : '<span class="t-err">usage: bg particles|matrix|none</span>'
    },
    customize: { desc: 'open the customize panel', run: () => { close(); setTimeout(() => window.openCustomize?.(), 100); return ''; } },
    contact: {
      desc: 'how to reach me',
      run: () => {
        const p = DATA.personal;
        return `  email     <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>\n  github    <a href="${esc(p.social.github)}" target="_blank" rel="noopener">${esc(p.social.github)}</a>\n  linkedin  <a href="${esc(p.social.linkedin)}" target="_blank" rel="noopener">${esc(p.social.linkedin)}</a>`;
      }
    },
    cv: { desc: 'download my CV', run: () => { const a = document.createElement('a'); a.href = cvUrl(); a.download = ''; a.click(); return 'Downloading CV…'; } },
    ls: { desc: 'list files', run: () => '<span class="t-acc">projects/</span>  <span class="t-acc">documents/</span>  about.txt  skills.json  secret.txt' },
    cat: {
      desc: 'cat <file>',
      complete: ['about.txt', 'skills.json', 'secret.txt'],
      run: a => ({
        'about.txt': () => COMMANDS.whoami.run(),
        'skills.json': () => esc(JSON.stringify(DATA.skills.reduce((o, g) => (o[L(g.label)] = g.items.map(L), o), {}), null, 2)),
        'secret.txt': () => 'psst… ↑ ↑ ↓ ↓ ← → ← → B A'
      }[a[0]] || (() => `<span class="t-err">cat: ${esc(a[0] || '')}: No such file</span>`))()
    },
    date: { desc: 'print the date', run: () => new Date().toString() },
    echo: { desc: 'echo <text>', run: (a, raw) => esc(raw.join(' ')) },
    clear: { desc: 'clear the screen', run: () => { out.innerHTML = ''; return null; } },
    exit: { desc: 'close the terminal', run: () => { close(); return ''; } },
    sudo: {
      hidden: true,
      run: a => a.join(' ').includes('hire')
        ? '<span class="t-acc">[sudo] permission granted.</span> Opening the contact form...' + (setTimeout(() => go('contact'), 900), '')
        : '<span class="t-err">guest is not in the sudoers file. This incident will be reported.</span>\n<span class="t-dim">(try: sudo hire hussam)</span>'
    },
    hire: { hidden: true, run: () => COMMANDS.sudo.run(['hire']) },
    rm: { hidden: true, run: () => '<span class="t-err">rm: permission denied</span>' }
  };

  function print(html, cls = '') {
    const line = document.createElement('div');
    line.className = 't-line ' + cls;
    line.innerHTML = html;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  }

  function exec(raw) {
    const cmdline = raw.trim();
    print(`<span class="t-prompt">guest@hussam:~$</span> ${esc(cmdline)}`);
    if (!cmdline) return;
    history.push(cmdline);
    history = history.slice(-50);
    hIndex = history.length;
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) { /* ignore */ }
    const [name, ...args] = cmdline.split(/\s+/);
    const cmd = COMMANDS[name.toLowerCase()];
    if (!cmd) { print(`<span class="t-err">command not found: ${esc(name)}</span> <span class="t-dim">(type 'help')</span>`); return; }
    const res = cmd.run(args.map(a => a.toLowerCase()), args);
    if (res) print(res);
  }

  function complete() {
    const parts = input.value.split(/\s+/);
    if (parts.length === 1) {
      const m = Object.keys(COMMANDS).filter(k => !COMMANDS[k].hidden && k.startsWith(parts[0]));
      if (m.length === 1) input.value = m[0] + ' ';
      else if (m.length) print(m.join('  '), 't-dim');
    } else {
      const c = COMMANDS[parts[0]]?.complete;
      const opts = typeof c === 'function' ? c() : c || [];
      const m = opts.filter(o => o.startsWith(parts[1]));
      if (m.length === 1) input.value = parts[0] + ' ' + m[0];
      else if (m.length) print(m.join('  '), 't-dim');
    }
  }

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'term-overlay';
    overlay.id = 'terminal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Terminal');
    overlay.innerHTML = `
      <div class="term-window">
        <div class="term-bar">
          <span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span>
          <span class="term-title">guest@hussam: ~</span>
          <button type="button" class="term-x" aria-label="Close terminal">✕</button>
        </div>
        <div class="term-out" id="termOut"></div>
        <form class="term-in" autocomplete="off">
          <span class="t-prompt">guest@hussam:~$</span>
          <input id="termInput" spellcheck="false" aria-label="Terminal command" autocapitalize="off"/>
        </form>
        <div class="term-chips">
          ${['help', 'whoami', 'projects', 'skills', 'education', 'play', 'theme', 'contact'].map(c => `<button type="button" data-cmd="${c}">${c}</button>`).join('')}
        </div>
      </div>`;
    document.body.appendChild(overlay);
    out = overlay.querySelector('#termOut');
    input = overlay.querySelector('#termInput');

    print(`<span class="t-acc">hussam-majid portfolio</span>\nType <span class="t-acc">help</span> for the list of commands, or <span class="t-acc">play</span> to start the game.`);

    overlay.querySelector('form').addEventListener('submit', e => { e.preventDefault(); exec(input.value); input.value = ''; });
    overlay.querySelector('.term-x').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    overlay.querySelectorAll('[data-cmd]').forEach(b => b.addEventListener('click', () => { exec(b.dataset.cmd); input.focus(); }));
    out.addEventListener('click', () => input.focus());
    input.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); complete(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (hIndex > 0) input.value = history[--hIndex]; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ''; }
      else if (e.key === 'Escape') close();
      else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); out.innerHTML = ''; }
    });
  }

  let lastFocus = null;
  function open() {
    if (!overlay) build();
    lastFocus = document.activeElement;
    overlay.classList.add('open');
    hIndex = history.length;
    setTimeout(() => input.focus(), 50);
  }
  function close() {
    if (!overlay) return;
    overlay.classList.remove('open');
    lastFocus?.focus?.();
  }

  document.addEventListener('keydown', e => {
    if (document.body.classList.contains('quest-open')) return;
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.id !== 'termInput';
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '`' && !typing)) {
      e.preventDefault();
      overlay?.classList.contains('open') ? close() : open();
    }
  });

  window.Terminal = { open, close, exec };
})();
