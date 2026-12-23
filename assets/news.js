(() => {
  const en = document.documentElement.lang === 'en';
  const topics = en
    ? {all:'All',company:'Company',brands:'Brands',awards:'Awards',quality:'Quality',events:'Events'}
    : {all:'Все',company:'Компания',brands:'Бренды',awards:'Награды',quality:'Качество',events:'События'};
  const translations = {'Русская':'Russkaya','Вкус жизни':'Taste of Life','Седой Кавказ':'Sedoy Kavkaz'};
  const $ = id => document.getElementById(id);
  const brand = $('brand'), year = $('year'), more = $('more'), list = $('articles');
  const dateFormat = new Intl.DateTimeFormat(en?'en-GB':'ru-RU',{dateStyle:'long',timeZone:'UTC'});
  const step = 9;
  let topic = 'all', shown = 0, matches = [];
  for (const [key,label] of Object.entries(topics)) {
    const button = document.createElement('button');
    button.textContent = label;
    button.value = key;
    button.onclick = () => { topic = key; filter(); };
    $('topics').append(button);
  }
  for (const name of new Set(newsPosts.flatMap(p=>p.brands))) {
    brand.add(new Option(en && translations[name] || name,name));
  }
  for (const y of new Set(newsPosts.map(p=>p.date.slice(0,4)))) year.add(new Option(y,y));

  function card(post) {
    const link = document.createElement('a');
    link.href = (en ? 'article-en.html?id=' : 'article.html?id=') + post.id;
    if (en) link.title = 'Read the original in Russian';
    link.innerHTML = '<div><img alt="" loading="lazy"></div><time></time><span></span><h2></h2>';
    const [frame,time,label,title] = link.children;
    frame.firstChild.src = post.image;
    time.dateTime = post.date;
    time.textContent = dateFormat.format(new Date(post.date)).replace(/ г\.$/,'');
    label.textContent = topics[post.topic];
    title.textContent = en ? post.en : post.archiveTitle || post.title;
    return link;
  }
  function next() {
    const batch = matches.slice(shown,shown+step).map(card);
    list.append(...batch);
    if (shown) batch[0]?.focus({preventScroll:true});
    shown += batch.length;
    more.hidden = shown >= matches.length;
    $('count').textContent = matches.length
      ? (en ? 'Showing ' + shown + ' of ' : 'Показано ' + shown + ' из ') + matches.length
      : (en ? 'No matching news' : 'По этим фильтрам новостей нет');
  }
  function filter() {
    for (const button of $('topics').children) button.setAttribute('aria-pressed',button.value===topic);
    matches = newsPosts.filter(p=>(topic==='all'||p.topic===topic) &&
      (!brand.value || p.brands.includes(brand.value)) && p.date.startsWith(year.value));
    $('clear').hidden = topic==='all' && !brand.value && !year.value;
    list.replaceChildren();
    shown = 0;
    next();
  }
  $('clear').onclick = () => {
    topic = 'all';
    year.value = brand.value = '';
    filter();
    $('topics').firstChild.focus({preventScroll:true});
  };
  brand.onchange = year.onchange = filter;
  more.onclick = next;
  filter();
})();
