'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const { resolve } = require('path');

const files = execFileSync('find', ['.', '-path', './node_modules', '-prune', '-o', '-name', '*.js', '-print'], { encoding: 'utf8' })
  .split(/\r?\n/)
  .filter(Boolean)
  .map(file => file.replace(/^\.\//, ''))
  .sort();

let failed = false;
for (const file of files) {
  try {
    const source = fs.readFileSync(file, 'utf8').trimStart();
    if (source.startsWith('{') || source.startsWith('[')) {
      JSON.parse(source);
      console.log(`OK JSON ${file}`);
    } else {
      execFileSync(process.execPath, ['--check', resolve(file)], { stdio: 'pipe' });
      console.log(`OK JS ${file}`);
    }
  } catch (error) {
    failed = true;
    process.stderr.write(`FAIL ${file}\n${error.stderr?.toString() || error.message}\n`);
  }
}

console.log(`Checked ${files.length} JavaScript files.`);
if (failed) process.exit(1);
