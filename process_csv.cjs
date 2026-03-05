const fs = require('fs');

const csvPath = 'c:/Users/Dell/Desktop/gym/src/exercise/exercises.csv';
const jsonPath = 'c:/Users/Dell/Desktop/gym/src/data/exercises.json';

// Simple CSV parser that handles quotes
function parseCSV(text) {
    const lines = [];
    let currentLine = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (inQuotes) {
            if (char === '"' && text[i + 1] === '"') {
                currentField += '"';
                i++; // skip escaped quote
            } else if (char === '"') {
                inQuotes = false;
            } else {
                currentField += char;
            }
        } else {
            if (char === '"') {
                inQuotes = true;
            } else if (char === ',') {
                currentLine.push(currentField);
                currentField = '';
            } else if (char === '\n' || char === '\r') {
                currentLine.push(currentField);
                lines.push(currentLine);
                currentLine = [];
                currentField = '';
                if (char === '\r' && text[i + 1] === '\n') {
                    i++; // skip \n
                }
            } else {
                currentField += char;
            }
        }
    }

    if (currentField !== '' || currentLine.length > 0) {
        currentLine.push(currentField);
        lines.push(currentLine);
    }

    return lines;
}

const content = fs.readFileSync(csvPath, 'utf-8');
const parsed = parseCSV(content);

const headers = parsed[0];
const data = parsed.slice(1);

const exercises = data.filter(row => row.length > 1 && row[0] !== '').map(row => {
    const obj = {};
    headers.forEach((header, index) => {
        if (header && index < row.length) {
            obj[header] = row[index];
        }
    });

    // Simplify structure
    const instructions = [];
    for (let i = 0; i <= 10; i++) {
        const inst = obj[`instructions/${i}`];
        if (inst && inst.trim() !== '') {
            instructions.push(inst);
        }
    }

    const secondaryMuscles = [];
    for (let i = 0; i <= 5; i++) {
        const musc = obj[`secondaryMuscles/${i}`];
        if (musc && musc.trim() !== '') {
            secondaryMuscles.push(musc);
        }
    }

    return {
        id: obj.id,
        name: obj.name,
        bodyPart: obj.bodyPart,
        equipment: obj.equipment,
        target: obj.target,
        instructions: instructions,
        secondaryMuscles: secondaryMuscles,
        gifUrl: `/exercises/${obj.id}.gif` // Map to the public folder
    };
});

// Group by target
const grouped = {};
exercises.forEach(ex => {
    if (!grouped[ex.target]) {
        grouped[ex.target] = [];
    }
    grouped[ex.target].push(ex);
});

if (!fs.existsSync('c:/Users/Dell/Desktop/gym/src/data')) {
    fs.mkdirSync('c:/Users/Dell/Desktop/gym/src/data', { recursive: true });
}

fs.writeFileSync(jsonPath, JSON.stringify(grouped, null, 2));

console.log(`Processed ${exercises.length} exercises into ${Object.keys(grouped).length} body parts.`);
console.log('Saved to src/data/exercises.json');
