(() => {
  const en = document.documentElement.lang === 'en';
  const labels = en
    ? ['Certificate', 'Amendment', 'Close', 'Previous document', 'Next document', 'Zoom in', 'Fit to screen']
    : ['Свидетельство', 'Изменение', 'Закрыть', 'Предыдущий документ', 'Следующий документ', 'Увеличить', 'По размеру экрана'];
  const thumbs = [...document.querySelectorAll('.documents button')];
  const dialog = document.createElement('dialog');
  dialog.className = 'doc-view';
  dialog.setAttribute('aria-labelledby', 'doc-title');
  const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
  const control = (label, path) => '<button type="button" aria-label="'+ labels[label] +'">' + icon(path) + '</button>';
  dialog.innerHTML = '<header><span id="doc-title" aria-live="polite"></span>' +
    control(2, 'M6 6l12 12M6 18L18 6') + '</header><div class="doc-stage"></div><footer>' +
    control(3, 'M20 12H4m7-7-7 7 7 7') + control(5, '') + control(4, 'M4 12h16m-7-7 7 7-7 7') + '</footer>';
  document.body.append(dialog);
  const [close, prev, zoom, next] = dialog.querySelectorAll('button');
  const stage = dialog.querySelector('.doc-stage');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let page, sheet, drag;

  function setZoom(on, x = .5, y = .5) {
    stage.classList.toggle('zoomed', on);
    zoom.setAttribute('aria-label', labels[on ? 6 : 5]);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.innerHTML = icon('M21 21l-5.5-5.5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 10h8' + (on ? '' : 'M10 6v8'));
    stage.scrollLeft = stage.scrollWidth * x - stage.clientWidth / 2;
    stage.scrollTop = stage.scrollHeight * y - stage.clientHeight / 2;
  }
  function show(index, direction = 0) {
    page = (index + thumbs.length) % thumbs.length;
    const source = thumbs[page].querySelector('.document-sheet');
    sheet = source.cloneNode(true);
    sheet.querySelector('img').loading = 'eager';
    stage.replaceChildren(sheet);
    dialog.querySelector('#doc-title').textContent = labels[page] + '  ·  ' + (page + 1) + ' / ' + thumbs.length;
    if (!dialog.open) dialog.showModal();
    setZoom(false);
    if (reduced.matches) return;
    const from = source.getBoundingClientRect();
    const to = sheet.getBoundingClientRect();
    const dx = from.left - to.left + (from.width - to.width) / 2;
    const dy = from.top - to.top + (from.height - to.height) / 2;
    const start = direction ? 'translateX(' + direction * 45 + 'px)'
      : 'translate(' + dx + 'px,' + dy + 'px) scale(' + from.width / to.width + ')';
    sheet.animate([{transform:start, opacity:direction ? 0 : .65}, {transform:'none',opacity:1}],
      {duration:direction ? 240 : 400, easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  thumbs.forEach((button, index) => button.addEventListener('click', () => show(index)));
  close.onclick = () => dialog.close();
  prev.onclick = () => show(page - 1, -1);
  next.onclick = () => show(page + 1, 1);
  const enlarged = () => stage.classList.contains('zoomed');
  zoom.onclick = () => setZoom(!enlarged());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      (event.key === 'ArrowLeft' ? prev : next).click();
    }
  });
  stage.addEventListener('pointerdown', event => {
    drag = null;
    if (!enlarged() || event.target !== sheet || event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {x:event.clientX, y:event.clientY, left:stage.scrollLeft, top:stage.scrollTop};
    sheet.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    if (!drag || !sheet.hasPointerCapture(event.pointerId)) return;
    const dx = drag.x - event.clientX, dy = drag.y - event.clientY;
    if (Math.hypot(dx,dy) > 4) drag.moved = true;
    stage.scrollLeft = drag.left + dx;
    stage.scrollTop = drag.top + dy;
  });
  stage.addEventListener('click', event => {
    if (drag?.moved) return;
    if (event.target === stage) return dialog.close();
    const rect = sheet.getBoundingClientRect();
    setZoom(!enlarged(), (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  });
})();
