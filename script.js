
/* Theme toggle */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) themeToggle.textContent = '🌞'; else themeToggle.textContent = '🌙';
});

/* Burger menu */
const burger = document.getElementById('burger');
const mainNav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
  burger.classList.toggle('open');
});

/* Intersection animations (repeatable) */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('show');
    else e.target.classList.remove('show');
  });
},{threshold:0.15});
document.querySelectorAll('.animate').forEach(el => { el.classList.add('hidden'); io.observe(el); });

/* Nav active on scroll */
const navLinks = document.querySelectorAll('.main-nav .nav-link');
const sections = Array.from(document.querySelectorAll('main .section, .hero'));
function onScroll() {
  const scrollPos = window.scrollY + 140;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.id || 'home';
    const link = document.querySelector(`.main-nav .nav-link[href="#${id}"]`);
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(l=>l.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
  const toTop = document.getElementById('toTop');
  if(window.scrollY > 400) toTop.style.display = 'block'; else toTop.style.display = 'none';
}
window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

/* toTop button */
document.getElementById('toTop').addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));
