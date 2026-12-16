import { svgMark } from './logos';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const entries = all('.intro'),
  details = all('article'),
  thumbs = all('.thumb');
const ids = entries.map((el) => el.dataset.mark);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const wash = $('.wash'),
  rail = $('.rail'),
  stage = $('.stage'),
  canvas = $('canvas');
let studio,
  index = 0;
const wrap = (n) => (n + entries.length) % entries.length;
const behavior = () => (reduce.matches ? 'instant' : 'smooth');

function updateTone(el, animate) {
  const bg = document.createElement('div');
  el.dataset.palette.split(' ').forEach((color, i) => {
    const key = ['--light', '--mid', '--tint', '--accent'][i];
    bg.style.setProperty(key, color);
    if (i === 3) document.documentElement.style.setProperty(key, color);
  });
  const old = [...wash.children];
  wash.appendChild(bg);
  if (animate && !reduce.matches) {
    bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 660, easing: 'ease-in-out' }).onfinish =
      () => old.forEach((n) => n.remove());
  } else old.forEach((n) => n.remove());
}

function centreTab(smooth = true) {
  const tab = thumbs[index];
  rail.scrollTo({
    left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2,
    behavior: smooth ? behavior() : 'instant',
  });
}

function display(n, sign, animate = true) {
  index = wrap(n);
  const el = entries[index],
    id = ids[index];
  entries.forEach((item, i) => {
    item.hidden = details[i].hidden = i !== index;
    if (i === index) thumbs[i].setAttribute('aria-current', 'true');
    else thumbs[i].removeAttribute('aria-current');
  });
  all('nav a').forEach((item) => {
    if (item.dataset.group === el.dataset.category) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  $('.expand span').textContent = details[index].dataset.more;
  $('footer .next span').textContent = thumbs[wrap(index + 1)].title;
  updateTone(el, animate);
  centreTab(animate);
  if (studio) studio.select(id, sign);
  else $('.still').innerHTML = svgMark(id);
  if (animate && !reduce.matches) {
    [...el.children].forEach((part, i) =>
      part.animate(
        [
          { opacity: 0, transform: 'translateX(' + sign * 28 + 'px)' },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: 480, delay: i * 38, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' },
      ),
    );
    $('.shade').animate([{ opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], { duration: 820 });
  }
}

function go(n, sign = Math.sign(n - index) || 1) {
  if (wrap(n) !== index) {
    display(n, sign);
    history.replaceState(null, '', '#' + ids[index]);
  }
  if (scrollY > 5) scrollTo({ top: 0, behavior: behavior() });
}
function fromHash() {
  const n = ids.indexOf(location.hash.slice(1));
  if (n >= 0 && n !== index) go(n);
}
display(Math.max(ids.indexOf(location.hash.slice(1)), 0), 1, false);
addEventListener('hashchange', fromHash);
addEventListener('resize', () => centreTab(false));
document.fonts.ready.then(() => centreTab(false));
all('nav a,.thumb,.brand').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    go(ids.indexOf(a.hash.slice(1)));
  }),
);
$('.previous').onclick = () => go(index - 1);
all('.next').forEach(
  (button) =>
    (button.onclick = () => {
      go(index + 1);
      if (button.closest('footer')) $('.expand').focus({ preventScroll: true });
    }),
);
$('.expand').onclick = (e) => {
  e.preventDefault();
  $('#details').focus({ preventScroll: true });
  $('#details').scrollIntoView({ behavior: behavior() });
};
$('.back').onclick = () => {
  $('.expand').focus({ preventScroll: true });
  scrollTo({ top: 0, behavior: behavior() });
};
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    go(index + (e.key === 'ArrowRight' ? 1 : -1));
    if (document.activeElement.closest('.thumb')) thumbs[index].focus({ preventScroll: true });
  }
  if (e.key === 'Escape' && scrollY > 0) $('.back').click();
});

let start;
stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('a,button') || e.button !== 0 || !e.isPrimary) return;
  start = { x: e.clientX, y: e.clientY };
  stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', (e) => {
  if (start) {
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    if (Math.abs(dx) > Math.abs(dy)) studio?.pull((dx / stage.clientWidth) * 0.53);
  } else if (e.pointerType === 'mouse') {
    const box = stage.getBoundingClientRect();
    studio?.move(((e.clientX - box.x) / box.width) * 2 - 1, ((e.clientY - box.y) / box.height) * 2 - 1);
  }
});
stage.addEventListener('pointerleave', () => studio?.move(0, 0));
stage.addEventListener('pointerup', (e) => {
  if (!start) return;
  const dx = e.clientX - start.x,
    dy = e.clientY - start.y;
  if (Math.abs(dx) > Math.abs(dy) * 1.25 && Math.abs(dx) > Math.min(70, stage.clientWidth * 0.14))
    go(index - Math.sign(dx));
  start = null;
  studio?.pull(0);
});
stage.addEventListener('pointercancel', () => {
  start = null;
  studio?.pull(0);
});
let lastWheel = -Infinity;
stage.addEventListener(
  'wheel',
  (e) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.6 || Math.abs(e.deltaX) < 6 || e.ctrlKey) return;
    e.preventDefault();
    if (e.timeStamp - lastWheel > 360) go(index + Math.sign(e.deltaX));
    lastWheel = e.timeStamp;
  },
  { passive: false },
);

canvas.addEventListener('webglcontextlost', () => {
  studio = null;
  $('.still').innerHTML = svgMark(ids[index]);
  $('.still').hidden = false;
});
import('./scene.js')
  .then(({ startStudio }) => {
    studio = startStudio(canvas, ids[index], reduce);
    $('.still').hidden = true;
  })
  .catch(() => {
    $('.still').hidden = false;
  });
