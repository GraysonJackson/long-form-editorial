import assert from 'node:assert/strict';import fs from 'node:fs';import {crc32,RESTORED,DAMAGED} from './src/js/hex-repair.js';
assert.equal(RESTORED.length,33);assert.deepEqual([...fs.readFileSync('public/fixtures/restored-header.bin')],RESTORED);assert.deepEqual([...fs.readFileSync('public/fixtures/damaged-header.bin')],DAMAGED);
assert.equal(crc32(new TextEncoder().encode('123456789')),0xcbf43926);assert.equal(crc32(RESTORED.slice(12,29)),new DataView(Uint8Array.from(RESTORED).buffer).getUint32(29));assert.deepEqual(DAMAGED.slice(4),RESTORED.slice(4));
for(const file of ['index','article-1','article-2','article-3','article']){const content=fs.readFileSync(file+'.html','utf8');assert(content.includes('<main'));for(const claim of ['31.4%','94.2%','420ms','Merkle tree DAG'])assert(!content.includes(claim));}
console.log('Article routes, unsupported-claim regressions, fixture bytes, and calculated CRC passed.');
