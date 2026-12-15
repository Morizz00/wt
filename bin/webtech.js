#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'programs');
const TITLES = {
  1: 'HTML tables website', 2: 'DIV and CSS website', 3: 'HTML registration form',
  4: 'Dynamic page with JavaScript', 5: 'Form validation', 6: 'Events and DOM',
  7: 'Node.js modules and files', 8: 'Express routes', 9: 'MVC with Express and EJS',
  10: 'React JSX', 11: 'React props, events, lists, forms', 12: 'SPA with REST service',
  13: 'MongoDB database and collections', 14: 'React: retrieve from MongoDB', 15: 'React: insert, update, delete',
};

function files(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p, base) : [path.relative(base, p)];
  });
}

function parse(arg) {
  const m = /^(?:prog(?:ram)?)?\s*0*(\d+)$/i.exec(String(arg || '').trim());
  const n = m ? Number(m[1]) : 0;
  return TITLES[n] ? n : 0;
}

function usage() {
  console.log('Web Technologies lab programs\n');
  console.log('  npx https://morizz00.github.io/wt/wt.tgz list            list programs');
  console.log('  npx https://morizz00.github.io/wt/wt.tgz 1                copy program 1 into ./prog1');
  console.log('  npx https://morizz00.github.io/wt/wt.tgz 1 --print   print program 1 to the terminal');
  console.log('  npx https://morizz00.github.io/wt/wt.tgz all             copy all programs into ./webtech-programs\n');
  for (const n of Object.keys(TITLES)) console.log(`  prog${n}`.padEnd(9) + TITLES[n]);
}

function copyProgram(n, dest) {
  const src = path.join(ROOT, `prog${n}`);
  for (const f of files(src)) {
    const to = path.join(dest, f);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(src, f), to);
  }
  return files(src);
}

const [cmd, ...rest] = process.argv.slice(2);
if (!cmd || cmd === 'list' || cmd === '--help' || cmd === '-h') {
  usage();
} else if (cmd === 'all') {
  const out = path.resolve(rest.find((a) => !a.startsWith('--')) || 'webtech-programs');
  for (const n of Object.keys(TITLES)) copyProgram(n, path.join(out, `prog${n}`));
  console.log(`Wrote all ${Object.keys(TITLES).length} programs to ${out}`);
} else {
  const n = parse(cmd);
  if (!n) {
    console.error(`Unknown program "${cmd}". Run "webtech list".`);
    process.exit(1);
  }
  if (rest.includes('--print')) {
    const src = path.join(ROOT, `prog${n}`);
    for (const f of files(src)) {
      console.log(`\n===== prog${n}/${f} =====\n`);
      console.log(fs.readFileSync(path.join(src, f), 'utf8'));
    }
  } else {
    const dest = path.resolve(rest.find((a) => !a.startsWith('--')) || `prog${n}`);
    const written = copyProgram(n, dest);
    console.log(`prog${n}: ${TITLES[n]}`);
    for (const f of written) console.log('  ' + path.join(dest, f));
    const steps = path.join(dest, 'steps.txt');
    if (fs.existsSync(steps)) console.log(`\nSetup steps: ${steps}`);
  }
}
