import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const expected = [
  'Midnight Tomato-Egg Rice Skillet (serves 1)',
  'Ingredients: 150g cooked rice; 200g canned chopped tomatoes; 2 eggs; 60g frozen peas; 1 tbsp oil; 2 tsp soy sauce; 1 tsp sugar; 1/2 tsp chilli flakes; 1 garlic clove, sliced; salt.',
  '1. Heat oil on medium-high. Fry garlic and chilli 30 seconds until fragrant, not brown.',
  '2. Add tomatoes, sugar, pinch of salt. Simmer 4 minutes until a spoon leaves a trail.',
  '3. Stir in rice and peas, breaking clumps. Cook 3 minutes until glossy and steaming.',
  '4. Push rice to edges; crack eggs into the middle. Scramble 60-90 seconds until just set, then fold through with soy sauce.',
  '5. Taste: extra soy for salt, extra sugar if tomatoes bite. Eat from the pan.',
  'Pro tip: day-old rice fries best. Fresh rice? Spread it on a plate 5 minutes first so it crisps instead of steaming.',
].join('\n');

test('writes the exact recipe card, 600-950 characters, within the 1000 cap', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  const written = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  assert.equal(written, expected + '\n');
  assert.ok(written.length >= 600 && written.length <= 950, `${written.length} chars`);
});
