// Dec 7 2026: no content change - re-run the publish so the dispatched Pages deploy picks up the last commit.
'use strict';
const fs = require('fs'), crypto = require('crypto');
const h = fs.readFileSync('index.html', 'utf8');
const sha10 = crypto.createHash('sha256').update(fs.readFileSync('data.js')).digest('hex').slice(0, 10);
fs.writeFileSync('index.html', h.replace(/data\.js\?v=[0-9a-z]+/, 'data.js?v=' + sha10));
console.log('ok v=' + sha10);
