/**
 * Runs after "react-scripts build": opens each page of the built site and saves it as real HTML
 * (build/legal/privacy-policy/index.html, ...), so it can be read without JavaScript. Google's app
 * verification reads the pages that way and found them empty. In a browser the app takes over as before.
 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom'); // comes with react-scripts (its test runner)

const BUILD = path.join(__dirname, '../build');
const SITE = 'https://www.mocconnect.in';
const shell = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');
const { files } = JSON.parse(fs.readFileSync(path.join(BUILD, 'asset-manifest.json'), 'utf8'));
const bundle = fs.readFileSync(path.join(BUILD, files['main.js']), 'utf8');

const open = async route => {
  const dom = new JSDOM(shell, { url: SITE + route, runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  Object.assign(window, { TextEncoder, TextDecoder, scrollTo() {} });
  window.eval(bundle);
  for (let i = 0; i < 100 && !window.document.querySelector('h1'); i += 1) {
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  await new Promise(resolve => setTimeout(resolve, 50)); // the page title is set just after
  const { document } = window;
  const heading = document.querySelector('h1')?.textContent ?? '';
  // Stops the build rather than publishing an empty or wrong page.
  if (!heading || /page not found/i.test(heading)) throw new Error(`[prerender] ${route} did not open (${heading})`);
  const links = [...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href').split('#')[0]);
  const html = dom.serialize();
  window.close();
  return { html, links };
};

(async () => {
  // The footer links to every page, so following links from Home finds them all.
  const routes = ['/'];
  for (const route of routes) {
    const { html, links } = await open(route);
    const dir = path.join(BUILD, route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    for (const link of links) if (link && !routes.includes(link)) routes.push(link);
  }
  console.log(`[prerender] saved ${routes.length} pages: ${routes.join(' ')}`);
  process.exit(0);
})().catch(err => {
  console.error(err);
  process.exit(1);
});
