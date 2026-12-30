import * as fs from 'fs';

const sentence =
  "Sorry, I saw you waving both hands, I just flashed back to last Tuesday when your leaking wet-market bag left fish water all down my aisle and I needed one more stop to emotionally recover.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/entry.txt`, sentence + '\n', 'utf8');

console.log(sentence);
