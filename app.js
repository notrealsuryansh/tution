(() => {
  const toolbar = document.querySelector('.filters');
  const buttons = Array.from(toolbar.querySelectorAll('button'));
  const cards = Array.from(document.querySelectorAll('[data-group]'));
  const status = document.querySelector('#filter-status');
  function filter(category) {
    let count = 0;
    cards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.group !== category;
      if (!card.hidden) count++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    status.textContent = count + (count === 1 ? ' programme shown' : ' programmes shown');
  }
  toolbar.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
  document.querySelectorAll('[data-go-category]').forEach(link => link.addEventListener('click', () => filter(link.dataset.goCategory)));
  addEventListener('hashchange', () => {
    const target = cards.find(card => '#' + card.id === location.hash);
    if (target && target.hidden) filter(target.dataset.group);
  });

  const dialog = document.querySelector('#enquiry');
  if (typeof dialog.showModal !== 'function') return;
  const select = document.querySelector('#programme');
  const draft = document.querySelector('#whatsapp-draft');
  function update() {
    const programme = select.value ? ' for ' + select.value : '';
    const message = 'Hello, I would like to ask about the current batch' + programme + '. Could you share the timings, class format, fees and availability?';
    draft.href = 'https://wa.me/919953908690?text=' + encodeURIComponent(message);
  }
  let returnFocus;
  document.querySelectorAll('[data-enquiry]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    event.preventDefault();
    returnFocus = link;
    select.value = link.dataset.enquiry || '';
    update();
    dialog.showModal();
    select.focus();
  }));
  select.addEventListener('change', update);
  dialog.addEventListener('close', () => returnFocus?.focus());
})();