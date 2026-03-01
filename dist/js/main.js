// ── NAV scroll com fundo ──
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
});

// ── Scroll suave dos links ──
const sections = ['#inicio', '#filmes', '#personagens', '#sobre'];
document.querySelectorAll('.nav__links a').forEach((link, i) => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(sections[i])?.scrollIntoView({ behavior: 'smooth' });
    });
});