import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = '_site';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const FILE of [
    '.nojekyll',
    'assets',
    'src',
    'vendor',
    'manifest.webmanifest',
    'pwa',
    'sw.js',
    'index.html',
    'bloom-game.json',
]) {
    cpSync(FILE, OUT + '/' + FILE, { recursive: true });
}
const RUN = (command) =>
    execFileSync(process.execPath, ['.browser-kit/browser-build.mjs', command, OUT, 'scripts/browser.json'], {
        stdio: 'inherit',
    });
RUN('stage');

const RELEASE = JSON.parse(readFileSync(OUT + '/gamekit-release.json', 'utf8'));
const HTML = readFileSync(OUT + '/index.html', 'utf8');
const MARKER = /<script id="bloom-runtime-manifest" type="application\/json">([\s\S]*?)<\/script>/;
const DATA = JSON.parse(HTML.match(MARKER)[1]);
const ENTRY = RELEASE.entries[DATA.game.file];
if (!ENTRY) {
    throw new Error('Missing bundled farm entry');
}
DATA.game.file = ENTRY;
DATA.gameModules = [...new Set([ENTRY, ...RELEASE.preloads])];
writeFileSync(
    OUT + '/index.html',
    HTML.replace(
        MARKER,
        () => '<script id="bloom-runtime-manifest" type="application/json">' + JSON.stringify(DATA) + '</script>',
    ),
);
RUN('verify');
