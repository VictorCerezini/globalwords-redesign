{
  // service sheets
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => document.getElementById(b.dataset.open).showModal());
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => e.target === d && d.close()));

  // the bubble in the picture says the company's promise in each language, in turn
  const lines = [...document.querySelectorAll('.live p')]; let i = 0;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { lines[i].classList.remove('on'); i = (i + 1) % lines.length; lines[i].classList.add('on'); }, 3000);
}
