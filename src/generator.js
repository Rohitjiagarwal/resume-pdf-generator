#!/usr/bin/env node

const fs = require('fs');
const PDFDocument = require('pdfkit');
const path = require('path');
const layout = require('./layout');

// ------------------------------------------
// Parse CLI Arguments (--input and --out)
// ------------------------------------------
function parseArgs() {
  const args = process.argv.slice(2);
  let input = null;
  let out = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--input" && args[i+1]) {
      input = args[i+1];
    }
    if (args[i] === "--out" && args[i+1]) {
      out = args[i+1];
    }
  }

  if (!input || !out) {
    console.error("Usage: node generator.js --input data.json --out resume.pdf");
    process.exit(1);
  }

  return { input, out };
}

// ------------------------------------------
// Main resume generator function
// ------------------------------------------
async function generate(inputPath, outPath) {
  const raw = fs.readFileSync(inputPath, 'utf8');
  const data = JSON.parse(raw);

  const pageSize =
    data.options &&
    data.options.page_size &&
    data.options.page_size.toLowerCase() === "letter"
      ? "LETTER"
      : "A4";

  const doc = new PDFDocument({
    size: pageSize,
    margin: 36,
    info: {
      Title: `${data.person?.name || "Resume"}`,
      Author: data.person?.name || "",
    },
  });

  // Ensure output directory exists
  const dir = path.dirname(outPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  // Draw PDF content from layout.js
  await layout(doc, data);

  doc.end();

  // Wait for writing to finish
  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  console.log("✅ Resume PDF created:", outPath);
}

// ------------------------------------------
// Run via CLI
// ------------------------------------------
(async () => {
  const { input, out } = parseArgs();
  await generate(input, out);
})();
