// Copies the built client (../client/dist) into ./app for the Electron bundle.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'client', 'dist'), dst = path.join(__dirname, 'app');
if (!fs.existsSync(src)) { console.error('client/dist missing: run npm run build -w client'); process.exit(1); }
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('copied client/dist -> desktop/app');
