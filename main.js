const DATA = {
  personal: {
    name: "Hussam Majid",
    title: "Computer Science Student | Software & Cybersecurity Enthusiast",
    tagline: "Computer Science student at Epitech Lyon passionate about software engineering, AI, cybersecurity, and data-driven systems.",
    email: "hussamaghwan@gmail.com",
    avatar: "✦",
    stats: { experience: "2+", projects: "10+" },
    about: "I am a Computer Science student at Epitech Lyon with strong foundations in algorithms, data structures, and software engineering. My interests go beyond web development into cybersecurity, artificial intelligence, systems programming, and data technologies. I enjoy building secure, scalable, and efficient solutions while continuously learning new technologies.",
    social: {
      github: "https://github.com/HM-019",
      linkedin: "https://www.linkedin.com/in/hussam-majid-30a9b1333"
    }
  },
  skills: [
    { name: "Python",      level: 85 },
    { name: "Java",        level: 75 },
    { name: "JavaScript",  level: 85 },
    { name: "SQL",         level: 90 },
    { name: "HTML/CSS",    level: 85 },
    { name: "PHP",         level: 70 },
    { name: "Bash & Linux",level: 85 },
    { name: "Docker",      level: 80 },
    { name: "Git",         level: 85 }
  ],
  experience: [
    {
      title: "Licence 1 Informatique",
      company: "Institut National Universitaire Champollionl",
      period: "2022 – 2024",
      description: "Completed first year studies in computer science, focusing on programming, algorithms, and problem-solving."
    },
    {
      title: "BACHELOR 1",
      company: "Epitech",
      period: "2025 – Present",
      description: "Developing programming and software engineering skills through hands-on projects and collaborative learning."
    }
  ],
  projects: [
    {
      title: "CineBot/AI Movie Recommendation Chatbot",
      description: "AI-powered movie recommendation chatbot using RAG and LLaMA 3.2 to deliver personalized film and series suggestions.",
      image: "Projects/project1/bitmoji_4.png",
      tags: ["HTML/CSS", "JavaScript", "Python", "Flask", "RAG", "LLaMA 3", "Docker"],
      demo: null,
      code: "https://github.com/HM-019",
      label: "school",
      labelText: "Eliza ChatBot",
      icon: "",
      problem: "Building an AI-powered movie recommendation system capable of delivering contextual and personalized suggestions through natural conversation.",
      learned: "Learned how to build and deploy a full-stack AI application using RAG architecture, Flask APIs, vector databases, Docker, and LLM integration.",
      screenshots: ["Projects/project1/1.png", "Projects/project1/2.png", "Projects/project1/3.png"],
      readme: "Projects/project1/README.md"
    },
    {
      title: "SNCF Train Delay Prediction Dashboard",
      description: "Machine learning dashboard for analyzing and predicting SNCF train delays using historical data and interactive visualizations.",
      image: "Projects/project2/tardis_logo.png",
      tags: ["Python", "Machine Learning", "Streamlit", "Pandas", "Scikit-learn"],
      demo: null,
      code: "https://github.com/HM-019",
      label: "school",
      labelText: "Tardis",
      icon: "",
      problem: "Building a predictive system capable of analyzing historical SNCF train data and estimating future train delays through machine learning.",
      learned: "Learned data preprocessing, exploratory data analysis, machine learning model training, and interactive dashboard development using Streamlit and scikit-learn.",
      screenshots: ["Projects/project2/1.png", "Projects/project2/2.png", "Projects/project2/3.png", "Projects/project2/4.png"],
      readme: "Projects/project2/README.md"
    },
    {
      title: "AI-Powered Job & Internship Aggregation Platform",
      description: "Centralized recruitment platform featuring job aggregation, secure authentication, advanced search, admin management, and AI services.",
      image: "Projects/project3/j-a-logo.png",
      tags: ["HTML/CSS", "JavaScript", "Node.js", "Express.js", "MySQL", "Python", "Flask", "Docker"],
      demo: null,
      code: "https://github.com/HM-019",
      label: "school",
      labelText: "Job Aggregator",
      icon: "",
      problem: "Building a secure and scalable job aggregation platform capable of centralizing and processing real-world job offers from the WeLoveDevs API while improving decision-making for students and junior developers.",
      learned: "Learned full-stack architecture, REST API development, secure authentication, Dockerized deployment, and real-world data ingestion and normalization workflows using the WeLoveDevs API.",
      screenshots: ["Projects/project3/1.png", "Projects/project3/2.png", "Projects/project3/3.png", "project3/4.png"],
      readme: "Projects/project3/README.md"
    }
  ]
};

