// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2400);
});

// ===== GSAP + ScrollTrigger =====
gsap.registerPlugin(ScrollTrigger);

// Parallax blobs in hero
gsap.to('.blob1', {
  y: -80, x: 40,
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});
gsap.to('.blob2', {
  y: -60, x: -30,
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});
gsap.to('.blob3', {
  y: -100,
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});

// Section title subtle parallax
gsap.utils.toArray('.section-title').forEach(title => {
  gsap.fromTo(title, { y: 0 }, {
    y: -30,
    scrollTrigger: {
      trigger: title.closest('.section'),
      start: 'top bottom', end: 'bottom top', scrub: 1
    }
  });
});

// ===== REVEAL ON SCROLL =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => {
        entry.target.classList.add('visible');
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) fill.style.width = fill.dataset.width + '%';
        const counter = entry.target.querySelector('.counter');
        if (counter) animateCounter(counter);
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Progress bars
document.querySelectorAll('.progress-bar-wrap').forEach(wrap => {
  const fill = wrap.querySelector('.progress-fill');
  if (!fill) return;
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => { fill.style.width = fill.dataset.width + '%'; }, 300);
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  barObs.observe(wrap);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

document.querySelectorAll('.deadline-card').forEach(card => {
  const counter = card.querySelector('.counter');
  if (!counter) return;
  const cObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(counter); cObs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  cObs.observe(card);
});

// ===== NAVBAR =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const scrolled = window.scrollY > 60;
  nav.style.padding = scrolled ? '10px 48px' : '16px 48px';
  nav.style.boxShadow = scrolled ? '0 4px 24px rgba(0,0,0,0.10)' : '0 2px 16px rgba(0,0,0,0.06)';
});

const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#a78bfa';
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.section').forEach(s => sectionObserver.observe(s));

// ===== GSAP CARD STAGGER (random) =====
gsap.utils.toArray('.cards-grid .card').forEach((card) => {
  gsap.fromTo(card,
    { opacity: 0, y: 60, scale: 0.92, rotation: (Math.random() - 0.5) * 6 },
    {
      opacity: 1, y: 0, scale: 1, rotation: 0,
      duration: 0.65, ease: 'back.out(1.6)',
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
    }
  );
});

gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  gsap.fromTo(item,
    { opacity: 0, x: -40 },
    {
      opacity: 1, x: 0, duration: 0.7, delay: i * 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
    }
  );
});

// ===== TYPING TERMINAL =====
const terminalLines = [
  { text: '$ node app.js',                                    cls: '' },
  { text: 'TypeError: Cannot read properties of undefined',   cls: 'error' },
  { text: '$ console.log("please work")',                     cls: '' },
  { text: 'undefined  undefined  undefined',                  cls: 'output' },
  { text: '$ google "why is javascript like this"',           cls: '' },
  { text: '4,200,000 results (0.42 seconds)',                 cls: 'output' },
  { text: '$ stackoverflow.com/questions/...',                cls: '' },
  { text: '// fixed after 2 hours. marked duplicate. 🙏',    cls: 'success' },
];

function typeTerminal() {
  const body = document.getElementById('terminal-body');
  if (!body) return;
  body.innerHTML = '';
  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= terminalLines.length) return;
    const { text, cls } = terminalLines[lineIndex++];
    const p = document.createElement('p');
    if (cls) p.className = cls;
    body.appendChild(p);

    // format prompt lines
    if (text.startsWith('$')) {
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '$ ';
      p.appendChild(prompt);
      const rest = document.createTextNode('');
      p.appendChild(rest);
      typeChars(text.slice(2), rest, () => setTimeout(typeLine, 180));
    } else {
      typeChars(text, p, () => setTimeout(typeLine, 180));
    }
    body.scrollTop = body.scrollHeight;
  }

  function typeChars(str, node, done) {
    let i = 0;
    const interval = setInterval(() => {
      if (typeof node.textContent !== 'undefined') {
        node.textContent += str[i];
      } else {
        node.nodeValue += str[i];
      }
      i++;
      if (i >= str.length) { clearInterval(interval); done && done(); }
    }, 28);
  }

  typeLine();
}

// Trigger terminal when debug section enters view (once)
const terminalObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { typeTerminal(); terminalObs.unobserve(entry.target); }
  });
}, { threshold: 0.3 });
const terminalEl = document.querySelector('.debug-terminal');
if (terminalEl) terminalObs.observe(terminalEl);

// ===== DEADLINE SHAKE =====
const deadlineSection = document.querySelector('.deadline-section');
const deadlineObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      deadlineSection.classList.add('shaking');
      setTimeout(() => deadlineSection.classList.remove('shaking'), 1200);
      deadlineObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
if (deadlineSection) deadlineObs.observe(deadlineSection);

// ===== DEPLOY BUTTON + CONFETTI =====
const deployBtn = document.getElementById('deploy-btn');
const deployStatus = document.getElementById('deploy-status');

if (deployBtn) {
  deployBtn.addEventListener('click', () => {
    deployBtn.disabled = true;
    deployBtn.textContent = '⏳ Deploying...';
    deployStatus.className = 'deploy-status loading';
    deployStatus.textContent = 'Installing node_modules (this may take forever)...';

    const steps = [
      [900,  '📦 Bundling assets...'],
      [1700, '🔍 Running 0 tests (we don\'t do that here)...'],
      [2500, '🚀 Pushing to production...'],
      [3300, '✅ Deployed! You\'re a real developer now.'],
    ];

    steps.forEach(([delay, msg]) => {
      setTimeout(() => {
        deployStatus.textContent = msg;
        if (msg.startsWith('✅')) {
          deployStatus.className = 'deploy-status success';
          deployBtn.textContent = '🎉 Deployed!';
          launchConfetti();
        }
      }, delay);
    });
  });
}

function launchConfetti() {
  const colors = ['#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#60a5fa', '#fb923c'];
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors });
  setTimeout(() => confetti({ particleCount: 60, spread: 100, origin: { x: 0.1, y: 0.5 }, colors }), 300);
  setTimeout(() => confetti({ particleCount: 60, spread: 100, origin: { x: 0.9, y: 0.5 }, colors }), 500);
}

// Auto-trigger confetti when glow up section is reached (once)
const glowupObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { launchConfetti(); glowupObs.unobserve(entry.target); }
  });
}, { threshold: 0.5 });
const glowupSection = document.getElementById('glowup');
if (glowupSection) glowupObs.observe(glowupSection);

// ===== CURSOR SPARKLE =====
const canvas = document.createElement('canvas');
canvas.id = 'sparkle-canvas';
Object.assign(canvas.style, {
  position: 'fixed', top: 0, left: 0,
  pointerEvents: 'none', zIndex: 9998,
  width: '100%', height: '100%'
});
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const particles = [];
const sparkColors = ['#a78bfa','#f472b6','#34d399','#fbbf24','#60a5fa'];

window.addEventListener('mousemove', (e) => {
  for (let i = 0; i < 3; i++) {
    particles.push({
      x: e.clientX, y: e.clientY,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3 - 1,
      life: 1,
      color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
      size: Math.random() * 5 + 2
    });
  }
});

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life -= 0.03;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}
drawParticles();
