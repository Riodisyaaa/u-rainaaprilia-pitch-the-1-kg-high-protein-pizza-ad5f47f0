// Pitch the 1 kg High-Protein Pizza — program/v1 entry.
// Writes one short pitch to /output/entry.txt (gate: 1-600 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo of pizza. Over 100 grams of protein. No compromise. " +
  "Start with a dough of Greek yoghurt and flour, rolled thin and brushed with olive oil — crisp at the edges, chewy in the middle. " +
  "Ladle on rich tomato sauce, then 150 g of bubbling mozzarella, 120 g of seasoned chicken breast and a scatter of turkey pepperoni. " +
  "Twenty minutes in a hot home oven and it comes out golden, stretchy and smoky. " +
  "Shop-bought dough works, no special kit, no protein powder. One pizza, one kilo, dinner sorted — and every slice pulls. Bake it tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
