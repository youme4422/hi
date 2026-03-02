const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'src');
const distDir = path.join(__dirname, '..', 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const fileName of fs.readdirSync(sourceDir)) {
  fs.copyFileSync(path.join(sourceDir, fileName), path.join(distDir, fileName));
}

console.log('Build complete: copied src/ to dist/.');
