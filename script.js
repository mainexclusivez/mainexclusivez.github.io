// ── Splash letter-by-letter reveal ──────────────────────────────────────────
const TITLE = 'MAIN EXCLUSIVEZ';
const splashTitle = document.getElementById('splashTitle');
TITLE.split('').forEach((ch, i) => {
  const span = document.createElement('span');
  span.className = 'char' + (ch === ' ' ? ' space' : '');
  span.textContent = ch === ' ' ? ' ' : ch;
  span.style.transitionDelay = (0.8 + i * 0.07) + 's';
  splashTitle.appendChild(span);
});
setTimeout(() => {
  splashTitle.querySelectorAll('.char').forEach(c => {
    c.style.opacity = '1';
    c.style.transform = 'none';
  });
}, 100);

// ── Enter button ─────────────────────────────────────────────────────────────
const splash = document.getElementById('splash');
const enterBtn = document.getElementById('enter-btn');
const heroVideo = document.getElementById('hero-video');
const heroBgVideo = document.querySelector('.hero-bg-video');
const heroContent = document.querySelector('.hero-animate');
const muteBtn = document.getElementById('mute-btn');

enterBtn.addEventListener('click', () => {
  window.scrollTo(0, 0);
  if (heroVideo) { heroVideo.muted = false; heroVideo.volume = 0.75; }
  if (heroBgVideo) { heroBgVideo.muted = false; heroBgVideo.volume = 0.75; }
  splash.classList.add('hidden');
  muteBtn.classList.add('visible');
  setTimeout(() => {
    if (heroContent) heroContent.classList.add('revealed');
  }, 500);
});

// ── Mute toggle ───────────────────────────────────────────────────────────────
let muted = false;
muteBtn.addEventListener('click', () => {
  muted = !muted;
  if (heroVideo) heroVideo.muted = muted;
  if (heroBgVideo) heroBgVideo.muted = muted;
  muteBtn.textContent = muted ? '🔇' : '🔊';
});

// ── Stop audio when hero is fully scrolled past ───────────────────────────────
const heroSection = document.getElementById('hero');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (muted) return;
    const vol = entry.isIntersecting ? 0.75 : 0;
    if (heroVideo) heroVideo.volume = vol;
    if (heroBgVideo) heroBgVideo.volume = vol;
  });
}, { threshold: 0.05 });
if (heroSection) observer.observe(heroSection);

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Shrink nav on scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  nav.style.background = window.scrollY > 60
    ? 'rgba(10,10,10,0.98)'
    : 'rgba(10,10,10,0.92)';
});

// Hover-to-play portfolio videos
document.querySelectorAll('.work-thumb').forEach(thumb => {
  const video = thumb.querySelector('video');
  if (!video) return;
  const start = parseFloat(video.dataset.start || 0);
  const go = () => { video.currentTime = start; const p = video.play(); if (p && p.catch) p.catch(() => {}); thumb.classList.add('playing'); };
  const stop = () => { video.pause(); thumb.classList.remove('playing'); };
  thumb.addEventListener('mouseenter', go);
  thumb.addEventListener('mouseleave', stop);
  // phones have no hover: a tap plays, another tap pauses
  thumb.addEventListener('click', () => { if (video.paused) go(); else stop(); });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav ul:not(.mobile-menu) a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#f0f0f0' : '';
  });
});

// Contact form: GitHub Pages can't receive form posts, so Send opens a pre-filled text message.
(function () {
  var form = document.querySelector('form.contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, lines = ['Hi Dawson, I found Main Exclusivez online.',
      'Name: ' + f['name'].value, 'Email: ' + f['email'].value, 'Video: ' + f['service'].value];
    if (f['date'].value) lines.push('Date: ' + f['date'].value);
    lines.push(f['message'].value);
    location.href = 'sms:+13213620320?&body=' + encodeURIComponent(lines.join('\n'));
    var note = document.getElementById('form-note');
    if (note) note.textContent = 'Your text app should open with the message ready. If it does not, call or text (321) 362-0320.';
  });
}());
