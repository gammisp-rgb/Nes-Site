/* Refresh first-render CSS and age check after editing their source files. */
const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);

const read = file => fs.readFileSync(file, 'utf8').trim().replace(/\r\n/g, '\n');
function dataUrl(file) {
  const type = file.endsWith('.svg') ? 'image/svg+xml' : 'image/webp';
  return 'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64');
}
function inlineStyle(file) {
  const css = read(file).replace(/url\(([^)]+)\)/g, (_, url) => {
    const src = path.posix.join(path.posix.dirname(file), url);
    return 'url(' + (src.startsWith('assets/age/') || src.startsWith('assets/fast/') ? dataUrl(src) : src) + ')';
  });
  return '<style data-inline="' + file + '">\n' + css + '\n</style>';
}

for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  const html = read(file)
    .replace(/<link rel="stylesheet" href="(assets\/[\w./-]+\.css)">/g, (_, src) => inlineStyle(src))
    .replace(/<style data-inline="(assets\/[\w./-]+\.css)">[\s\S]*?<\/style>/g, (_, src) => inlineStyle(src))
    .replace(/<script data-inline="(assets\/[\w./-]+\.js)">[\s\S]*?<\/script>/g, (_, src) => {
      const js = read(src).replace(/src="(assets\/[\w./-]+\.(?:svg|webp))"/g,
        (_, file) => 'src="' + dataUrl(file) + '"');
      return '<script data-inline="' + src + '">\n' + js + '\n</script>';
    })
    .replace(/(<img data-full="assets\/media\/([\w-]+\.webp)" )src="[^"]*"/g,
      (_, prefix, name) => prefix + 'src="' + dataUrl('assets/fast/' + name) + '"');
  fs.writeFileSync(file, html + '\n');
}
