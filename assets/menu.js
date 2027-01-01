document.documentElement.classList.add('js');
const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navegacion');
if (menu && navigation) {
  const close = (focus = false) => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menú');
    navigation.dataset.open = 'false';
    document.body.classList.remove('menu-open');
    if (focus) menu.focus();
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    navigation.dataset.open = String(open);
    document.body.classList.toggle('menu-open', open);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => {
    if (menu.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') close(true);
    if (event.key === 'Tab') {
      const last = [...navigation.querySelectorAll('a')].at(-1);
      if (event.shiftKey && document.activeElement === menu) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); menu.focus(); }
    }
  });
  matchMedia('(min-width:768px)').addEventListener('change', event => { if (event.matches) close(); });
}
if (header) { const paint = () => header.classList.toggle('scrolled', scrollY > 20); addEventListener('scroll', paint, { passive: true }); paint(); }
