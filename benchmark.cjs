const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const model = html.split('<script>')[1].split('const $=')[0];
const result = vm.runInNewContext(model + `
({correct, total:test.length, unknown:classify('xyz').k,
urgent:classify('stolen phone').urgent,
misses:test.filter(([t,i])=>classify(t).k!==i).map(([t,i])=>[t,labels[i],labels[classify(t).k]])})`, {}, {timeout:1000});
console.log(result);
assert.equal(result.total,20);
assert.equal(result.correct,18);
assert.equal(result.unknown,4);
assert.equal(result.urgent,true);
