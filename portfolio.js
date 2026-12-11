// Portfolio category filter: all work remains accessible when JavaScript is disabled.
const filter = document.querySelector('.portfolio-filter');
const sections = [...document.querySelectorAll('[data-category]')];
if (filter && sections.length) {
  const buttons = [...filter.querySelectorAll('button[data-filter]')];
  const status = filter.querySelector('.filter-status');
  filter.hidden = false;
  function showCategory(category) {
    for (const section of sections) section.hidden = category !== 'all' && section.dataset.category !== category;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    const active = buttons.find(button => button.dataset.filter === category);
    status.textContent = category === 'all' ? 'Showing all work.' : `Showing ${active.textContent}.`;
    for (const section of sections) if (section.hidden) section.querySelectorAll('video').forEach(video => video.pause());
  }
  buttons.forEach(button => button.addEventListener('click', () => showCategory(button.dataset.filter)));
  function revealLinkedSection() {
    const target = sections.find(section => '#' + section.id === window.location.hash);
    if (target && target.hidden) showCategory('all');
  }
  window.addEventListener('hashchange', revealLinkedSection);
  revealLinkedSection();
}
