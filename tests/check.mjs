import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const manifest=JSON.parse(read('extension/manifest.json'));
assert.equal(manifest.version,'1.3.0');assert.equal(manifest.default_locale,'en');
const locales=readdirSync(new URL('../extension/_locales/',import.meta.url));
const en=JSON.parse(read('extension/_locales/en/messages.json'));
for(const lang of locales){const d=JSON.parse(read(`extension/_locales/${lang}/messages.json`));assert.deepEqual(Object.keys(d).sort(),Object.keys(en).sort(),lang);for(const k in en){assert.ok(d[k].message.trim(),`${lang}:${k}`);assert.deepEqual((d[k].message.match(/\{\w+\}/g)||[]).sort(),(en[k].message.match(/\{\w+\}/g)||[]).sort(),`${lang}:${k}`);}}
for(const file of ['worker.js','popup.js'])execFileSync(process.execPath,['--check',fileURLToPath(new URL('../extension/'+file,import.meta.url))]);
for(const key of read('extension/popup.html').matchAll(/data-i18n="(\w+)"/g))assert.ok(en[key[1]],key[1]);
for(const key of read('extension/worker.js').matchAll(/(?:result|wrap)\('[^']+','(\w+)(?:\|)?'/g))assert.ok(en[key[1]],key[1]);
assert.deepEqual(manifest.host_permissions,['https://chatgpt.com/*']);
console.log(`PASS: ${locales.length} locales, ${Object.keys(en).length} keys each; syntax, placeholders, UI keys and permissions`);
