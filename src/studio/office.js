import { translate } from './i18n.js';

// The steam and eyelids stay in small, independent areas of the illustration.
function makePuff() {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext('2d');
  const fog = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  fog.addColorStop(0, '#fff4e1');
  fog.addColorStop(1, '#fff4e100');
  ctx.fillStyle = fog;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

function steam(ctx, puff, time) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  // Successive puffs rise, spread and disperse. The two plumes drift in the same air.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 40; i++) {
      const age = (time / 2850 + i / 40) % 1;
      const phase = time / 760 - age * 10;
      const x = 58 + side * (6 + 4 * Math.cos(phase)) + (2 + 19 * age) * Math.sin(phase);
      const y = 142 - 120 * age;
      const radius = 3 + age * 12;
      ctx.globalAlpha = Math.sin(Math.PI * age) * (1 - age) * 0.19;
      ctx.drawImage(puff, x - radius, y - radius, radius * 2, radius * 2);
    }
  }
}

function blink(ctx, amount) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  if (!amount) return;
  for (const [x, y, direction] of [
    [22.5, 14, 1],
    [66, 12.5, -1],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(direction, 1);
    const fur = ctx.createLinearGradient(-7, -5, 6, 4);
    fur.addColorStop(0, '#f4c597');
    fur.addColorStop(0.52, '#c58e66');
    fur.addColorStop(1, '#805038');
    ctx.fillStyle = fur;
    // The upper lid closes over the iris while the outside corners stay fixed.
    const curve = -11 + 20 * amount;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.quadraticCurveTo(0, curve, 8, 2);
    ctx.strokeStyle = '#432518';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.bezierCurveTo(8, -9, -5, -11, -8, 0);
    ctx.fill();
    ctx.restore();
  }
}

function setUpOffice(scene) {
  const greeting = scene.querySelector('video');
  const motion = scene.querySelector('.motion');
  const pet = scene.querySelector('.lara');
  const heart = pet.querySelector('svg');
  const mug = scene.querySelector('.coffee').getContext('2d');
  const eyes = scene.querySelector('.eyes').getContext('2d');
  if (!mug || !eyes) return;
  const puff = makePuff();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection?.saveData;
  let visible = false;
  let paused = false;
  let finished = false;
  let frame;
  let elapsed = 0;
  let lastTime = 0;
  let nextBlink = 1950;

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - lastTime < 1000 / 32) return;
    elapsed += now - lastTime;
    lastTime = now;
    steam(mug, puff, elapsed);
    const phase = (elapsed - nextBlink) / 360;
    if (phase >= 1) {
      blink(eyes, 0);
      nextBlink = elapsed + 3300 + Math.random() * 3000;
    } else if (phase >= 0) {
      const closed = Math.min(1, phase / 0.32, (1 - phase) / 0.46);
      blink(eyes, Math.sin((closed * Math.PI) / 2));
    }
  }

  function endGreeting() {
    finished = true;
    greeting.classList.remove('playing');
  }
  greeting.addEventListener('ended', endGreeting);
  greeting.addEventListener('error', endGreeting);
  greeting.addEventListener('playing', () => greeting.classList.add('playing'));

  function sync() {
    const active = visible && !document.hidden && !paused && !reduced.matches;
    motion.hidden = reduced.matches;
    scene.classList.toggle('running', active);
    cancelAnimationFrame(frame);
    if (!active) {
      greeting.pause();
      if (reduced.matches) {
        mug.clearRect(0, 0, mug.canvas.width, mug.canvas.height);
        blink(eyes, 0);
        if (greeting.currentTime > 0) endGreeting();
      }
      return;
    }
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
    if (!finished && !saveData && greeting.paused) {
      greeting.muted = true;
      greeting.play().catch((error) => {
        // A visibility change can interrupt a pending play request.
        if (error.name !== 'AbortError') endGreeting();
      });
    }
  }

  motion.addEventListener('click', () => {
    paused = !paused;
    motion.classList.toggle('paused', paused);
    const key = paused ? 'profile.hero.office.resumeAnimation' : 'profile.hero.office.pauseAnimation';
    motion.setAttribute('data-i18n-aria-label', key);
    motion.setAttribute('aria-label', translate(key, document.documentElement.lang));
    sync();
  });
  pet.hidden = false;
  pet.addEventListener('click', () => {
    if (!paused && !reduced.matches) nextBlink = elapsed;
    heart.getAnimations().forEach((a) => a.cancel());
    heart.animate(
      reduced.matches || paused
        ? [{ opacity: 1 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: 'translateY(55%) scale(.6)' },
            { opacity: 1, transform: 'translateY(0) scale(1)', offset: 0.24 },
            { opacity: 1, offset: 0.65 },
            { opacity: 0, transform: 'translateY(-65%) scale(.9)' },
          ],
      { duration: 1350, easing: 'ease-out' },
    );
  });

  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(scene);
}

const office = document.querySelector('.office');
if (office) {
  const image = office.querySelector('img');
  if (image.complete && image.naturalWidth) setUpOffice(office);
  else image.addEventListener('load', () => setUpOffice(office), { once: true });
}
