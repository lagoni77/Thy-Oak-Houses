// Meaning: Mainframe/03_THY_OAK_HOUSES/04_Direct_Booking_Website/README.md
// Owns preview selection, stale-file rejection and verifiable artifact creation.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

function filesUnder(root, relative) {
  const full = path.join(root, relative);
  if (fs.lstatSync(full).isSymbolicLink()) throw new Error(`Symlink not allowed: ${relative}`);
  return fs.statSync(full).isDirectory()
    ? fs.readdirSync(full).flatMap(name => filesUnder(root, path.join(relative, name)))
    : [relative.split(path.sep).join('/')];
}

export function preparePreview(root) {
  const selected = [
    'index.html', 'tiny/index.html', 'ocean/index.html', 'om-os/index.html', 'politikker/index.html',
    'front-b/front-b.js', 'front-b/front-b.css', 'styles/listing.css', 'styles/language-switch.css', 'styles/fonts.css',
    ...['i18n', 'reviews-data', 'listing', 'about-redirect', 'policies'].map(name => `scripts/${name}.js`),
    ...['tiny', 'ocean', 'tiny.en', 'tiny.de', 'ocean.en', 'ocean.de',
      'photos.generated', 'photos.en', 'photos.de', 'review-stats'].map(name => `data/${name}.js`),
    ...filesUnder(root, 'assets/brand'), ...filesUnder(root, 'assets/fonts'),
    ...filesUnder(root, 'assets/tiny'), ...filesUnder(root, 'assets/ocean'),
    'assets/hosts/mona-brian-beach.jpg', 'assets/place/deer-dunes.jpg'
  ].sort();
  const target = path.join(root, '.release/public');
  const generated = {
    '_headers': '/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n',
    'robots.txt': 'User-agent: *\nDisallow: /\n',
    '_redirects': '/om-os /#om-os 301\n/om-os/ /#om-os 301\n/om-os/index.html /#om-os 301\n'
  };
  const allowed = new Set([...selected, ...Object.keys(generated)]);
  if (fs.existsSync(target)) {
    for (const name of filesUnder(target, '')) {
      if (!allowed.has(name)) throw new Error(`Unexpected previous artifact: ${name}. Move old .release to Output Trash before rebuilding.`);
    }
  }
  // Validate the whole selection before writing; no runtime source data is changed.
  const contents = new Map(selected.map(name => {
    if (fs.lstatSync(path.join(root, name)).isSymbolicLink()) throw new Error(`Symlink not allowed: ${name}`);
    return [name, fs.readFileSync(path.join(root, name))];
  }));
  for (const [name, value] of Object.entries(generated)) contents.set(name, Buffer.from(value));
  for (const [name, bytes] of contents) {
    fs.mkdirSync(path.dirname(path.join(target, name)), {recursive:true});
    fs.writeFileSync(path.join(target, name), bytes);
  }
  const manifest = [...contents].map(([file, bytes]) => ({file, bytes:bytes.length,
    sha256:createHash('sha256').update(bytes).digest('hex')}));
  fs.writeFileSync(path.join(root, '.release/manifest.json'), JSON.stringify({
    kind:'preview-only', refinery_outcome:'implement',
    contract:'03_THY_OAK_HOUSES/04_Direct_Booking_Website/README.md', files:manifest
  }, null, 2)+'\n');
  return {target, files:manifest.length, bytes:manifest.reduce((sum, file) => sum+file.bytes, 0)};
}
