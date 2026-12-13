// ===== Vernon Engenharia — interações =====

// Menu: fundo ao rolar + menu mobile
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.querySelectorAll('.nav__links a');

const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
links.forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', false);
}));

// Destaca o link da seção visível
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObserver.observe(s));

// Animação de entrada ao rolar
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.08 + 's';
  revealObserver.observe(el);
});

// Contadores (2021, 28 anos)
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const end = +el.dataset.target;
    const start = +(el.dataset.start || 0);
    const t0 = performance.now();
    const dur = 1600;
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

// Filtro do portfólio
const filters = document.querySelectorAll('.filter');
const works = [...document.querySelectorAll('.work')];
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  works.forEach(w => {
    const show = f === 'all' || w.dataset.cat === f;
    if (show) {
      w.classList.remove('is-hidden');
      w.style.opacity = 0; w.style.transform = 'scale(.96)';
      requestAnimationFrame(() => requestAnimationFrame(() => { w.style.opacity = 1; w.style.transform = 'none'; }));
    } else {
      w.classList.add('is-hidden');
    }
  });
}));

// Lightbox (galeria em tela cheia)
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
let lbItems = [];
let lbIndex = 0;

function openLightbox(items, index) {
  lbItems = items; lbIndex = index; showLb();
  lb.classList.add('is-open'); lb.setAttribute('aria-hidden', false);
  document.body.style.overflow = 'hidden';
}
function showLb() {
  const it = lbItems[lbIndex];
  lbImg.src = it.src; lbImg.alt = it.caption; lbCap.textContent = it.caption;
}
function closeLightbox() {
  lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', true);
  document.body.style.overflow = '';
}
const move = d => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); };

works.forEach(w => w.addEventListener('click', () => {
  const visible = works.filter(x => !x.classList.contains('is-hidden'));
  const items = visible.map(x => ({ src: x.querySelector('img').src, caption: x.querySelector('figcaption').textContent }));
  openLightbox(items, visible.indexOf(w));
}));
const thumbs = [...document.querySelectorAll('.thumb')];
thumbs.forEach((t, i) => t.addEventListener('click', () => {
  openLightbox(thumbs.map(x => ({ src: x.dataset.full, caption: x.dataset.caption })), i);
}));

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => move(-1));
document.getElementById('lbNext').addEventListener('click', () => move(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

// Formulário -> WhatsApp
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const nome = document.getElementById('fName').value.trim();
  const servico = document.getElementById('fService').value;
  const msg = document.getElementById('fMsg').value.trim();
  const texto = `Olá! Meu nome é ${nome}. Gostaria de um orçamento de: ${servico}.` + (msg ? `\n\n${msg}` : '');
  window.open('https://wa.me/5531999985579?text=' + encodeURIComponent(texto), '_blank');
});

// Ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();
