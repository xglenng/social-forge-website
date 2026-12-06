import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
for (const page of ['index.html', 'privacy.html', 'terms.html']) {
  const source = await readFile(new URL('dist/' + page, root), 'utf8');
  const pages = source.replace(/href="styles\.css(?=["?])/, 'href="dist/styles.css')
    .replace('src="demo.js"', 'src="dist/demo.js"')
    .replaceAll('src="screenshots/', 'src="dist/screenshots/');
  await writeFile(new URL(page, root), pages);
}
