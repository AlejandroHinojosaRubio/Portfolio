import { translate } from './i18n.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => (reduced.matches ? 'instant' : 'smooth');
const chapters = Array.from(document.querySelectorAll('.chapter'));
const navLinks = document.querySelectorAll('nav a');
const galleries = new Map();
let visibleChapter = chapters[0];

// Each horizontal scroll container retains its own position during normal page scrolling.
function setupGallery(section) {
  const track = section.querySelector('.track');
  const slides = Array.from(track.children);
  const choices = section.querySelectorAll('.choice');
  const prev = section.querySelector('.prev');
  const next = section.querySelector('.next');
  let current = -1;
  let lastSettled = 0;
  let pending = null;
  let dragging = null;

  function show(index) {
    if (index === current) return;
    current = index;
    const item = slides[index];
    const tokens = ['--light', '--mid', '--tint', '--accent'];
    item.dataset.palette.split(' ').forEach((value, k) => section.style.setProperty(tokens[k], value));
    slides.forEach((s, i) => {
      s.classList.toggle('selected', i === index);
      if (i !== index) {
        const trigger = s.querySelector('.expand');
        if (trigger) collapse(trigger);
      }
      s.inert = i !== index;
    });
    choices.forEach((a, i) => {
      if (i === index) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  show(0);
  if (slides.length === 1) return;
  const message = document.createElement('span');
  message.className = 'sr-only';
  message.setAttribute('role', 'status');
  section.appendChild(message);
  function settle() {
    if (dragging) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i < 0 || i >= slides.length) return;
    const changed = lastSettled !== i || pending !== null;
    lastSettled = i;
    pending = null;
    show(i);
    if (changed) {
      message.textContent = translate('gallery.accessibility.position', document.documentElement.lang)
        .replace('{name}', slides[i].getAttribute('aria-label'))
        .replace('{current}', String(i + 1))
        .replace('{total}', String(slides.length));
      const activePanel = document.getElementById(location.hash.slice(1))?.closest('.details');
      if (visibleChapter === section && activePanel?.id !== 'details-' + slides[i].id)
        history.replaceState(null, '', '#' + slides[i].id);
    }
  }
  let endTimer;
  track.addEventListener(
    'scroll',
    () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      if (pending === null && slides[index]) show(index);
      clearTimeout(endTimer);
      endTimer = setTimeout(settle, 110);
    },
    { passive: true },
  );
  function choose(n, instant = false) {
    const i = (n + slides.length) % slides.length;
    pending = i;
    const left = Math.round(track.getBoundingClientRect().width * i);
    // Skip intervening slides when jumping across the list.
    const jump = instant || Math.abs(i - current) > 1;
    if (jump || left === track.scrollLeft) {
      track.scrollTo({ left, behavior: 'instant' });
      settle();
    } else {
      show(i);
      track.scrollTo({ left, behavior: motion() });
    }
  }
  const step = (amount) => choose((pending ?? current) + amount);
  galleries.set(section, {
    step,
    selectHash(hash) {
      const i = slides.findIndex((s) => s.id === hash);
      if (i >= 0) choose(i, true);
    },
  });
  choices.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      choose(i);
    }),
  );
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  // Touch and trackpad gestures use native scroll snapping. Only emulate a drag for a mouse.
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.target.closest('.art')) return;
    dragging = { x: e.clientX, left: track.scrollLeft, index: current };
    track.setPointerCapture(e.pointerId);
    track.classList.add('dragging');
  });
  track.addEventListener('pointermove', (e) => {
    if (dragging) track.scrollLeft = dragging.left + dragging.x - e.clientX;
  });
  function release(e) {
    if (!dragging) return;
    const dx = e.clientX - dragging.x;
    const move = Math.abs(dx) > Math.min(58, track.clientWidth * 0.14) ? -Math.sign(dx) : 0;
    const dest = dragging.index + move;
    dragging = null;
    track.classList.remove('dragging');
    choose(Math.max(0, Math.min(slides.length - 1, dest)));
  }
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
}

function panelFor(button) {
  return document.getElementById(button.getAttribute('aria-controls'));
}
function revealDetails(button) {
  const panel = panelFor(button);
  panel.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  panel.tabIndex = -1;
  panel.focus({ preventScroll: true });
}
function collapse(button) {
  button.setAttribute('aria-expanded', 'false');
  panelFor(button).hidden = true;
}
for (const button of document.querySelectorAll('.expand')) {
  const panel = panelFor(button);
  const close = () => {
    collapse(button);
    if (panel.contains(document.getElementById(location.hash.slice(1)))) {
      const parent = button.closest('.slide') ?? button.closest('.chapter');
      history.replaceState(null, '', '#' + parent.id);
    }
    button.focus({ preventScroll: true });
    button.closest('.chapter').scrollIntoView({ behavior: motion() });
  };
  button.addEventListener('click', () => {
    if (!panel.hidden) {
      close();
      return;
    }
    revealDetails(button);
    history.replaceState(null, '', '#' + panel.id);
    if (!reduced.matches)
      panel.animate(
        [
          { opacity: 0, transform: 'translateY(-12px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 380, easing: 'ease-out' },
      );
    panel.scrollIntoView({ behavior: motion(), block: 'nearest' });
  });
  panel.querySelector('.close').addEventListener('click', close);
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.target.closest('dialog')) close();
  });
}
chapters.forEach(setupGallery);
function updateChapter() {
  const active =
    chapters.filter((c) => c.getBoundingClientRect().top <= innerHeight * 0.42).pop() || chapters[0];
  visibleChapter = active;
  navLinks.forEach((link) => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
// Start drawing a mark as its slide enters from either direction.
const onScreen = new IntersectionObserver((entries) => {
  for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting);
});
document.querySelectorAll('.slide').forEach((slide) => onScreen.observe(slide));
updateChapter();
addEventListener('scroll', updateChapter, { passive: true });
addEventListener('resize', updateChapter);
function openHash(behavior = 'instant') {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('.slide, .details, .details [data-highlight]')) return;
  const section = target.closest('.chapter');
  const details = target.closest('.details');
  const slideId = details ? details.id.slice('details-'.length) : target.id;
  galleries.get(section)?.selectHash(slideId);
  if (details) {
    const button = section.querySelector(`[aria-controls="${details.id}"]`);
    revealDetails(button);
    if (target !== details) target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior });
  } else {
    section.scrollIntoView({ behavior });
  }
}
openHash();
addEventListener('hashchange', () => openHash(motion()));
addEventListener('keydown', (e) => {
  if (e.target.closest('dialog')) return;
  if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || !['ArrowLeft', 'ArrowRight'].includes(e.key))
    return;
  const gallery = galleries.get(visibleChapter);
  if (!gallery) return;
  e.preventDefault();
  if (visibleChapter.querySelector('.track').contains(document.activeElement))
    visibleChapter.querySelector('.next').focus({ preventScroll: true });
  gallery.step(e.key === 'ArrowRight' ? 1 : -1);
});
