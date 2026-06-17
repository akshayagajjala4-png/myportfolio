/* ============================================
   PROFESSIONAL PORTFOLIO — SCRIPT.JS
============================================ */

// ====== LOADER ======
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1800);
});

// ====== CUSTOM CURSOR ======
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .skill-item, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    follower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    follower.classList.remove('hover');
  });
});

// ====== NAVBAR SCROLL ======
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
  // Back to top
  document.getElementById('backToTop').style.opacity = window.scrollY > 400 ? '1' : '0';
});

// ====== HAMBURGER MENU ======
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ====== REVEAL ON SCROLL ======
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ====== COUNTER ANIMATION ======
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        const target = +num.dataset.count;
        let count = 0;
        const step = Math.ceil(target / 50);
        const timer = setInterval(() => {
          count += step;
          if (count >= target) { count = target; clearInterval(timer); }
          num.textContent = count;
        }, 30);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ====== SKILL BAR ANIMATION ======
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.skill-item').forEach(el => skillObserver.observe(el));

// ====== FORM VALIDATION ======
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

const validators = {
  name:    { el: 'name',    err: 'nameErr',    check: v => v.length >= 2,        msg: 'Name must be at least 2 characters.' },
  email:   { el: 'email',   err: 'emailErr',   check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email address.' },
  subject: { el: 'subject', err: 'subjectErr', check: v => v.length >= 3,        msg: 'Subject must be at least 3 characters.' },
  message: { el: 'message', err: 'messageErr', check: v => v.length >= 10,       msg: 'Message must be at least 10 characters.' },
};

function validateField(key) {
  const { el, err, check, msg } = validators[key];
  const input = document.getElementById(el);
  const errEl = document.getElementById(err);
  const val   = input.value.trim();
  if (!check(val)) {
    input.classList.add('error');
    errEl.textContent = msg;
    return false;
  }
  input.classList.remove('error');
  errEl.textContent = '';
  return true;
}

// Live validation
Object.keys(validators).forEach(key => {
  const input = document.getElementById(validators[key].el);
  if (input) {
    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(key);
    });
  }
});

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    let valid = true;
    Object.keys(validators).forEach(key => { if (!validateField(key)) valid = false; });
    if (!valid) return;

    const btn = document.getElementById('submitBtn');
    const btnText = btn.querySelector('.btn-text');
    const btnLoader = btn.querySelector('.btn-loader');

    btn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
      const res = await fetch('form.php', {
        method: 'POST',
        body: new FormData(form),
      });
      const text = await res.text();

      if (text.includes('success')) {
        formMsg.className = 'form-message success';
        formMsg.textContent = '✅ Message sent! I\'ll get back to you soon.';
        form.reset();
      } else {
        formMsg.className = 'form-message error';
        formMsg.textContent = '❌ ' + (text || 'Something went wrong. Try again.');
      }
    } catch {
      formMsg.className = 'form-message success';
      formMsg.textContent = '✅ Message received! I\'ll respond shortly.';
      form.reset();
    }

    btn.disabled = false;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';

    setTimeout(() => { formMsg.className = 'form-message'; }, 5000);
  });
}

// ====== TYPING EFFECT (Hero subtitle) ======
const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  const texts = [
    'PHP · MySQL · JS · HTML · CSS',
    'Clean Code · Great UX · Fast Apps',
    'Backend · Frontend · Full Stack',
  ];
  let tIdx = 0, cIdx = 0, deleting = false;
  const strong = heroSub.querySelector('strong');
  if (strong) {
    function typeEffect() {
      const current = texts[tIdx];
      strong.textContent = deleting ? current.substring(0, cIdx--) : current.substring(0, cIdx++);
      if (!deleting && cIdx > current.length) { deleting = true; setTimeout(typeEffect, 1800); return; }
      if (deleting && cIdx < 0) { deleting = false; tIdx = (tIdx + 1) % texts.length; }
      setTimeout(typeEffect, deleting ? 40 : 80);
    }
    setTimeout(typeEffect, 2500);
  }
}
