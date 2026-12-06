'use strict';
/* ===== State ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k){ try{return localStorage.getItem('passione.'+k)}catch(e){return null} }, set(k,v){ try{localStorage.setItem('passione.'+k,v)}catch(e){} } };
let lang = store.get('lang'); if (!I18N[lang]) lang = 'ru';
const toastEl = $('#toast'); let tt;
function toast(m){ toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 1800); }

function render(){
  const d = I18N[lang];
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(e => e.textContent = d[e.dataset.i18n] ?? '');
  $$('[data-brand]').forEach(e => e.textContent = CONFIG.brand);
  document.title = CONFIG.brand;
  $('#dFounded').textContent = CONFIG.founded[lang];
  $('#dId').textContent = CONFIG.id;
  $('#dDesc').textContent = CONFIG.description[lang];
  $('#copy').textContent = `© ${CONFIG.year} ${CONFIG.brand}. ${d.rights.toUpperCase()}`;
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  $('#joinBtn').href = $('#tgLink').href = CONFIG.telegram;
  $('#ownerBtn').href = CONFIG.owner;
  $$('[data-arrow]').forEach(e => {
    e.textContent = e.textContent.replace(/\s*[↗→↓]\s*$/, '');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'arr ' + e.dataset.arrow); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<use href="#a-' + e.dataset.arrow + '"/>';
    e.appendChild(svg);
  });
}
function setLang(l){
  if (l === lang) return;
  lang = l; store.set('lang', l);
  document.body.classList.add('sw');
  setTimeout(() => { render(); document.body.classList.remove('sw'); toast(I18N[lang].toast_lang); }, 250);
}
function setTheme(t, say){
  document.documentElement.dataset.theme = t; store.set('theme', t);
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'light' ? '#f4f1ec' : '#050505';
  if (say) toast(I18N[lang]['toast_' + t]);
}

/* ===== Init ===== */
render();
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));

const menu = $('#menu'), burger = $('#burger');
function setMenu(o){ menu.classList.toggle('open', o); menu.setAttribute('aria-hidden', !o); burger.setAttribute('aria-expanded', o); document.body.classList.toggle('menu-open', o); }
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('resize', () => { if (innerWidth >= 1000) setMenu(false); });

/* Tap to reveal redacted text (touch screens have no hover) */
$$('.redact').forEach(r => r.addEventListener('click', () => r.classList.toggle('show')));

/* Loader */
const loader = $('#loader'); let pct = 0, finished = false;
function finish(){ if (finished) return; finished = true; loader.classList.add('done'); document.body.classList.remove('loading'); }
const iv = setInterval(() => {
  pct = Math.min(100, pct + 4); $('#pct').textContent = pct; $('.bar i').style.width = pct + '%';
  if (pct >= 100){ clearInterval(iv); $('#ldok').classList.add('on'); setTimeout(finish, 600); }
}, 70);
loader.addEventListener('click', finish);

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.rv').forEach((e, i) => { e.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(e); });

/* Scroll progress */
const prog = $('#prog');
addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
