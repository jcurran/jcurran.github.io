// Selected work: turn the project groups into tabs and thumbnails.
// The projects are all in the HTML, so the page still works without this script.
// On phones, styles.css collapses the tabs into a menu that the chevron button opens,
// and swaps the thumbnails for Previous and Next buttons.
{
  const root = document.querySelector('.work-groups');
  const groups = [...root.querySelectorAll('.work-group')].map((el) => ({
    el,
    title: el.querySelector('h3'),
    items: [...el.querySelectorAll('.work-item')],
    thumbs: [],
    current: 0,
  }));

  const makeRow = (className, label) => {
    const row = document.createElement('div');
    row.className = className;
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', label);
    return row;
  };

  const makeButton = (onClick) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', onClick);
    return button;
  };

  const makeChevron = () => document.querySelector('.menu-toggle svg').cloneNode(true);

  const showProject = (group, index) => {
    group.current = index;
    group.items.forEach((item, i) => { item.hidden = i !== index; });
    group.thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
    if (group.position) group.position.textContent = `${index + 1} of ${group.items.length}`;
  };

  // Previous and Next wrap around, so neither button is ever a dead end
  const makeSteps = (group) => {
    const step = (by) => showProject(group, (group.current + by + group.items.length) % group.items.length);
    const steps = makeRow('work-steps', 'Browse projects');
    const previous = makeButton(() => step(-1));
    previous.append(makeChevron(), 'Previous');
    const next = makeButton(() => step(1));
    next.append('Next', makeChevron());
    group.position = document.createElement('span');
    group.position.setAttribute('role', 'status');
    steps.append(previous, group.position, next);
    return steps;
  };

  const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const showGroup = (index) => {
    groups.forEach((group, i) => {
      group.el.hidden = i !== index;
      group.tab.setAttribute('aria-pressed', String(i === index));
    });
    toggleLabel.textContent = groups[index].title.textContent;
    showProject(groups[index], 0);
  };

  const sets = makeRow('work-sets', 'Choose a set of projects');
  const toggle = makeButton(() => setOpen(!isOpen()));
  toggle.className = 'work-toggle';
  toggle.setAttribute('aria-controls', 'work-tabs');
  const toggleLabel = document.createElement('span');
  toggle.append(toggleLabel, makeChevron());

  const tabs = document.createElement('div');
  tabs.className = 'work-tabs thirds';
  tabs.id = 'work-tabs';
  sets.append(toggle, tabs);
  sets.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });

  groups.forEach((group, g) => {
    group.tab = makeButton(() => {
      showGroup(g);
      if (!isOpen()) return;
      // The chosen tab leaves the menu, so move focus back to the button
      setOpen(false);
      toggle.focus();
    });
    group.tab.textContent = group.title.textContent;
    tabs.append(group.tab);

    if (!group.items.length) return;
    const strip = makeRow('work-thumbs', 'Choose a project');
    group.thumbs = group.items.map((item, i) => {
      const thumb = makeButton(() => showProject(group, i));
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.alt = '';
      image.src = item.querySelector('img').getAttribute('src');
      const label = document.createElement('span');
      label.textContent = item.dataset.label;
      thumb.append(image, label);
      return thumb;
    });
    strip.append(...group.thumbs);
    group.title.after(strip, makeSteps(group));
  });

  root.prepend(sets);
  root.classList.add('picker');
  setOpen(false);
  showGroup(0);
}
