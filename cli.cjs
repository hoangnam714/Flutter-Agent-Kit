#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

if (process.argv[2] !== 'init') {
  console.log('Usage: flutter-agent-kit init');
  process.exit(process.argv[2] === '--help' ? 0 : 1);
}

function install(target) {
  const source = path.join(__dirname, target);
  const existing = fs.lstatSync(target, { throwIfNoEntry: false });
  if (existing && !existing.isDirectory()) return console.log('Skipped', target);
  if (target === path.join('.claude', 'skills')) {
    if (existing) return console.log('Skipped', target);
    fs.symlinkSync(process.platform === 'win32' ? path.resolve('.agents/skills') : '../.agents/skills', target, process.platform === 'win32' ? 'junction' : 'dir');
  } else if (target === '.claude' || fs.statSync(source).isDirectory()) {
    if (!existing) fs.mkdirSync(target);
    const children = target === '.claude' ? ['skills'] : fs.readdirSync(source);
    for (const child of children) install(path.join(target, child));
    return;
  } else {
    if (existing) return console.log('Skipped', target);
    fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL);
  }
  console.log('Created', target);
}

for (const file of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.agents', 'docs', '.claude']) {
  install(file);
}
