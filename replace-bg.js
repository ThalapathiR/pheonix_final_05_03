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
let changed = 0;
files.forEach(file => {
    if (file.includes('App.tsx')) return; // keep App.tsx untouched to preserve global video container
    let content = fs.readFileSync(file, 'utf8');
    let newContent = content.replace(/\bbg-black\b/g, 'bg-transparent');
    newContent = newContent.replace(/\bbg-zinc-950\b/g, 'bg-black/20'); // Use semi-transparent instead of completely clear to maintain some depth
    newContent = newContent.replace(/\bbg-zinc-900\b/g, 'bg-black/20');

    if (content !== newContent) {
        fs.writeFileSync(file, newContent);
        changed++;
    }
});
console.log(`Done replacing backgrounds in ${changed} files.`);
