const fs = require('node:fs');
process.chdir(__dirname);
const posts = require('./assets/news.json').sort((a,b) => b.date.localeCompare(a.date));
// Local pages can load scripts even when file:// blocks fetch.
fs.writeFileSync('assets/news-data.js', 'const newsPosts = ' + JSON.stringify(posts) + ';\n');
const pinned = posts.findIndex(post => post.pinned);
if (pinned > 0) posts.unshift(...posts.splice(pinned,1));

function escapeText(value) {
  return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function localized(ru, en) {
  return 'data-ru="' + escapeText(ru) + '" data-en="' + escapeText(en) + '">' + escapeText(ru);
}
function card(post, index) {
  const lead = index === 0;
  if (!fs.existsSync(post.image) || new URL(post.url).protocol !== 'https:') throw Error(post.title);
  const date = new Date(post.date + 'T00:00:00Z');
  const format = locale => date.toLocaleDateString(locale,{day:'numeric', month:'long', year:'numeric',timeZone:'UTC'});
  const summary = lead && post.summary ? '<p ' + localized(post.summary,post.summaryEn) + '</p>' : '';
  return `<article class="news-card${lead ? ' news-lead' : ''}">
  <a class="news-link" href="article.html?id=${encodeURIComponent(post.id)}" data-href-en="article-en.html?id=${encodeURIComponent(post.id)}">
    <div class="editorial"><img fetchpriority="low" class="pending" loading="lazy" decoding="async" src="${escapeText(post.image)}" width="990" height="556" alt=""></div>
    <div class="news-copy">
      <time datetime="${date.toISOString().slice(0,10)}" ${localized(format('ru-RU').replace(/ г\.$/,''),format('en-GB'))}</time>
      <h3 ${localized(post.title,post.en)}</h3>
      ${summary}${lead ? '<span class="news-action" data-ru="Читать далее" data-en="Read more">Читать далее</span>' : ''}
    </div>
  </a>
</article>`;
}
const html = fs.readFileSync('index.html','utf8');
const range = /<!-- news:start -->[\s\S]*?<!-- news:end -->/;
if (!range.test(html)) throw Error('News section missing');
const cards = posts.slice(0,4).map(card).join('\n');
fs.writeFileSync('index.html', html.replace(range, () => '<!-- news:start -->\n'+cards+'\n<!-- news:end -->'));
