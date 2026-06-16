import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const client = join(dist, 'client');
const server = join(dist, 'server');
const openai = join(dist, '.openai');
const holding = join(root, '.sites-build', 'vite-dist');

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

await rm(holding, { recursive: true, force: true });
await mkdir(dirname(holding), { recursive: true });
await cp(dist, holding, { recursive: true });

await rm(dist, { recursive: true, force: true });
await mkdir(client, { recursive: true });
await mkdir(server, { recursive: true });
await mkdir(openai, { recursive: true });

for (const entry of await readdir(holding)) {
  if (entry === '.openai') {
    continue;
  }

  await cp(join(holding, entry), join(client, entry), { recursive: true });
}

await cp(join(root, '.openai', 'hosting.json'), join(openai, 'hosting.json'));

const worker = `const contentTypes = ${JSON.stringify(contentTypes, null, 2)};

const fallbackPages = new Set(['/', '/index.html']);

function contentTypeFor(pathname) {
  const extension = pathname.includes('.') ? pathname.slice(pathname.lastIndexOf('.')) : '.html';
  return contentTypes[extension] || 'application/octet-stream';
}

async function fetchAsset(env, request, pathname) {
  const url = new URL(request.url);
  url.pathname = pathname;
  url.search = '';
  return env.ASSETS.fetch(new Request(url, request));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = decodeURIComponent(url.pathname);
    const assetPath = fallbackPages.has(pathname) ? '/index.html' : pathname;
    const response = await fetchAsset(env, request, assetPath);

    if (response.status !== 404) {
      const headers = new Headers(response.headers);
      headers.set('content-type', contentTypeFor(assetPath));
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    const fallback = await fetchAsset(env, request, '/index.html');
    const headers = new Headers(fallback.headers);
    headers.set('content-type', 'text/html; charset=utf-8');
    return new Response(fallback.body, {
      status: fallback.status,
      statusText: fallback.statusText,
      headers
    });
  }
};
`;

await writeFile(join(server, 'index.js'), worker);

const indexHtml = await readFile(join(client, 'index.html'), 'utf8');
if (!indexHtml.includes('/manifest.webmanifest')) {
  throw new Error('Expected built index.html to reference /manifest.webmanifest');
}

await rm(dirname(holding), { recursive: true, force: true });
