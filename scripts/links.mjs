import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
for (const file of ['README.md','docs/BUILD.md','THIRD_PARTY.md']){
  const doc=readFileSync(file,'utf8');
  for(const [,href] of doc.matchAll(/\]\(([^)]+)\)/g)){
    if(/^(?:https?:|#)/.test(href))continue;
    assert(existsSync(resolve(dirname(file),decodeURIComponent(href.split('#')[0]))),'Broken link '+href);
  }
}
console.log('Documentation files and local paths OK');
