// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const line = "It's 3 PM. I'm empty. I've been holding your pens all afternoon. I'm a mug, not a pen cup. Refill me.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');