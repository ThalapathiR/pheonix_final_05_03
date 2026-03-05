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

    if (!content.includes('RevealSection') && content.includes('import')) {
        content = content.replace(/(import.*?;?\n)(?!import)/s, `$1import { RevealSection } from "@/hooks/useScrollReveal";\n`);
    }

    const componentRegex = /<([A-Z][a-zA-Z0-9]*(?:Section|Preview|Library|PageContent|Details))(?:\s+[^>]*?)?\/>/g;

    let changed = false;
    content = content.replace(componentRegex, (match, componentName) => {
        if (componentName === 'Navbar' || componentName === 'Footer') {
            return match;
        }
        changed = true;
        return `<RevealSection>\n        ${match}\n      </RevealSection>`;
    });

    if (changed) {
        fs.writeFileSync(filePath, content);
    }
});
console.log('Done');
