const recipePrint = document.querySelector('.wr-print');
if (recipePrint) {
  recipePrint.hidden = false;
  recipePrint.addEventListener('click', () => window.print());
}

const quantityControls = document.querySelector('.wr-quantity-controls');
if (quantityControls) {
  const count = quantityControls.querySelector('output');
  const decrease = quantityControls.querySelector('[data-portion-change="-1"]');
  const portionButtons = quantityControls.querySelectorAll('[data-portion-change]');
  const measureButtons = quantityControls.querySelectorAll('[data-measure]');
  const millilitresPerPart = Number(quantityControls.querySelector('.wr-measures').dataset.mlPerPart);
  const partNote = document.querySelector('[data-part-note]');
  const recipeYield = document.querySelector('[data-recipe-yield]');
  const amounts = document.querySelectorAll('[data-recipe-amount]');
  const formatNumber = new Intl.NumberFormat('ru');
  const plural = new Intl.PluralRules('ru');
  const portionNames = { one: 'порция', few: 'порции', many: 'порций', other: 'порции' };
  const partNames = { one: 'часть', few: 'части', many: 'частей', other: 'части' };
  let portions = 1;
  let measure = 'ml';

  function renderAmounts() {
    const showParts = measure === 'parts';
    partNote.hidden = !showParts;
    for (const button of portionButtons) button.disabled = showParts;
    decrease.setAttribute('aria-disabled', String(showParts || portions === 1));
    recipeYield.textContent = showParts ? 'По выбранной мере' : count.value + ' ' + portionNames[plural.select(portions)];
    for (const amount of amounts) {
      const base = Number(amount.dataset.recipeAmount);
      const quantity = showParts ? base / millilitresPerPart : base * portions;
      const unit = showParts ? partNames[plural.select(quantity)] : amount.dataset.recipeUnit;
      amount.textContent = formatNumber.format(quantity) + ' ' + unit;
    }
  }

  quantityControls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;

    if (button.dataset.measure) {
      measure = button.dataset.measure;
      for (const option of measureButtons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
    } else {
      portions += Number(button.dataset.portionChange);
      count.value = formatNumber.format(portions);
    }
    renderAmounts();
  });
  partNote.textContent = 'Части показывают пропорцию. Для одной порции примите 1 часть за ' + formatNumber.format(millilitresPerPart) + ' мл.';
  quantityControls.hidden = false;
}

const story = document.querySelector('.wr-story');
const storyParagraphs = story?.querySelectorAll('p');
if (storyParagraphs?.length > 2) {
  const rest = document.createRange();
  rest.setStartAfter(storyParagraphs[1]);
  rest.setEnd(story, story.childNodes.length);

  const details = document.createElement('details');
  details.className = 'wr-story-more';
  const summary = document.createElement('summary');
  const label = document.createElement('span');
  label.textContent = 'Читать дальше';
  summary.append(label);
  details.append(summary, rest.extractContents());
  story.append(details);
  details.addEventListener('toggle', () => {
    label.textContent = details.open ? 'Свернуть историю' : 'Читать дальше';
  });
}
