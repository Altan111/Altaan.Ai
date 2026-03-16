const fs = require('fs');
const path = require('path');

let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace(/bg-gray-50 dark:bg-bg/g, 'bg-bg');
fs.writeFileSync('src/App.tsx', content);
console.log('Fixed App.tsx');
