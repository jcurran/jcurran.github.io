// Selected work: turn the project groups into tabs and thumbnails.
// The projects are all in the HTML, so the page still works without this script.
{
  const root = document.querySelector('.work-groups');
  const groups = [...root.querySelectorAll('.work-group')].map((el) => ({
    el,
    title: el.querySelector('h3'),
    items: [...el.querySelectorAll('.work-item')],
    thumbs: [],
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

  const showProject = (group, index) => {
    group.items.forEach((item, i) => { item.hidden = i !== index; });
    group.thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
  };

  const showGroup = (index) => {
    groups.forEach((group, i) => {
      group.el.hidden = i !== index;
      group.tab.setAttribute('aria-pressed', String(i === index));
    });
    showProject(groups[index], 0);
  };

  const tabs = makeRow('work-tabs thirds', 'Choose a set of projects');
  groups.forEach((group, g) => {
    group.tab = makeButton(() => showGroup(g));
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
    group.title.after(strip);
  });

  root.prepend(tabs);
  root.classList.add('picker');
  showGroup(0);
}
