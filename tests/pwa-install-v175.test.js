const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('PWA install banner يعيد الظهور بعد انتهاء مهلة الإخفاء', () => {
  const ui = read('core-ui.js');
  assert.match(ui, /pwaInstallDismissedRecently/);
  assert.match(ui, /pwaInstallDismissUntil/);
  assert.match(ui, /showPwaInstallBanner/);
  assert.match(ui, /setTimeout\(showPwaInstallBanner, 600\)/);
  assert.match(ui, /setTimeout\(showPwaInstallBanner, 2500\)/);
});

test('manifest يحتوي أيقونات PNG 192 و 512 للتثبيت على Chrome', () => {
  const m = JSON.parse(read('manifest.json'));
  const sizes = m.icons.map(i => i.sizes + ':' + i.type).join('|');
  assert.ok(sizes.includes('192x192') && sizes.includes('image/png'));
  assert.ok(sizes.includes('512x512') && sizes.includes('image/png'));
  assert.ok(fs.existsSync(path.join(root, 'icons/icon-192.png')));
  assert.ok(fs.existsSync(path.join(root, 'icons/icon-512.png')));
});

test('native beforeinstallprompt ما زال مدعوماً', () => {
  const ui = read('core-ui.js');
  assert.match(ui, /beforeinstallprompt/);
  assert.match(ui, /promptEvent\.prompt\(\)/);
});
