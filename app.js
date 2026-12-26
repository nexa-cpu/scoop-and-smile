// Put the shop's WhatsApp number here, digits only, e.g. '2637XXXXXXXX'
const WHATSAPP = '';
const $ = s => document.querySelector(s);
const money = n => '$' + n.toFixed(2);
const cart = {
  get() { try { return JSON.parse(localStorage.sns || '[]'); } catch { return []; } },
  set(a) { try { localStorage.sns = JSON.stringify(a); } catch {} badge(); },
  add(n, p) { this.set([...this.get(), { n, p }]); }
};
function badge() { const e = $('#count'); if (e) e.textContent = cart.get().length || ''; }
const page = document.body.dataset.p;
document.body.insertAdjacentHTML('beforeend', '<nav class="glass">' + [['index','Home'],['menu','Menu'],['build','Build'],['order','Order'],['visit','Visit']].map(([f,t]) => `<a href="${f}.html" class="${f === page ? 'on' : ''}">${t}${f === 'order' ? ' <span id="count"></span>' : ''}</a>`).join('') + '</nav>');
badge();
document.querySelectorAll('.film').forEach(f => {
  const s = [...f.querySelectorAll(':scope>img,:scope>video')];
  let i = 0;
  function show() {
    s.forEach((e, k) => e.classList.toggle('on', k === i));
    const v = s[i].tagName === 'VIDEO';
    if (v) { s[i].currentTime = 0; s[i].play().catch(() => {}); }
    if (s.length > 1 && !matchMedia('(prefers-reduced-motion:reduce)').matches) setTimeout(() => { i = (i + 1) % s.length; show(); }, v ? 6000 : 3500);
  }
  setTimeout(show, 50);
});
