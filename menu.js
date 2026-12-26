// Phone menu: the chevron in the masthead shows and hides the section links.
// styles.css only collapses the links on narrow screens with scripting on.
{
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById(toggle.getAttribute('aria-controls'));
  const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  toggle.parentElement.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });
}
