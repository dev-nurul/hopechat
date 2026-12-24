/* HopeChat website. Everything reads without this file; it adds the live chat, wallpapers, letters and forms. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* Hero chat */
const phone = $('.phone');
if (phone) {
  const { replies, words } = JSON.parse(phone.dataset.chat);
  const thread = $('.thread', phone), form = $('.composer', phone), input = $('input', form);
  let n = 0;
  const add = (cls, text) => { const p = document.createElement('p'); p.className = cls; p.textContent = text; thread.append(p); thread.scrollTop = thread.scrollHeight; return p; };
  const say = text => {
    add('out', text);
    if (words.some(w => text.toLowerCase().includes(w))) celebrate();
    setTimeout(() => {
      const dots = add('in typing', ''); dots.innerHTML = '<i></i><i></i><i></i>'; dots.setAttribute('aria-hidden', 'true');
      setTimeout(() => { dots.remove(); add('in', replies[n++ % replies.length]); }, 1300);
    }, 600);
  };
  form.addEventListener('submit', e => { e.preventDefault(); const t = input.value.trim(); if (!t) return input.focus(); input.value = ''; say(t); });
  $$('[data-say]').forEach(b => b.addEventListener('click', () => { phone.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); say(b.dataset.say); }));

  /* The app's word effect: pieces rise over the whole chat. */
  const celebrate = () => {
    if (calm) return;
    const cv = $('.confetti', phone), g = cv.getContext('2d'), d = Math.min(devicePixelRatio, 2);
    const w = cv.width = cv.clientWidth * d, h = cv.height = cv.clientHeight * d, tint = ['#FF4E8C', '#FFC93C', '#3E8E6B', '#2F6F9F', '#FFFFFF', '#C42560'];
    const bits = Array.from({ length: 90 }, (_, i) => ({ x: Math.random() * w, y: h + Math.random() * h * .5, v: (5 + Math.random() * 6) * d, s: (6 + Math.random() * 8) * d, r: Math.random() * 6, a: Math.random() * 6, c: tint[i % 6], round: i % 3 === 0 }));
    const start = performance.now();
    const draw = now => {
      const t = now - start; g.clearRect(0, 0, w, h); if (t > 3400) return;
      g.globalAlpha = Math.min(1, (3400 - t) / 700);
      for (const b of bits) {
        b.y -= b.v; b.x += Math.sin(t / 260 + b.a) * 1.6 * d; b.r += .09; b.v *= .992;
        g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.c;
        if (b.round) { g.beginPath(); g.arc(0, 0, b.s / 2, 0, 7); g.fill(); } else g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
        g.restore();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  };
}

/* Wallpapers: the section itself wears the one you pick. */
const walls = $('.walls');
if (walls) {
  /* Which part of each tall wallpaper to show on a wide screen. */
  const AT = { padma: '62%', eid: '8%', rickshaw: '100%', monsoon: '96%', shapla: '30%', city: '66%', sunset: '78%' };
  const layers = $$('.wall-bg i'), [a, b] = $$('.walls-chat p'); let on = 0, want = '';
  $$('[data-wall]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-wall]').forEach(x => x.setAttribute('aria-pressed', x === btn));
    const src = `/img/walls/${btn.dataset.wall}.webp`; want = src;
    const img = new Image();
    img.onload = () => {
      if (want !== src) return;
      on = 1 - on; layers[on].style.backgroundImage = `url(${src})`; layers[on].style.setProperty('--at', AT[btn.dataset.wall]); layers[on].classList.add('on'); layers[1 - on].classList.remove('on');
      walls.dataset.tone = btn.dataset.tone; a.textContent = btn.dataset.a; b.textContent = btn.dataset.b;
    };
    img.src = src;
  }));
}

/* Chithi: choose an envelope, read its letter. */
const letter = $('.letter');
$$('.env').forEach(env => env.addEventListener('click', () => {
  $$('.env').forEach(x => x.setAttribute('aria-pressed', x === env));
  $('p', letter).textContent = env.dataset.letter;
  letter.style.backgroundImage = `url(/img/chithi/p-${env.dataset.paper}-deckle.webp)`;
  letter.classList.remove('turn'); void letter.offsetWidth; letter.classList.add('turn');
}));

/* Hope looks at the pointer, as in the app. */
const pupils = $('.hope-pupils');
if (pupils && !calm) addEventListener('pointermove', e => {
  const r = pupils.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.max(Math.hypot(x, y), 90);
  pupils.setAttribute('transform', `translate(${(x / d * 3.2).toFixed(2)} ${(y / d * 4).toFixed(2)})`);
}, { passive: true });

/* Forms: go through this site's own address (vercel.json passes them on). Success is shown only when the server says so. */
$$('form.ask').forEach(form => form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form)), out = $('.status', form), btn = $('button', form), bn = document.documentElement.lang === 'bn';
  let body;
  if (form.dataset.kind === 'delete-account') {
    const id = f.identifier.trim(), email = /^\S+@\S+\.\S+$/.test(id);
    if (!email && id.replace(/\D/g, '').length < 8) { out.className = 'status'; out.textContent = form.dataset.bad; return; }
    body = { [email ? 'email' : 'phone']: id, reason: `[HopeChat website] ${f.reason || ''}`.trim() };
  } else body = { requestType: `HopeChat: ${f.topic}`, topic: 'hopechat', userName: f.name, userEmail: f.email, message: f.message, replyLanguage: bn ? 'Bangla' : 'English', pageUrl: location.href, submittedAt: new Date().toISOString() };
  btn.disabled = true; out.className = 'status'; out.textContent = form.dataset.wait;
  try {
    const r = await fetch(`/api/support/${form.dataset.kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json();
    if (!r.ok || j.success !== true) throw new Error();
    out.className = 'status ok'; out.textContent = form.dataset.done; form.reset();
  } catch { out.innerHTML = form.dataset.fail; /* our own text, with the email link */ }
  btn.disabled = false; out.scrollIntoView({ block: 'nearest' });
}));

/* Group invite and download pages */
const store = document.body.dataset.play, ua = navigator.userAgent, android = /Android/i.test(ua);
const join = $('[data-join]');
if (join) {
  const code = (location.pathname.match(/^\/group\/join\/([\w-]{1,128})\/?$/) || [])[1];
  if (code) join.href = android
    ? `intent://join-group/${code}#Intent;scheme=hopechat;package=com.hopechat;S.browser_fallback_url=${encodeURIComponent(store)};end`
    : `hopechat://join-group/${code}`;
  else { join.remove(); $$('[data-broken]').forEach(x => { x.hidden = false; }); }
}
if (document.body.dataset.go) { const to = android ? store : /iPhone|iPad/i.test(ua) ? document.body.dataset.ios : ''; if (to) location.replace(to); }
