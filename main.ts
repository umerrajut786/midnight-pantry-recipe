// Midnight Pantry Rescue Recipe Cards: one structured recipe card,
// 600-950 characters (hard cap 1000), written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = [
  'Midnight Tomato-Egg Rice Skillet (serves 1)',
  'Ingredients: 150g cooked rice; 200g canned chopped tomatoes; 2 eggs; 60g frozen peas; 1 tbsp oil; 2 tsp soy sauce; 1 tsp sugar; 1/2 tsp chilli flakes; 1 garlic clove, sliced; salt.',
  '1. Heat oil on medium-high. Fry garlic and chilli 30 seconds until fragrant, not brown.',
  '2. Add tomatoes, sugar, pinch of salt. Simmer 4 minutes until a spoon leaves a trail.',
  '3. Stir in rice and peas, breaking clumps. Cook 3 minutes until glossy and steaming.',
  '4. Push rice to edges; crack eggs into the middle. Scramble 60-90 seconds until just set, then fold through with soy sauce.',
  '5. Taste: extra soy for salt, extra sugar if tomatoes bite. Eat from the pan.',
  'Pro tip: day-old rice fries best. Fresh rice? Spread it on a plate 5 minutes first so it crisps instead of steaming.',
].join('\n');
const cap = 1000;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the card so the run log shows exactly what was entered.
console.log(entry);
