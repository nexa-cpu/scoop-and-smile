// Put the shop's WhatsApp number here, digits only, e.g. '2637XXXXXXXX'
const WHATSAPP = '';
const $ = s => document.querySelector(s);
const money = n => '$' + n.toFixed(2);
const cart = {
  get() { try { return JSON.parse(localStorage.sns || '[]'); } catch { return []; } },
  set(a) { try { localStorage.sns = JSON.stringify(a); } catch {} badge(); },
  add(n, p, i) { this.set([...this.get(), { n, p, i }]); }
};
function badge() { const e = $('#count'); if (e) e.textContent = cart.get().length || ''; }
const page = document.body.dataset.p;
// No payment logo files yet; the payment choices are already listed as text
$('.pays')?.remove();
const photo = n => `media/${n}.webp`;
const pic = t => [[/loaf/i,'loaf'],[/soft serve|giant/i,'cone'],[/sundae/i,'sundae'],[/smoothie/i,'strawberries'],[/blueberry/i,'blueberry'],[/mint|after eight/i,'trays-rate'],[/toffee|caramel|biscoff/i,'waffle'],[/choc|brownie|oreo/i,'chocolate-cake']].find(([r]) => r.test(t))?.[1] || 'scoops';
const thumb = src => Object.assign(document.createElement('img'), { src, className: 'thumb', alt: '' });
document.head.insertAdjacentHTML('beforeend', '<style>nav.glass{padding:6px}nav a{font-size:13px;padding:10px 8px}.thumb{width:64px;height:64px;object-fit:cover;border-radius:16px;flex:none}.row span{flex:1}.brand{position:absolute;top:12px;right:12px;z-index:5}.brand img{width:64px;height:64px;object-fit:cover;border-radius:50%}</style>');
document.body.insertAdjacentHTML('beforeend', `<a class="brand" href="index.html"><img src="media/logo.webp" alt="Scoop 'n' Smile home"></a>`);
document.body.insertAdjacentHTML('beforeend', '<nav class="glass">' + [['index','Home'],['menu','Menu'],['build','Build'],['gallery','Gallery'],['order','Order'],['visit','Visit']].map(([f,t]) => `<a href="${f}.html" class="${f === page ? 'on' : ''}">${t}${f === 'order' ? ' <span id="count"></span>' : ''}</a>`).join('') + '</nav>');
badge();
document.addEventListener('DOMContentLoaded', () => {
  if (page !== 'menu') return;
  const card = document.createElement('div'); card.className = 'glass'; card.innerHTML = '<h3>More at the counter</h3>';
  ['Red Velvet','Lemon Cheesecake','Snickers','Bar One','Blueberry','Toffee Fudge','Chocolate Cake','After Eight','Passion Fruit'].forEach(n => {
    const r = document.createElement('div'); r.className = 'row'; r.innerHTML = `<span>${n} scoop<br><b>$2.00</b></span><button>Add</button>`;
    r.lastChild.onclick = () => { cart.add(n + ' scoop', 2); r.lastChild.textContent = 'Added'; }; card.append(r);
  });
  $('#m').prepend(card);
  document.querySelectorAll('#m .row').forEach(r => r.prepend(thumb(photo(pic(r.querySelector('span').textContent)))));
});
if (page === 'order') new MutationObserver(() => {
  const a = cart.get();
  document.querySelectorAll('#items .row').forEach((r, k) => { if (a[k] && !r.querySelector('img')) r.prepend(thumb(a[k].i || photo(pic(a[k].n)))); });
}).observe($('#items'), { childList: true });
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
