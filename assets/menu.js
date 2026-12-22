for (const menu of document.querySelectorAll('.company-menu')) {
  const close = event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  };
  document.addEventListener('click', close);
  document.addEventListener('focusin', closeOutside);
  function closeOutside(event) {
    if (!menu.contains(event.target)) menu.open = false;
  }
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.stopPropagation();
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