function renderPersonal(data) {
  const p = data.personal;
  document.getElementById('navName').textContent = p.name.split(' ').map(w => w[0]).join('');
  document.title = `${p.name} — Portfolio`;
  const names = p.name.split(' ');
  document.getElementById('heroFirst').textContent = names[0];
  document.getElementById('heroLast').textContent = names.slice(1).join(' ');
  document.getElementById('heroTagline').textContent = p.tagline;

  const statsEl = document.getElementById('heroStats');
  [
    { num: p.stats.experience + ' yrs', label: 'Work Experience' },
    { num: p.stats.projects,            label: 'Projects Built'  },
    { num: data.skills.length,          label: 'Technologies'    }
  ].forEach(s => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `<div class="stat-number">${s.num}</div><div class="stat-label">${s.label}</div>`;
    statsEl.appendChild(card);
  });

  document.getElementById('aboutTextCol').innerHTML = `
    <div class="about-photo">
      <img src="Documents/hussamimg.jpg" alt="Hussam Majid" />
    </div>
    <div class="about-text">
      <p>${p.about}</p>
      <p>Currently studying at <strong>Epitech Lyon</strong>, I push beyond coursework to explore the intersections of <strong>cybersecurity</strong>, <strong>AI</strong>, and <strong>systems programming</strong>.</p>
      <blockquote class="about-highlight">"I believe that understanding the full stack — from the kernel to the UI — makes you a better engineer."</blockquote>
      <p>I'm actively seeking <strong>opportunities</strong> where I can apply my skills in a real-world environment and grow alongside a talented team.</p>
    </div>
  `;

  document.getElementById('aboutCards').innerHTML = [
    { icon: '🎓', title: 'Epitech Lyon',       desc: "Bachelor's in Computer Science — project-based learning focused on real-world engineering challenges." },
    { icon: '🔐', title: 'Cybersecurity',       desc: 'Passionate about offensive and defensive security, CTFs, and building secure systems from the ground up.' },
    { icon: '🤖', title: 'AI & Data',           desc: 'Exploring machine learning, data pipelines, and intelligent automation in practical applications.' },
    { icon: '🌱', title: 'Continuous Learning', desc: 'Self-driven learner who constantly explores new tools, reads documentation, and builds side projects.' }
  ].map(c => `
    <div class="about-card">
      <div class="about-card-icon">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
  `).join('');

  document.getElementById('contactInfo').innerHTML = `
    <div class="contact-email-card">
      <p style="font-family:var(--font-display);font-size:0.7rem;color:var(--text-muted);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">Say hello</p>
      <a href="mailto:${p.email}">✉ ${p.email}</a>
      <p>I'm open to opportunities and project collaborations.</p>
    </div>
    <div class="social-row">
      <a href="${p.social.github}" class="social-btn" target="_blank" rel="noopener noreferrer">
        <div class="social-icon">🐙</div>
        <div class="social-btn-text"><span>GitHub</span><span>@HM-019</span></div>
      </a>
      <a href="${p.social.linkedin}" class="social-btn" target="_blank" rel="noopener noreferrer">
        <div class="social-icon">💼</div>
        <div class="social-btn-text"><span>LinkedIn</span><span>Hussam Majid</span></div>
      </a>
      <a href="mailto:${p.email}" class="social-btn">
        <div class="social-icon">✉</div>
        <div class="social-btn-text"><span>Email</span><span>${p.email}</span></div>
      </a>
    </div>
  `;

  document.getElementById('footerName').textContent = p.name.split(' ').map(w => w[0]).join('');
  document.getElementById('footerCopy').textContent = `© ${new Date().getFullYear()} ${p.name} — Built in Lyon`;
  document.getElementById('footerLinks').innerHTML = `
    <a href="${p.social.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="${p.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <a href="mailto:${p.email}">Email</a>
  `;
}

function renderSkills(skills) {
  document.getElementById('skillsList').innerHTML = skills.map(s => `
    <div class="skill-item reveal" data-level="${s.level}">
      <div class="skill-header">
        <span class="skill-name">${s.name}</span>
        <span class="skill-pct">${s.level}%</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" data-pct="${s.level}"></div>
      </div>
    </div>
  `).join('');
}

