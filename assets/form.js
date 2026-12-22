// The static preview has no server: the form opens the visitor's e-mail app with the message filled in.
// When a design goes into the ASP.NET site, post to the existing contact handler instead.
document.querySelectorAll('form.form').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const label = n => form.elements[n].closest('label').firstChild.textContent.trim();
  const v = n => form.elements[n].value.trim();
  const body = ['name', 'email', 'city', 'phone'].filter(v).map(n => `${label(n)}: ${v(n)}`).join('\n') + `\n\n${v('msg')}`;
  location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Global Words: ' + v('name'))}&body=${encodeURIComponent(body)}`;
  form.querySelector('.sent').hidden = false;
}));
