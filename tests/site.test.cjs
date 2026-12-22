// Checks the home page's files, links and promises.
// The page test needs `npm install` (jsdom) and is skipped without it.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = read('index.html');

let JSDOM = null;
try { ({ JSDOM } = require('jsdom')); } catch (_) { /* optional */ }

const TOOLS = ['get-paid', 'ai-safe-use-kit', 'review-reply-helper', 'price-it-right', 'shift-planner'];

test('the page makes no network requests', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  assert.doesNotMatch(html, /<link[^>]+href="https?:\/\/(?!swethasubbs)/);
});

test('every tool has an app link, a source link and an icon', () => {
  for (const t of TOOLS) {
    assert.ok(html.includes(`https://swethasubbs-creator.github.io/${t}/`), `${t} app link`);
    assert.ok(html.includes(`https://github.com/Swethasubbs-creator/${t}`), `${t} source link`);
    assert.ok(fs.existsSync(path.join(ROOT, 'assets/tools', `${t}.svg`)), `${t} icon`);
  }
});

test('every file the offline cache lists exists', () => {
  const sw = read('sw.js');
  const files = [...sw.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean);
  assert.ok(files.length > 5);
  for (const f of files) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
});

test('the manifest is valid and its icons exist', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  assert.equal(m.display, 'standalone');
  for (const i of m.icons) assert.ok(fs.existsSync(path.join(ROOT, i.src)), i.src);
});

test('the structured data parses', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].hasPart.length, TOOLS.length);
});

test('every local file the page loads exists', () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]).filter((r) => r !== './');
  assert.ok(refs.length > 5);
  for (const r of refs) assert.ok(fs.existsSync(path.join(ROOT, r)), r);
});

test('the launch video is light: it loads only when played, never plays by itself, and has a poster and a description', () => {
  const video = html.match(/<video[^>]*>/)[0];
  assert.match(video, /\bcontrols\b/);
  assert.match(video, /preload="none"/);
  assert.doesNotMatch(video, /autoplay/);
  assert.match(video, /aria-describedby="videoAbout"/);
  assert.ok(html.includes('id="videoAbout"'));
  const poster = video.match(/poster="([^"]+)"/)[1];
  assert.ok(fs.existsSync(path.join(ROOT, poster)), poster);
  const file = path.join(ROOT, 'assets/video/launch-55s.mp4');
  assert.ok(fs.statSync(file).size < 3 * 1024 * 1024, 'the video stays under 3 MB');
});

test('the offline cache leaves videos alone', () => {
  const sw = read('sw.js');
  assert.doesNotMatch(sw, /\.mp4'/, 'no video in the offline file list');
  assert.match(sw, /range/);
});

test('the install button shows only when the browser offers to install', { skip: !JSDOM && 'run npm install to enable' }, async () => {
  const dom = await JSDOM.fromFile(path.join(ROOT, 'index.html'), { runScripts: 'dangerously', resources: 'usable' });
  await new Promise((resolve) => dom.window.addEventListener('load', resolve));
  const w = dom.window;
  const btn = w.document.getElementById('installBtn');
  assert.equal(btn.hidden, true);
  let prompted = false;
  const e = new w.Event('beforeinstallprompt', { cancelable: true });
  e.prompt = () => { prompted = true; };
  e.userChoice = Promise.resolve({ outcome: 'accepted' });
  w.dispatchEvent(e);
  assert.equal(btn.hidden, false);
  btn.click();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(prompted, true);
  assert.equal(btn.hidden, true);
});
