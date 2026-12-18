import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = resolve(projectRoot, 'dist');
const outputFile = resolve(projectRoot, 'standalone/index.html');
const distFile = (url) => resolve(distDirectory, url.replace(/^\/+/, ''));

let html = readFileSync(resolve(distDirectory, 'index.html'), 'utf8');
let scriptCount = 0;
let styleCount = 0;

html = html.replace(/<link\b[^>]*>/g, (tag) => {
  if (!/\brel="stylesheet"/.test(tag)) return tag;
  const href = tag.match(/\bhref="([^"]+)"/)?.[1];
  if (!href) throw new Error(`Stylesheet has no href: ${tag}`);
  const css = readFileSync(distFile(href), 'utf8');
  if (/<\/style/i.test(css)) throw new Error('CSS contains a closing style tag and cannot be inlined safely.');
  styleCount += 1;
  return `<style>${css}</style>`;
});

html = html.replace(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, (_tag, src) => {
  const javascript = readFileSync(distFile(src), 'utf8').replace(/<\/script/gi, '<\\/script');
  scriptCount += 1;
  return `<script type="module">${javascript}</script>`;
});

if (scriptCount === 0 || styleCount === 0) {
  throw new Error(`Expected one script and one stylesheet; found ${scriptCount} script(s) and ${styleCount} stylesheet(s).`);
}
if (/<script\b[^>]*\bsrc=/.test(html) || /<link\b[^>]*\brel="stylesheet"/.test(html)) {
  throw new Error('External script or stylesheet references remain after inlining.');
}

html = html.replace(
  '<!doctype html>',
  '<!doctype html>\n<!-- SnapCraft Engine standalone build. All app code, styles, and placeholder artwork are embedded in this file. -->',
);

mkdirSync(dirname(outputFile), { recursive: true });
writeFileSync(outputFile, html);
console.log(`Standalone HTML created: ${outputFile}`);
console.log(`Size: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB · Inlined ${scriptCount} script and ${styleCount} stylesheet.`);
