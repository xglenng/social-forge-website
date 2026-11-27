import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('dist/index.html', root), 'utf8');
const pages = source.replace('href="styles.css"', 'href="dist/styles.css"')
  .replace('src="demo.js"', 'src="dist/demo.js"');
await writeFile(new URL('index.html', root), pages);
