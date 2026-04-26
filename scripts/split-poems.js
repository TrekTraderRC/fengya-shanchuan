import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, "..");
const sourcePath = path.join(projectRoot, "src", "data", "poems.json");
const indexPath = path.join(projectRoot, "src", "data", "poems-index.json");
const poemsDir = path.join(projectRoot, "src", "data", "poems");

const fullOnlyKeys = new Set([
  "text_zh_cn",
  "text_zh_tw",
  "text_en",
  "annotation_zh_cn",
  "annotation_zh_tw",
  "annotation_en",
  "appreciation_zh_cn",
  "appreciation_zh_tw",
  "appreciation_en",
  "image",
  "audio",
]);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function main() {
  if (!fs.existsSync(sourcePath)) {
    console.error(`Cannot find source file: ${sourcePath}`);
    process.exit(1);
  }

  const poems = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

  if (!Array.isArray(poems)) {
    console.error("poems.json must be an array.");
    process.exit(1);
  }

  ensureDir(poemsDir);

  const poemsIndex = poems.map((poem) => {
    if (!poem.id || !poem.subgroup_id) {
      throw new Error(`Poem missing id or subgroup_id: ${JSON.stringify(poem)}`);
    }

    const indexItem = {};
    const fullItem = {};

    for (const [key, value] of Object.entries(poem)) {
      if (fullOnlyKeys.has(key)) {
        fullItem[key] = value;
      } else {
        indexItem[key] = value;
      }
    }

    fullItem.id = poem.id;
    fullItem.section = poem.section;
    fullItem.subgroup_id = poem.subgroup_id;
    fullItem.region_id = poem.region_id;

    const poemFolder = path.join(poemsDir, poem.subgroup_id);
    ensureDir(poemFolder);

    const poemPath = path.join(poemFolder, `${poem.id}.json`);
    writeJson(poemPath, fullItem);

    return indexItem;
  });

  writeJson(indexPath, poemsIndex);

  console.log("Split completed.");
  console.log(`Created index: ${indexPath}`);
  console.log(`Created poem files under: ${poemsDir}`);
  console.log(`Total poems: ${poems.length}`);
}

main();