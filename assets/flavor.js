for (const trigger of document.querySelectorAll('.item [aria-controls]')) {
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
