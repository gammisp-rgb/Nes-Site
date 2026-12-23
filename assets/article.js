(() => {
  const en = document.documentElement.lang === 'en';
  const get = selector => document.querySelector(selector);
  const id = new URLSearchParams(location.search).get('id');
  const post = id === null ? newsPosts[0] : newsPosts.find(p => p.id === id);
  if (!post || !articleBodies[post.id]) {
    get('.story article').textContent = en ? 'Article unavailable' : 'Новость не найдена';
    get('.related').hidden = true;
    return;
  }
  const url = (item, english) => (english ? 'article-en.html?id=' : 'article.html?id=') + encodeURIComponent(item.id);
  const title = p => en ? p.en : p.archiveTitle || p.title;
  const topics = en
    ? {company:'Company',brands:'Brands',awards:'Awards',quality:'Quality',events:'Events'}
    : {company:'Компания',brands:'Бренды',awards:'Награды',quality:'Качество',events:'События'};
  const date = p => new Date(p.date).toLocaleDateString(en?'en-GB':'ru-RU',{dateStyle:'long',timeZone:'UTC'}).replace(/ г\.$/,'');
  for (const link of document.querySelectorAll('.language a,link[rel="alternate"]')) {
    link.href = url(post,link.hreflang === 'en');
  }
  document.title = title(post) + (en ? ' — Cultura' : ' — Культура');
  get('.story h1').textContent = title(post);
  get('.byline time').dateTime = post.date;
  get('.byline time').textContent = date(post);
  get('.byline span').textContent = topics[post.topic];
  get('.cover').src = post.image;

  const copy = get('.story .copy');
  const photos = [];
  const suffix = en ? '-en' : '';
  const qualityStory = ['32340','32279'].includes(post.id);
  let reference = false;
  let gallery;
  for (const block of articleBodies[post.id]) {
    if (typeof block === 'string') {
      gallery = null;
      const section = /^справка:?$/i.test(block);
      const paragraph = document.createElement(section ? 'h2' : 'p');
      if (section) reference = true;
      if (!reference && (qualityStory || post.id === '32236')) {
        const parts = qualityStory
          ? block.split(/(«Moskovskaya»|«Русская»|«Stolichnaya»)/)
          : block.replaceAll('STOLICHNAYA ORGANIC','«Stolichnaya Organic»').split(/(«Stolichnaya Organic»)/);
        parts.forEach((part,i) => {
          if (i % 2 === 0) return paragraph.append(part);
          const name = document.createElement('strong');
          name.textContent = part;
          if (qualityStory || !copy.childElementCount) return paragraph.append(name);
          const link = document.createElement('a');
          link.className = 'organic-link';
          link.href = 'stolichnaya'+suffix+'.html#organic';
          link.append(name);
          paragraph.append(link);
        });
      } else {
        paragraph.textContent = section ? 'Справка' : block;
      }
      copy.append(paragraph);
      continue;
    }
    if (block.gallery && !gallery) {
      gallery = document.createElement('div');
      gallery.className = 'gallery';
      copy.append(gallery);
    }
    const index = photos.push(block.image) - 1;
    const button = document.createElement('button');
    button.className = 'photo';
    const img = new Image();
    img.loading = 'lazy';
    img.alt = 'Увеличить фотографию ' + (index + 1);
    img.src = block.image;
    button.append(img);
    button.onclick = () => { show(index); dialog.showModal(); };
    (block.gallery ? gallery : copy).append(button);
  }

  const dialog = get('.story dialog');
  let current = 0;
  function show(index) {
    current = (index + photos.length) % photos.length;
    get('dialog img').src = photos[current];
    get('dialog span').textContent = (current+1) + ' / ' + photos.length;
    get('dialog div').hidden = photos.length < 2;
  }
  get('dialog .close').onclick = () => dialog.close();
  get('dialog .prev').onclick = () => show(current-1);
  get('dialog .next').onclick = () => show(current+1);
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') show(current+1);
    if (event.key === 'ArrowLeft') show(current-1);
  };

  const score = item => Number(item.topic === post.topic) + 2 * Number(item.brands.some(b=>post.brands.includes(b)));
  const related = newsPosts.filter(p=>p.id !== post.id).sort((a,b)=>score(b)-score(a)).slice(0,3);
  for (const item of related) {
    const link = document.createElement('a');
    link.href = url(item,en);
    link.innerHTML = '<img loading="lazy" alt=""><time></time><h3></h3>';
    const [image,time,heading] = link.children;
    image.src = item.image;
    time.dateTime = item.date;
    time.textContent = date(item);
    heading.textContent = title(item);
    get('.related-grid').append(link);
  }
})();
