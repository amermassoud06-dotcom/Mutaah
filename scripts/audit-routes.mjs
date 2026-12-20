import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const appRoot = path.join(root, 'app');
const pageFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name === 'page.js') pageFiles.push(full);
  }
}
walk(appRoot);

const routes = pageFiles.map((file) => {
  const relative = path.relative(appRoot, path.dirname(file)).split(path.sep).join('/');
  return relative === '.' ? '/' : `/${relative}`;
});

function routeMatches(candidate) {
  const normalized = candidate.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  return routes.some((route) => {
    if (route === normalized) return true;
    const routeParts = route.split('/').filter(Boolean);
    const candidateParts = normalized.split('/').filter(Boolean);
    if (routeParts.length !== candidateParts.length) return false;
    return routeParts.every((part, index) => part.startsWith('[') && part.endsWith(']') ? candidateParts[index].length > 0 : part === candidateParts[index]);
  });
}

const sourceFiles = [];
function walkSource(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.next', '.git'].includes(entry.name)) walkSource(full);
    } else if (entry.isFile() && /\.(js|jsx|mjs)$/.test(entry.name)) sourceFiles.push(full);
  }
}
walkSource(root);

const missing = [];
for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const patterns = [
    /\bhref\s*=\s*["'](\/(?!\/)[^"']*)["']/g,
    /\bhref\s*=\s*\{\s*["'](\/(?!\/)[^"']*)["']\s*\}/g,
  ];
  for (const pattern of patterns) {
    for (const match of content.matchAll(pattern)) {
      const href = match[1];
      if (!routeMatches(href)) missing.push({ file: path.relative(root, file), href });
    }
  }
}

console.log(`Audited ${routes.length} page routes and ${sourceFiles.length} JS source files.`);
console.log(routes.sort().join('\n'));
if (missing.length) {
  console.error('\nUnresolved internal links:');
  for (const item of missing) console.error(`${item.file}: ${item.href}`);
  process.exitCode = 1;
} else {
  console.log('\nAll statically declared internal links resolve to a page route.');
}
