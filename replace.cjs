const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/bg-\[\#050505\]/g, 'bg-bg');
  content = content.replace(/bg-\[\#111\]/g, 'bg-surface');
  content = content.replace(/bg-\[\#1a1a1a\]/g, 'bg-surface-hover');
  content = content.replace(/bg-\[\#222\]/g, 'bg-surface-hover');
  content = content.replace(/border-\[\#222\]/g, 'border-border');
  content = content.replace(/border-\[\#333\]/g, 'border-border');
  content = content.replace(/text-\[\#f5f5f5\]/g, 'text-text');
  content = content.replace(/text-\[\#a3a3a3\]/g, 'text-text-muted');
  content = content.replace(/text-\[\#d4d4d4\]/g, 'text-text');
  content = content.replace(/text-\[\#666\]/g, 'text-text-muted');
  content = content.replace(/bg-\[\#0a0a0a\]/g, 'bg-bg');
  content = content.replace(/bg-\[\#151515\]/g, 'bg-surface');
  content = content.replace(/bg-\[\#333\]/g, 'bg-surface-hover');
  content = content.replace(/hover:bg-\[\#151515\]/g, 'hover:bg-surface');
  content = content.replace(/hover:bg-\[\#1a1a1a\]/g, 'hover:bg-surface-hover');
  content = content.replace(/hover:bg-\[\#222\]/g, 'hover:bg-surface-hover');
  content = content.replace(/hover:bg-gray-200/g, 'hover:bg-surface-hover');
  
  // Also handle dark mode specific text colors
  content = content.replace(/text-white/g, 'text-text-strong');
  content = content.replace(/hover:text-white/g, 'hover:text-text-strong');
  
  fs.writeFileSync(file, content);
});
console.log('Replaced in ' + files.length + ' files');
