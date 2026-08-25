(() => {
  const languageSelect = document.getElementById('language-select');
  const controls = document.querySelector('.language-menu');
  const trigger = document.getElementById('language-menu-button');
  const panel = document.getElementById('language-menu-list');
  const options = [...document.querySelectorAll('.language-menu__option')];

  if (!languageSelect || !controls || !trigger || !panel || options.length === 0) return;

  const close = (restoreFocus = false) => {
    trigger.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (restoreFocus) trigger.focus();
  };

  const update = () => {
    const selected = options.find(option => option.dataset.language === languageSelect.value) || options[0];
    trigger.querySelector('.language-menu__flag').textContent = selected.dataset.code;
    trigger.querySelector('.language-menu__label').textContent = selected.children[1].textContent.trim();
    trigger.setAttribute('aria-label', `Interface language: ${selected.children[1].textContent.trim()}`);
    options.forEach(option => option.setAttribute('aria-checked', String(option === selected)));
  };

  const open = (last = false) => {
    trigger.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    const selected = options.find(option => option.getAttribute('aria-checked') === 'true');
    (last ? options.at(-1) : selected || options[0]).focus();
  };

  trigger.addEventListener('click', () => trigger.getAttribute('aria-expanded') === 'true' ? close() : open());
  trigger.addEventListener('keydown', event => {
    if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      open(event.key === 'ArrowUp');
    }
  });

  options.forEach(option => option.addEventListener('click', () => {
    languageSelect.value = option.dataset.language;
    languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
    update();
    close(true);
  }));

  panel.addEventListener('keydown', event => {
    const index = options.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      options[(index + step + options.length) % options.length].focus();
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      options[event.key === 'Home' ? 0 : options.length - 1].focus();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    }
    if (event.key === 'Tab') close();
  });

  document.addEventListener('pointerdown', event => {
    if (!controls.contains(event.target)) close();
  });
  document.addEventListener('languageChanged', update);
  update();
})();
