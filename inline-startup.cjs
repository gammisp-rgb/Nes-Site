/* Refresh first-render CSS and age check after editing their source files. */
const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);

const read = file => fs.readFileSync(file, 'utf8').trim().replace(/\r\n/g, '\n');
function inlineStyle(file) {
  const css = read(file).replace(/url\(([^)]+)\)/g, (_, url) =>
    'url(' + path.posix.join(path.posix.dirname(file), url) + ')');
  return '<style data-inline="' + file + '">\n' + css + '\n</style>';
}

for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  const html = read(file)
    .replace(/<link rel="stylesheet" href="(assets\/[\w./-]+\.css)">/g, (_, src) => inlineStyle(src))
    .replace(/<style data-inline="(assets\/[\w./-]+\.css)">[\s\S]*?<\/style>/g, (_, src) => inlineStyle(src))
    .replace(/<script data-inline="assets\/age\/gate.js">[\s\S]*?<\/script>/, () =>
      '<script data-inline="assets/age/gate.js">\n' + read('assets/age/gate.js') + '\n</script>');
  fs.writeFileSync(file, html + '\n');
}
