import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, 'src', 'pages');

fs.readdirSync(pagesDir).forEach(file => {
    if (!file.endsWith('.tsx')) return;
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove RevealSection wrappers
    // <RevealSection>\n        <SomeComponent />\n      </RevealSection>
    const unwrapRegex = /<RevealSection>\s*(<[A-Z][a-zA-Z0-9]*(?:Section|Preview|Library|PageContent|Details)(?:\s+[^>]*?)?\/>)\s*<\/RevealSection>/g;

    let changed = false;
    if (unwrapRegex.test(content)) {
        changed = true;
        content = content.replace(unwrapRegex, '$1');
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
    }
});
console.log('Reverted RevealSection wrappers');
