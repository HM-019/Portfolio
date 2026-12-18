/* ==========================================================================
   Site preferences + Customize panel
   Loaded in <head> so the saved theme is applied before first paint.
   Exposes: window.SITE_PREFS, window.Prefs.set(key, value), window.toast(msg)
   ========================================================================== */
(function () {
  const KEY = 'hm-prefs-v1';

  const ACCENTS = {
    mint:   { label: 'Mint',   hex: '#7CFFC4', hex2: '#38BDF8' },
    ocean:  { label: 'Ocean',  hex: '#38BDF8', hex2: '#A78BFA' },
    violet: { label: 'Violet', hex: '#A78BFA', hex2: '#F472B6' },
    sunset: { label: 'Sunset', hex: '#FF8A5B', hex2: '#FBBF24' },
    rose:   { label: 'Rose',   hex: '#FF6B9D', hex2: '#A78BFA' },
    gold:   { label: 'Gold',   hex: '#FBBF24', hex2: '#FF8A5B' },
    matrix: { label: 'Matrix', hex: '#00FF41', hex2: '#7CFFC4' }
  };

  const DEFAULTS = {
    accent: 'mint',
    custom: '#7CFFC4',
    mode: 'dark',
    bg: 'matrix',
    font: 'mono',
    cursor: 'custom',
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    // First visit: French if the browser is set to French, English otherwise.
    lang: /^fr\b/i.test(navigator.language || '') ? 'fr' : 'en',
  };

  let prefs = Object.assign({}, DEFAULTS);
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* ignore */ }
  window.SITE_PREFS = prefs;

  /* ---------- colour helpers ---------- */
  const hexToRgb = h => {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const rgbToHex = rgb => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const lum = ([r, g, b]) => {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); };
  // Darken a colour until it reads on a light background.
  const forLight = rgb => {
    let out = rgb.slice();
    for (let k = 1; k > 0.2 && contrast(out, [245, 247, 251]) < 3.2; k -= 0.05) out = rgb.map(v => v * k);
    return out;
  };

  function apply() {
    const root = document.documentElement;
    const light = prefs.mode === 'light';
    const base = prefs.accent === 'custom'
      ? { hex: prefs.custom, hex2: ACCENTS.mint.hex2 }
      : (ACCENTS[prefs.accent] || ACCENTS.mint);
    let a1 = hexToRgb(base.hex), a2 = hexToRgb(base.hex2);
    if (light) { a1 = forLight(a1); a2 = forLight(a2); }

    const vars = {
      '--accent-1': rgbToHex(a1),
      '--accent-rgb': a1.join(','),
      '--accent-2': rgbToHex(a2),
      '--accent-2-rgb': a2.join(','),
      '--on-accent': lum(a1) > 0.35 ? '#000' : '#fff'
    };
    Object.assign(vars, light ? {
      '--bg': '#F5F7FB', '--bg-2': '#EBEEF5', '--bg-card': '#FFFFFF',
      '--fg-rgb': '10,15,30', '--bg-rgb': '245,247,251',
      '--text-primary': '#0B1020', '--text-secondary': '#46506A', '--text-muted': '#6B7488'
    } : {
      '--bg': '#080A0F', '--bg-2': '#0D1018', '--bg-card': '#111520',
      '--fg-rgb': '255,255,255', '--bg-rgb': '8,10,15',
      '--text-primary': '#F0F4FF', '--text-secondary': '#8892A4', '--text-muted': '#5A6478'
    });
    vars['--font-body'] = prefs.font === 'sans'
      ? "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
      : "'JetBrains Mono', monospace";
    for (const k in vars) root.style.setProperty(k, vars[k]);

    root.dataset.mode = prefs.mode;
    root.classList.toggle('sys-cursor', prefs.cursor === 'system');
    root.classList.toggle('reduce-motion', !!prefs.reducedMotion);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#F5F7FB' : '#080A0F';
    syncPanel();
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ } }

  function set(key, value) {
    const langChanged = key === 'lang' && prefs.lang !== value;
    prefs[key] = value;
    save();
    apply();
    if (langChanged) onLang();
  }

  function reset() {
    const lang = prefs.lang;
    Object.keys(prefs).forEach(k => delete prefs[k]);
    Object.assign(prefs, DEFAULTS, { lang });  // keep the language the visitor chose
    save();
    apply();
  }

  // Rebuild the panel in the new language, then let the page re-render.
  function onLang() {
    document.documentElement.lang = prefs.lang;
    const panel = document.getElementById('czPanel');
    if (panel) {
      const wasOpen = panel.classList.contains('open');
      panel.remove();
      document.getElementById('czFab')?.remove();
      buildPanel();
      if (wasOpen) window.openCustomize();
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: prefs.lang }));
  }

  /* ---------- toast ---------- */
  function toast(msg, ms = 2600) {
    let wrap = document.getElementById('toastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toastWrap';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, ms);
  }

  /* ---------- panel ---------- */
  function seg(name, options) {
    return `<div class="cz-seg" role="radiogroup" data-key="${name}">` +
      options.map(([v, label]) => `<button type="button" role="radio" data-val="${v}">${label}</button>`).join('') +
      '</div>';
  }

  function buildPanel() {
    const btn = document.createElement('button');
    btn.className = 'cz-fab';
    btn.id = 'czFab';
    btn.setAttribute('aria-label', t('cz.open'));
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'czPanel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

    const panel = document.createElement('aside');
    panel.className = 'cz-panel';
    panel.id = 'czPanel';
    panel.setAttribute('aria-label', t('cz.title'));
    panel.innerHTML = `
      <div class="cz-head">
        <div>
          <div class="cz-kicker">${t('cz.kicker')}</div>
          <h2>${t('cz.title')}</h2>
        </div>
        <button type="button" class="cz-close" aria-label="${t('cz.close')}">✕</button>
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.lang')}</div>
        ${seg('lang', [['en', 'English'], ['fr', 'Français']])}
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.accent')}</div>
        <div class="cz-swatches">
          ${Object.entries(ACCENTS).map(([k, a]) =>
            `<button type="button" class="cz-swatch" data-accent="${k}" style="--sw:${a.hex}" title="${a.label}" aria-label="${a.label} accent"></button>`).join('')}
          <label class="cz-swatch cz-custom" title="Custom colour" data-accent="custom">
            <input type="color" id="czCustom" aria-label="Custom accent colour"/>
            <span aria-hidden="true">+</span>
          </label>
        </div>
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.mode')}</div>
        ${seg('mode', [['dark', t('cz.dark')], ['light', t('cz.light')]])}
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.bg')}</div>
        ${seg('bg', [['particles', t('cz.network')], ['matrix', t('cz.matrix')], ['none', t('cz.off')]])}
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.font')}</div>
        ${seg('font', [['mono', 'Mono'], ['sans', 'Sans']])}
      </div>

      <div class="cz-group">
        <div class="cz-label">${t('cz.cursor')}</div>
        ${seg('cursor', [['custom', t('cz.custom')], ['system', t('cz.system')]])}
      </div>

      <div class="cz-group cz-toggles">
        <label class="cz-toggle"><input type="checkbox" data-key="reducedMotion"/><span></span> ${t('cz.motion')}</label>
      </div>

      <div class="cz-foot">
        <button type="button" class="cz-reset">${t('cz.reset')}</button>
        <div class="cz-hint">${t('cz.tip')}</div>
      </div>
    `;

    document.body.append(btn, panel);

    const open = state => {
      panel.classList.toggle('open', state);
      btn.setAttribute('aria-expanded', state);
      if (state) panel.querySelector('button').focus();
    };
    btn.addEventListener('click', () => open(!panel.classList.contains('open')));
    panel.querySelector('.cz-close').addEventListener('click', () => { open(false); btn.focus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) { open(false); btn.focus(); } });
    document.addEventListener('click', e => {
      // e.target may be a button of a panel that was just rebuilt (language switch): ignore those.
      if (panel.classList.contains('open') && document.contains(e.target) && !panel.contains(e.target) && !btn.contains(e.target)) open(false);
    });

    panel.querySelectorAll('.cz-swatch[data-accent]:not(.cz-custom)').forEach(s =>
      s.addEventListener('click', () => set('accent', s.dataset.accent)));
    const picker = panel.querySelector('#czCustom');
    picker.addEventListener('input', () => { prefs.custom = picker.value; set('accent', 'custom'); });
    panel.querySelectorAll('.cz-seg').forEach(g =>
      g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => set(g.dataset.key, b.dataset.val))));
    panel.querySelectorAll('.cz-toggle input').forEach(i =>
      i.addEventListener('change', () => set(i.dataset.key, i.checked)));
    panel.querySelector('.cz-reset').addEventListener('click', () => { reset(); toast(t('cz.resetDone')); });

    window.openCustomize = () => open(true);
    syncPanel();
  }

  function syncPanel() {
    const panel = document.getElementById('czPanel');
    if (!panel) return;
    panel.querySelectorAll('.cz-swatch').forEach(s => s.classList.toggle('active', s.dataset.accent === prefs.accent));
    panel.querySelector('#czCustom').value = prefs.custom;
    panel.querySelector('.cz-custom').style.setProperty('--sw', prefs.custom);
    panel.querySelectorAll('.cz-seg').forEach(g =>
      g.querySelectorAll('button').forEach(b => {
        const on = String(prefs[g.dataset.key]) === b.dataset.val;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', on);
      }));
    panel.querySelectorAll('.cz-toggle input').forEach(i => { i.checked = !!prefs[i.dataset.key]; });
  }

  /* ---------- Konami code easter egg ---------- */
  function initKonami() {
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let i = 0;
    document.addEventListener('keydown', e => {
      if (document.body.classList.contains('quest-open')) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === code[i] ? i + 1 : (k === code[0] ? 1 : 0);
      if (i === code.length) {
        i = 0;
        set('accent', 'matrix');
        set('bg', 'matrix');
        set('mode', 'dark');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        toast(t('cz.konami'), 3500);
        try { localStorage.setItem('hm-konami', '1'); } catch (err) { /* ignore */ }
      }
    });
  }

  window.Prefs = { set, reset, apply, ACCENTS, get: () => prefs };
  window.toast = toast;

  apply();
  document.addEventListener('DOMContentLoaded', () => {
    buildPanel();
    initKonami();
  });
})();
