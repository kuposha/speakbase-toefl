'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');

// Only the checksum-verified, self-contained review snapshot may be published.
if (fs.existsSync(output)) {
  const entries = fs.readdirSync(output);
  if (entries.some(name => !['index.html', 'preview'].includes(name))) {
    throw Error('Build in a clean checkout to avoid publishing stale assets');
  }
  const preview = path.join(output, 'preview');
  if (fs.existsSync(preview) && fs.readdirSync(preview).some(name => name !== 'index.html')) {
    throw Error('Unexpected preview asset');
  }
}
require('./package-review.cjs');
const preview = path.join(output, 'preview', 'index.html');
const css = fs.readFileSync(path.join(root, 'review', 'acceptance.css'), 'utf8');
const html = fs.readFileSync(preview, 'utf8').replace('</head>', () => '<style>'+css+'</style></head>');
for (const target of [preview, path.join(output, 'index.html')]) fs.writeFileSync(target, html);
