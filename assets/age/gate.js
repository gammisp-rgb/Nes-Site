(() => {
  const root = document.documentElement;
  const key = 'nes-site:age18';
  try {
    if (sessionStorage.getItem(key) === 'yes') {
      root.classList.remove('age-pending');
      return;
    }
  } catch {
    // Без доступа к хранилищу подтверждение действует на текущей странице.
  }

  const english = root.lang === 'en' || new URLSearchParams(location.search).get('lang') === 'en';
  const copy = english
    ? { question: 'Are you 18 or older?', yes: 'Yes', no: 'No', denied: 'For ages 18 and up only', back: 'Back to the question' }
    : { question: 'Вам уже есть 18 лет?', yes: 'Да', no: 'Нет', denied: 'Вход только с 18 лет', back: 'Вернуться к вопросу' };

  const dialog = document.createElement('dialog');
  dialog.id = 'age-gate';
  dialog.setAttribute('closedby', 'none');
  dialog.lang = english ? 'en' : 'ru';
  dialog.setAttribute('aria-labelledby', 'age-question');
  dialog.innerHTML = `
    <div class="age-stage">
      <div class="ribbons">
        <div class="ribbon top">
          <img src="assets/age/glass.svg" class="age-glass" alt="" decoding="sync">
          <img src="assets/fast/kultura-logo.webp" class="age-logo" alt="" role="img" aria-label="${english ? 'Cultura' : 'Культура'}" decoding="sync" width="400" height="73">
        </div>
        <div class="ribbon bottom">
          <h2 id="age-question" autofocus tabindex="-1">${copy.question}</h2>
          <div class="actions">
            <button type="button" class="yes">${copy.yes}</button>
            <button type="button" class="no">${copy.no}</button>
          </div>
          <button type="button" class="back" hidden>${copy.back}</button>
        </div>
      </div>
    </div>`;

  const question = dialog.querySelector('#age-question');
  const actions = dialog.querySelector('.actions');
  const back = dialog.querySelector('.back');
  function setDenied(denied) {
    actions.hidden = denied;
    back.hidden = !denied;
    question.textContent = denied ? copy.denied : copy.question;
    question.focus({ preventScroll: true });
  }
  // При закрытии системной кнопкой браузер не всегда позволяет отменить событие.
  dialog.addEventListener('close', () => {
    if (dialog.isConnected && !dialog.open) dialog.showModal();
  });
  dialog.addEventListener('cancel', event => event.preventDefault());
  dialog.querySelector('.no').addEventListener('click', () => setDenied(true));
  back.addEventListener('click', () => setDenied(false));
  dialog.querySelector('.yes').addEventListener('click', () => {
    try {
      sessionStorage.setItem(key, 'yes');
    } catch {
      // Страница доступна и при отключённом sessionStorage.
    }
    dialog.close();
    document.body.inert = false;
    dialog.remove();
    root.classList.remove('age-pending');
    window.dispatchEvent(new Event('resize'));
  });
  document.body.inert = true;
  document.body.append(dialog);
  dialog.showModal();
})();
