const fs = require('fs');
const path = require('path');

const indexHtmlPath = path.join(__dirname, '..', 'src', 'index.html');
const html = fs.readFileSync(indexHtmlPath, 'utf8');

const requiredTexts = ['死了么', '상태 표시', 'primary-action'];
const missing = requiredTexts.filter((text) => !html.includes(text));

if (missing.length > 0) {
  console.error(`Lint failed. Missing required markers: ${missing.join(', ')}`);
  process.exit(1);
}

console.log('Lint passed.');
