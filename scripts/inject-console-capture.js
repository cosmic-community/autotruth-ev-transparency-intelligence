const fs = require('fs');
const path = require('path');

const SCRIPT_TAG = '<script src="/dashboard-console-capture.js"></script>';

function injectScript(dir) {
  if (!fs.existsSync(dir)) return;

  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      injectScript(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf8');
      if (!content.includes('dashboard-console-capture.js')) {
        content = content.replace('</head>', SCRIPT_TAG + '\n</head>');
        fs.writeFileSync(filePath, content);
        console.log('Injected console capture into:', filePath);
      }
    }
  }
}

const outDir = path.join(__dirname, '..', '.next');
const staticDir = path.join(__dirname, '..', 'out');

if (fs.existsSync(staticDir)) {
  injectScript(staticDir);
}
if (fs.existsSync(outDir)) {
  injectScript(outDir);
}

console.log('Console capture injection complete.');