function renderProjects(projects) {
  document.getElementById('projectsList').innerHTML = projects.map((proj, i) => `
    <article class="project-card reveal" style="transition-delay:${i * 0.1}s;" onclick="openReadme(${i})">
      <div class="project-img">
        ${proj.image ? `<img src="${proj.image}" alt="${proj.title}" style="width:100%;height:100%;object-fit:cover;display:block;"/>` : `<div class="project-img-icon">${proj.icon}</div>`}
      </div>
      <div class="project-body">
        <div class="project-tags">
          <span class="tag ${proj.label}">${proj.labelText}</span>
        </div>
        <div class="project-title">${proj.title}</div>
        <div class="project-desc">${proj.description}</div>
        <div class="project-tech">${proj.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="project-meta">
          <div style="margin-bottom:6px;"><span style="color:var(--accent-2);font-family:var(--font-display);">Problem:</span> ${proj.problem}</div>
          <div><span style="color:var(--accent-1);font-family:var(--font-display);">Learned:</span> ${proj.learned}</div>
        </div>
        <div class="project-links">
          ${proj.screenshots && proj.screenshots.length ? `<button class="btn-link btn-demo" onclick="event.stopPropagation();openLightbox(${i})">View Project </button>` : ''}
          ${proj.demo
            ? `<a href="${proj.demo}" class="btn-link" target="_blank" rel="noopener noreferrer">Live Demo</a>`
            : `<span class="btn-link" style="opacity:0.4;pointer-events:none;">Local Only</span>`}
        </div>
      </div>
    </article>
  `).join('');
}

function renderExperience(experience) {
  document.getElementById('expList').innerHTML = experience.map(e => `
    <div class="exp-item reveal">
      <div class="exp-period">${e.period}</div>
      <div class="exp-title">${e.title}</div>
      <div class="exp-meta">@ ${e.company}</div>
      <div class="exp-desc">${e.description}</div>
    </div>
  `).join('');
}

