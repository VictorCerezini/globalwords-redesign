// Stacking service cards: each one keeps scrolling until its last line has passed the middle of the window,
// then rests while the next slides over, so text still being read is never covered.
{
  const cards = [...document.querySelectorAll('.stack article')];
  const pin = () => cards.forEach(c => {
    const bottoms = [...c.querySelectorAll('.text p')].map(e => e.getBoundingClientRect().bottom);
    const end = Math.max(...bottoms) - c.getBoundingClientRect().top;
    c.style.setProperty('--pin', Math.round(Math.min(96, innerHeight * .54 - end)) + 'px');
  });
  const watch = new ResizeObserver(pin); cards.forEach(c => watch.observe(c)); addEventListener('resize', pin); pin();
}
