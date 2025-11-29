#!/usr/bin/env node
const { program } = require('commander');
const path = require('path');
const generate = require('./generator');

program
  .requiredOption('--input <file>', 'input JSON file')
  .requiredOption('--out <file>', 'output PDF file')
  .parse(process.argv);

const opts = program.opts();
const inputPath = path.resolve(process.cwd(), opts.input);
const outPath = path.resolve(process.cwd(), opts.out);

generate(inputPath, outPath)
  .then(()=> console.log('PDF generated:', outPath))
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