function renderJourney() {
  const items = [
    { period: '2025 — Present', icon: '🎓', title: 'Epitech Lyon',           text: "Immersed in project-based computer science education. Every week brings a new technical challenge pushing my limits." },
    { period: '2022',           icon: '💡', title: 'First Code Projects',    text: "Started building real projects beyond tutorials — discovered a passion for solving real problems with code." },
    { period: '2022 — 2023',   icon: '🔐', title: 'Cybersecurity Discovery', text: "Dove into CTF challenges and security concepts. Realized security is not a feature — it's a mindset." },
    { period: '2024',           icon: '🤖', title: 'AI & Data Exploration',  text: "Started experimenting with machine learning and data pipelines, understanding how data drives modern systems." }
  ];
  document.getElementById('journeyTimeline').innerHTML = items.map(item => `
    <div class="timeline-item">
      <div class="milestone-icon-inner">${item.icon}</div>
      <div class="timeline-content">
        <div class="timeline-period">${item.period}</div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('journeyReflections').innerHTML = [
    { icon: '⚡', title: 'Biggest Challenge', text: 'Balancing work, studies, and personal projects while maintaining quality in each area.' },
    { icon: '🚀', title: 'Proudest Growth',   text: 'Going from following tutorials to building full systems independently — with my own architecture decisions.' },
    { icon: '🔭', title: "What's Next",        text: 'Deepening my knowledge in cybersecurity and AI, contributing to open source.' },
    { icon: '💬', title: 'Philosophy',         text: 'Build first, perfect later. Shipping imperfect code and iterating beats waiting for perfect conditions.' }
  ].map(r => `
    <div class="milestone-card">
      <h3><span>${r.icon}</span> <span>${r.title}</span></h3>
      <p>${r.text}</p>
    </div>
  `).join('');
}

function runLoader() {
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 15;
    if (p >= 100) { p = 100; clearInterval(iv); }
    bar.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
    if (p === 100) {
      setTimeout(() => {
        document.getElementById('loadingOverlay').classList.add('hidden');
      }, 300);
    }
  }, 80);
}

function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5, alpha: Math.random() * 0.5 + 0.1
    });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,255,196,${p.alpha})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,255,196,${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function revealOnScroll() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function animateSkillBars() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector('.skill-bar-fill');
        if (fill) fill.style.width = fill.dataset.pct + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-item').forEach(el => obs.observe(el));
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

function initAssistant() {
  const el     = document.getElementById('assistant');
  const emoji  = document.getElementById('assistantEmoji');
  const bubble = document.getElementById('assistantBubble');
  const messages = [
    "Hey! I'm Hussam's portfolio 👋",
    "Check out the projects section! →",
    "Available for collaborations in 2025 🎯",
    "Scroll down to see more! ↓",
    "Cybersecurity + AI enthusiast 🔐",
    "Based in Lyon, France 🇫🇷"
  ];
  let msgTimeout;
  function showMsg() {
    clearTimeout(msgTimeout);
    bubble.textContent = messages[Math.floor(Math.random() * messages.length)];
    bubble.classList.add('visible');
    msgTimeout = setTimeout(() => bubble.classList.remove('visible'), 3500);
  }
  emoji.addEventListener('click', () => {
    emoji.classList.add('clicked');
    setTimeout(() => emoji.classList.remove('clicked'), 400);
    showMsg();
  });
  emoji.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') showMsg(); });
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx2 = rect.left + rect.width / 2, cy2 = rect.top + rect.height / 2;
    const dx = e.clientX - cx2, dy = e.clientY - cy2;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 300) { const s = (1 - dist / 300) * 8; tx = (dx / dist) * s; ty = (dy / dist) * s; }
    else { tx = 0; ty = 0; }
  });
  (function loop() {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    emoji.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  })();
  setTimeout(showMsg, 3000);
  setInterval(showMsg, 12000);
}

function initForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    // Honeypot filled in => bot. Pretend it worked, but send nothing.
    if (form.elements['_honey'] && form.elements['_honey'].value) {
      success.style.display = 'block';
      success.textContent = '✓ Thank you! Your message has been sent.';
      form.reset();
      return;
    }
    const btn = form.querySelector('.btn-submit');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    const formData = new FormData(form);
    try {
      await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      success.style.display = 'block';
      success.textContent = '✓ Thank you! Your message has been sent.';
      form.reset();
      setTimeout(() => { success.style.display = 'none'; }, 4000);
    } catch (error) {
      alert('Something went wrong.');
    }
    btn.disabled = false;
    btn.textContent = 'Send Message →';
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
      color:#fff;font-size:2rem;cursor: url('hand_cursor.png') 4 4, pointer;font-family:inherit;
    ">✕</button>
    <div style="display:flex;align-items:center;gap:24px;">
      <button id="lb-prev" style="background:none;border:1px solid rgba(255,255,255,0.2);
        color:#fff;width:44px;height:44px;border-radius:50%;font-size:1.2rem;cursor: url('hand_cursor.png') 4 4, pointer;">‹</button>
      <img id="lb-img" src="${screenshots[0]}" style="
        max-width:80vw;max-height:70vh;border-radius:12px;object-fit:contain;
        border:1px solid rgba(124,255,196,0.2);
      "/>
      <button id="lb-next" style="background:none;border:1px solid rgba(255,255,255,0.2);
        color:#fff;width:44px;height:44px;border-radius:50%;font-size:1.2rem;cursor: url('hand_cursor.png') 4 4, pointer;">›</button>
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
      `<div style="width:8px;height:8px;border-radius:50%;background:${i === current ? '#7CFFC4' : 'rgba(255,255,255,0.2)'};transition:background 0.2s;"></div>`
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

function openReadme(projectIndex) {
  const proj = DATA.projects[projectIndex];
  if (!proj.readme) return;

  fetch(proj.readme)
    .then(res => {
      if (!res.ok) throw new Error('File not found');
      return res.text();
    })
    .then(md => {
      const html = md
        .replace(/^# (.+)/gm, '<h1>$1</h1>')
        .replace(/^## (.+)/gm, '<h2>$1</h2>')
        .replace(/^### (.+)/gm, '<h3>$1</h3>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/^- (.+)/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/\n\n/g, '<br/><br/>');

      const overlay = document.createElement('div');
      overlay.id = 'readme-modal';
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:9999;
        display:flex;align-items:center;justify-content:center;padding:24px;
      `;
      overlay.innerHTML = `
        <div style="
          background:#0D1018;border:1px solid rgba(255,255,255,0.1);
          border-radius:20px;max-width:720px;width:100%;max-height:85vh;
          overflow-y:auto;padding:40px;position:relative;
          scrollbar-width:thin;scrollbar-color:#7CFFC4 transparent;
        ">
          <button onclick="document.getElementById('readme-modal').remove()" style="
            position:absolute;top:20px;right:24px;background:none;border:none;
            color:#8892A4;font-size:1.5rem;cursor: url('hand_cursor.png') 4 4, pointer;line-height:1;
          ">✕</button>
          <div style="
            font-family:'JetBrains Mono',monospace;color:#F0F4FF;line-height:1.8;
          ">
            <div style="margin-bottom:16px;">
              <span style="
                font-family:'Space Mono',monospace;font-size:0.65rem;
                letter-spacing:0.12em;text-transform:uppercase;
                color:#7CFFC4;
              ">${proj.labelText}</span>
            </div>
            ${html}
          </div>
        </div>
      `;

      document.body.appendChild(overlay);
      overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
      document.addEventListener('keydown', function handler(e) {
        if (e.key === 'Escape') {
          overlay.remove();
          document.removeEventListener('keydown', handler);
        }
      });
    })
    .catch(() => alert('README not found for this project.'));
}

function init() {
  renderPersonal(DATA);
  renderSkills(DATA.skills);
  renderProjects(DATA.projects);
  renderExperience(DATA.experience);
  renderJourney();
  runLoader();
  initHeroCanvas();
  initNav();
  initSmoothScroll();
  initForm();
  initAssistant();
  setTimeout(() => {
    revealOnScroll();
    animateSkillBars();
  }, 800);
}

document.addEventListener('DOMContentLoaded', init);
