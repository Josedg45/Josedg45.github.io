// Project filter. Without JavaScript the buttons stay hidden and every project shows.
const tabs = document.querySelector('.tabs');
const list = document.querySelector('.cards');
const status = document.querySelector('[role="status"]');

tabs.hidden = false;
tabs.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const focus = button.dataset.f;
  let shown = 0;
  for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab === button));
  for (const card of list.children) {
    card.hidden = focus !== 'all' && card.dataset.focus !== focus;
    if (!card.hidden) shown += 1;
  }
  list.classList.toggle('filtered', focus !== 'all');
  list.classList.toggle('single', shown === 1);
  status.textContent = `${shown} ${shown === 1 ? 'project' : 'projects'} shown`;
});
