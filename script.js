(function() {
'use strict';

/* ── CURSOR ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx=0, my=0, rx=0, ry=0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});
(function animRing() {
  rx += (mx - rx) * .09;
  ry += (my - ry) * .09;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .svc-item, .maestro-img-wrap, input, select').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});
document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));

/* ── NAVBAR ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MOBILE MENU ── */
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;
if (burger) {
  burger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const s = burger.querySelectorAll('span');
    s[0].style.transform = menuOpen ? 'rotate(45deg) translate(4px,4px)' : '';
    s[1].style.transform = menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : '';
  });
  document.querySelectorAll('.mm-link').forEach(l => {
    l.addEventListener('click', () => {
      menuOpen = false; mobileMenu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });
}

/* ── MARQUEE ── */
const track = document.getElementById('marqueeTrack');
if (track) {
  let x = 0;
  const half = track.scrollWidth / 2;
  (function animMarquee() {
    x -= 0.45;
    if (Math.abs(x) >= half) x = 0;
    track.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(animMarquee);
  })();
}

/* ── SCROLL REVEAL ── */
const revEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i % 4 * 90);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -60px 0px' });
revEls.forEach(el => obs.observe(el));

/* ── SERVICIOS HOVER IMAGE ── */
const hoverWrap = document.getElementById('hover-img-wrap');
const hoverImg  = document.getElementById('hover-img');

document.querySelectorAll('.svc-item[data-img]').forEach(item => {
  const src = item.getAttribute('data-img');
  const img = new Image(); img.src = src; // preload

  item.addEventListener('mouseenter', () => {
    hoverImg.src = src;
    hoverWrap.classList.add('show');
  });
  item.addEventListener('mouseleave', () => {
    hoverWrap.classList.remove('show');
  });
});

// Move hover image with cursor
document.addEventListener('mousemove', e => {
  if (!hoverWrap.classList.contains('show')) return;
  const x = e.clientX + 28;
  const y = e.clientY - 140;
  // Keep within viewport
  const clampedX = Math.min(x, window.innerWidth - 240);
  const clampedY = Math.max(y, 20);
  hoverWrap.style.left = clampedX + 'px';
  hoverWrap.style.top  = clampedY + 'px';
});

/* ── HERO SUBTLE PARALLAX ── */
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (heroImg && window.innerWidth > 900) {
    heroImg.style.transform = `translateY(${window.scrollY * .15}px) scale(1.04)`;
  }
}, { passive: true });

/* ── FORM ── */
const form = document.getElementById('resForm');
if (form) {
  form.querySelectorAll('input, select').forEach(inp => {
    const label = inp.closest('.rf-group')?.querySelector('label');
    inp.addEventListener('focus',  () => label && label.classList.add('focused'));
    inp.addEventListener('blur',   () => label && label.classList.remove('focused'));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('.rfs-text');
    const orig = btn.textContent;
    btn.textContent = 'Cita confirmada ✓';
    form.querySelector('.rf-submit').style.color = '#C8A97E';
    form.querySelector('.rf-submit').style.borderColor = '#C8A97E';
    setTimeout(() => {
      btn.textContent = orig;
      form.querySelector('.rf-submit').style.color = '';
      form.querySelector('.rf-submit').style.borderColor = '';
      form.reset();
    }, 3500);
  });
}

/* ── SMOOTH ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

})();
