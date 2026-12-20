import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n');
writeFileSync('/output/' + file.slice(0, -2) + 'out', rows.slice(1, -1).map(line => JSON.stringify(rows[0].split('.').reduce((node, key) => node instanceof Object && !(node instanceof Array) && Object.hasOwn(node, key) ? node[key] : null, JSON.parse(line)))).join('\n') + '\n');
