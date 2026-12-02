// Fried rice entry: emit the recipe text for the judge.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fallback = `Miso-Brown-Butter Fried Rice
Need: 3 cups cold cooked rice; 2 eggs; 150g shrimp or chicken; 1 cup frozen peas; 3 spring onions, sliced; 3 garlic cloves, minced; 1 tbsp grated ginger; 2 tbsp oil.
Sauce: whisk 1 tbsp white miso, 1 tbsp soy, 1 tsp honey, 1 tsp rice vinegar, 2 tbsp water. Finish: 1 tbsp butter, 1 tsp sesame oil, chili crisp.
1) Wok smoking on high: 1 tbsp oil, sear protein 2 min, remove. Scramble eggs 30 sec, remove.
2) 1 tbsp oil, garlic, ginger, onion whites 20 sec. Rice in, spread flat, leave 60 sec to crisp, toss 2 min.
3) Peas, protein, egg back, 1 min. Sauce around hot wok edge so it sizzles and coats; toss 45 sec.
4) Off heat: butter, sesame oil, onion greens. Salty-sweet, nutty, bright.
Variations: (a) kimchi + bacon, skip honey; (b) mushroom + edamame instead of shrimp, +1 tsp mushroom powder.
Tips: 1) Cold day-old rice only; fresh steams soggy. 2) Small batch, ripping-hot wok: smoky char, separate grains. 3) Sauce last, measured; extra liquid ruins it.`;

let recipe = fallback;
try {
  const fromFile = readFileSync(join(here, "entry.txt"), "utf8").trim();
  if (fromFile.length > 0) recipe = fromFile;
} catch {
  recipe = fallback;
}

// Gate guard: the sealed scorer accepts 1..1000 characters only.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe length ${recipe.length} outside gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
