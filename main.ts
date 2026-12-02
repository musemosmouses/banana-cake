import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lines = [
  "ONE-POUND BANANA CAKE — 1 lb (454g) each: plain flour, soft butter, caster sugar, shelled eggs (9), very ripe mashed bananas (4). Plus 1 tsp baking soda, pinch salt, 1 tsp vanilla.",
  "1 Heat oven 175C/350F. Line a 23x13cm loaf tin.",
  "2 Cream butter + sugar 3-4 min till pale. Beat in eggs one by one, then vanilla.",
  "3 Mash bananas; fold in with a fork.",
  "4 Sift flour, soda, salt; fold in gently till just combined — do not overmix.",
  "5 Pour in, level top. Bake 55-65 min till deep golden, skewer comes out clean, top springs back. Cool 10 min in tin, then on a rack.",
  "Moist, tender crumb, caramel banana aroma, deep banana flavour.",
  "VARIATIONS: Choc-walnut — fold in 100g dark choc chips + 80g toasted walnuts. Spiced — swap half the sugar for brown sugar, add 1 tsp cinnamon + pinch nutmeg.",
  "TIPS: 1) Room-temp butter + eggs cream evenly for an even rise. 2) Stop mixing when flour streaks vanish — overmixing dries the crumb. 3) Use black-speckled bananas + a pinch of salt; pale bananas taste bland.",
];
const entry = lines.join("\n");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
