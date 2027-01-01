import {execFileSync} from 'node:child_process';
function expandAboutSource() {
  const script = "$t=[IO.File]::ReadAllText((Join-Path $PWD 'src/index.template.html'));" +
    "$s=& ./scripts/expand-app-info.ps1 -Template $t -Variant 'readable';" +
    "[Console]::Write([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($s)))";
  const bytes = execFileSync('pwsh', ['-NoProfile','-Command',script],
    {cwd: new URL('../', import.meta.url), encoding:'utf8', maxBuffer: 12 * 1024 * 1024});
  return Buffer.from(bytes, 'base64').toString('utf8');
}

function normalizeAboutBuild(value) {
  return value.replace(/ data-built="\d{4}-\d\d-\d\d \d\d:\d\d UTC" data-revision="(?:[a-f0-9]{40})?"/g, ' data-built="BUILD_TIME" data-revision=""')
    .replace(/(https:\/\/github\.com\/ttomohisa\/htmlapps-developer-toolbox)\/tree\/[0-9a-f]{40}(?=["<])/g, '$1')
    .replace(/(<span data-bk-en>Built<\/span><\/dt><dd(?: id="builtAt")?>)\d{4}-\d\d-\d\d \d\d:\d\d UTC<\/dd>/g, '$1BUILD_TIME</dd>');
}

import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const read = name => fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const source = read('src/index.template.html');
// CSS contracts complement, but do not replace, native wheel/geometry verification.
function assertLock(html) {
  assert.match(html, /html:has\(dialog:modal\),\s*body:has\(dialog:modal\)\s*\{\s*overflow:\s*hidden;?\s*\}/);
}
test('native modal lock covers both background scroll containers', () => assertLock(source));
test('Help excludes layout audit prose in JA and EN', () => {
  assert.doesNotMatch(source, /ダイアログを開いている間は背景のスクロールが止まります。/);
  assert.doesNotMatch(source, /Background scrolling is paused while a dialog is open\./);
});
test('all generated variants retain the modal lock and source Help markup', () => {
  const readable = read('dist/index.html'), root = read('developer-toolbox.html');
  const wrapper = read('dist/index.self-extract.html');
  const payload = wrapper.match(/<script id="self-extract-payload"[^>]*>([A-Za-z0-9+/=\r\n]+)<\/script>/)[1];
  const restored = gunzipSync(Buffer.from(payload, 'base64')).toString('utf8');
  const stable = html => normalizeAboutBuild(html).replace(/\r/g,'');
  const expanded = expandAboutSource();
  const help = html => html.match(/<dialog\b[^>]*id="helpDialog"[\s\S]*?<\/dialog>/)[0];
  for (const html of [readable, root, restored]) { assertLock(html); assertMobileInformation(html); assert.equal(stable(help(html)), stable(help(expanded))); }
  assert.equal(stable(root), stable(readable)); assert.equal(restored, readable);
});

function assertMobileInformation(html) {
  const mobile = html.match(/@media \(max-width: 860px\) \{([\s\S]*?)@media \(max-width: 640px\)/)?.[1];
  assert.match(html, /@media\s*\(max-width:\s*820px\)\s*\{\s*\[data-bk-footer\]\s*\{\s*display:\s*none/);
  const help = html.match(/<dialog\b[^>]*id="helpDialog"[\s\S]*?<\/dialog>/)?.[0];
  assert.match(help || '', /data-i18n="helpOffline"[\s\S]*<!-- APP:HELP:END -->\s*<details class="build-details" data-bk-about>[\s\S]*data-bk-copy[\s\S]*<\/details>/);
  assert.doesNotMatch(html.match(/<main\b[\s\S]*?<\/main>/)?.[0] || '', /build-details/);
  for (const marker of ['data-version="', 'data-built="', 'id="dependencyCount"']) {
    assert.equal(help.split(marker).length - 1, 1, marker);
  }
  assert.match(mobile, /\.mobile-tools-button\s*\{\s*display:inline-flex/);
}
test('mobile information moves below Help without replacing the tool picker', () => assertMobileInformation(source));
test('keyboard build-summary activation is not a backdrop click', () => {
  let closes = 0;
  const help = { close() { closes++; }, getBoundingClientRect() { return {left:10,right:300,top:10,bottom:400}; } };
  const handler = source.match(/help\.addEventListener\('click',(e=>\{[^\n]*?\})\);/)?.[1];
  assert.ok(handler);
  const click = vm.runInNewContext(`(${handler})`, {help});
  click({target:{},clientX:0,clientY:0});
  assert.equal(closes, 0, 'keyboard summary clicks must keep Help open');
  click({target:help,clientX:0,clientY:0});
  assert.equal(closes, 1, 'real outside backdrop clicks still close Help');
});
