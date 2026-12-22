// Shared by the designs: header state on scroll, and the menu on small screens.
{
  const top = document.querySelector('.top'), nav = document.querySelector('#nav'), burger = document.querySelector('.burger');
  const onScroll = () => top.classList.toggle('on', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const toggle = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.onclick = () => toggle(!nav.classList.contains('open'));
  nav.addEventListener('click', e => e.target.closest('a') && toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
}
