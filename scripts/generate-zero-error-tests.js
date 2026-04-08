const fs = require("fs");
const path = require("path");

// Carga directa del dataset JS/TS generado (estructura conocida del proyecto)
const paintDataPath = path.join(__dirname, "..", "src", "lib", "paintData.ts");
const raw = fs.readFileSync(paintDataPath, "utf8");

// Extrae el array JSON asignado a PAINT_DATA
const match = raw.match(
  /export const PAINT_DATA:\s*PaintRecord\[\]\s*=\s*(\[[\s\S]*\]);\s*$/m,
);
if (!match) {
  throw new Error("No se pudo extraer PAINT_DATA desde src/lib/paintData.ts");
}

const PAINT_DATA = JSON.parse(match[1]);

function rgbToHex({ r, g, b }) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Number(v).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function euclideanDistance(a, b) {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

function findTopN(target, data, n = 5) {
  return data
    .map((record) => ({
      record,
      distance: euclideanDistance(target, record),
    }))
    .sort((x, y) => x.distance - y.distance)
    .slice(0, n)
    .map((item, idx) => ({
      rank: idx + 1,
      distance: item.distance,
      record: item.record,
      adjustedTints: item.record.tints.map((t) => ({
        code: t.code,
        oz: t.oz,
        origOz: t.oz,
        adjOz: t.oz, // para match exacto, ratio=1 implícito
      })),
    }));
}

// Agrupa por zonas de color para asegurar paleta variada
function classifyColor(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  if (sat < 20)
    return lum < 0.35
      ? "grises_oscuros"
      : lum > 0.75
        ? "grises_claros"
        : "grises_medios";
  if (r >= g && r >= b) return "rojos_naranjas";
  if (g >= r && g >= b) return "verdes";
  if (b >= r && b >= g) return "azules";
  return "mixtos";
}

// Selección variada: recorre dataset y toma hasta N por categoría
const perBucketLimit = 6;
const buckets = {
  rojos_naranjas: [],
  verdes: [],
  azules: [],
  grises_oscuros: [],
  grises_medios: [],
  grises_claros: [],
  mixtos: [],
};

for (const rec of PAINT_DATA) {
  const bucket = classifyColor(rec.r, rec.g, rec.b);
  if (buckets[bucket] && buckets[bucket].length < perBucketLimit) {
    buckets[bucket].push(rec);
  }

  const totalPicked = Object.values(buckets).reduce(
    (acc, arr) => acc + arr.length,
    0,
  );
  if (totalPicked >= 30) break;
}

const selected = Object.values(buckets).flat();

const tests = selected.map((record, i) => {
  const target = { r: record.r, g: record.g, b: record.b };
  const top = findTopN(target, PAINT_DATA, 5);
  const top1 = top[0];

  return {
    id: i + 1,
    targetColor: {
      rgb: target,
      hex: rgbToHex(target),
      bucket: classifyColor(record.r, record.g, record.b),
    },
    prediction: {
      rank: top1.rank,
      distance: top1.distance,
      error: top1.distance,
      errorType: "euclidean_rgb",
      isExactMatch: top1.distance === 0,
    },
    matchedFormula: {
      baseCode: top1.record.baseCode,
      sourceColor: {
        r: top1.record.r,
        g: top1.record.g,
        b: top1.record.b,
        hex: rgbToHex(top1.record),
      },
      tintsOriginal: top1.record.tints,
      tintsAdjusted: top1.adjustedTints,
      tintCount: top1.record.tints.length,
    },
    top5: top.map((x) => ({
      rank: x.rank,
      distance: x.distance,
      baseCode: x.record.baseCode,
      rgb: { r: x.record.r, g: x.record.g, b: x.record.b },
      hex: rgbToHex(x.record),
      tints: x.record.tints,
    })),
  };
});

const exactMatches = tests.filter((t) => t.prediction.distance === 0);

const output = {
  metadata: {
    generatedAt: new Date().toISOString(),
    datasetSize: PAINT_DATA.length,
    selectionStrategy: "palette_varied_by_color_buckets",
    bucketLimit: perBucketLimit,
    totalSelected: tests.length,
    totalExactMatches: exactMatches.length,
    criteria: "top1.distance === 0",
    note: "Cada color objetivo fue tomado del dataset, por lo que el match exacto esperado es distance=0.",
  },
  buckets: Object.fromEntries(
    Object.entries(buckets).map(([k, arr]) => [k, arr.length]),
  ),
  tests: exactMatches,
};

const outputPath = path.join(
  __dirname,
  "..",
  "pruebas_colores_error_cero.json",
);
fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), "utf8");

console.log(`Archivo generado: ${outputPath}`);
console.log(`Pruebas exactas (error 0): ${exactMatches.length}`);
