// Measures what accessibility costs in code.
// Bundles each cluster on its own (with the shared pieces it uses), minified and
// gzipped, and counts source lines by folder.
// Run: npm run measure

import { build } from 'esbuild';
import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');

async function bundleSize(entry) {
  const result = await build({
    entryPoints: [join(src, entry)],
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
    jsx: 'automatic',
    jsxImportSource: '@builder.io/qwik',
    external: ['@builder.io/qwik', '@builder.io/qwik/*', '@builder.io/qwik-city'],
    tsconfig: join(root, 'tsconfig.json'),
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].contents;
  return { raw: code.length, gzip: gzipSync(code).length };
}

function linesIn(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) total += linesIn(path);
    else total += readFileSync(path, 'utf8').split('\n').filter((l) => l.trim() && !l.trim().startsWith('//')).length;
  }
  return total;
}

const typical = await bundleSize('components/cluster/typical/typical-cluster.tsx');
const accessible = await bundleSize('components/cluster/accessible/accessible-cluster.tsx');
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

const lines = {
  shared: linesIn(join(src, 'components/cluster/shared')),
  typical: linesIn(join(src, 'components/cluster/typical')),
  accessible: linesIn(join(src, 'components/cluster/accessible')),
};

console.log('\nBundle (minified, each cluster with the shared parts it uses)');
console.log(`  Typical     ${kb(typical.raw).padStart(9)}   gzip ${kb(typical.gzip)}`);
console.log(`  Accessible  ${kb(accessible.raw).padStart(9)}   gzip ${kb(accessible.gzip)}`);
console.log(`  Extra       ${kb(accessible.raw - typical.raw).padStart(9)}   gzip ${kb(accessible.gzip - typical.gzip)}`);
console.log('\nSource lines (no blank lines or comments)');
console.log(`  Shared gauges and icons  ${lines.shared}`);
console.log(`  Typical only             ${lines.typical}`);
console.log(`  Accessible only          ${lines.accessible}`);
console.log('');
