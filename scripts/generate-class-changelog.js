#!/usr/bin/env node
/**
 * Builds the class balance history from git.
 *
 * Every commit that touches data/classes/*.md or data/prestige-classes/*.md is compared
 * with its parent, section by section (a section is a heading and the text under it, up to
 * the next heading). The result lands in src/data/classChangelog.json, newest first.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { diffSections, parseSections } from '../src/utils/classSections.ts';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FOLDERS = { 'data/classes': 'class', 'data/prestige-classes': 'prestige' };
const OUTPUT = path.join(PROJECT_ROOT, 'src', 'data', 'classChangelog.json');

const git = (...args) => {
  try {
    return execFileSync('git', args, { cwd: PROJECT_ROOT, encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 }).trim();
  } catch {
    return null;
  }
};

/** Class files sit directly in a folder; archived copies of old versions sit deeper and are skipped. */
const isClassFile = file => path.posix.dirname(file) in FOLDERS && file.endsWith('.md') && !/readme\.md$/i.test(file);
const slugOf = file => path.basename(file, '.md');

/** "feat(slayer): Quarry lasts until the target dies" → "Quarry lasts until the target dies" */
const cleanMessage = message => message.replace(/^\w+(\([^)]*\))?!?:\s*/, '').replace(/^./, c => c.toUpperCase());

function main() {
  console.log('⚔️  Generating class balance history...');
  const log = git('log', '--reverse', '--format=%H%x1f%aI%x1f%s', '--', ...Object.keys(FOLDERS));
  const entries = [];

  for (const line of (log || '').split('\n').filter(Boolean)) {
    const [hash, date, subject] = line.split('\x1f');
    const touched = (git('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', hash, '--', ...Object.keys(FOLDERS)) || '')
      .split('\n').filter(isClassFile);

    for (const file of touched) {
      const now = git('show', `${hash}:${file}`);
      const then = git('show', `${hash}^:${file}`);
      const base = { commit: hash, date, message: cleanMessage(subject), slug: slugOf(file), kind: FOLDERS[path.dirname(file)] };
      if (now === null && then === null) continue;
      if (then === null) { entries.push({ ...base, id: `${hash}-${base.slug}`, event: 'class-added', changes: [] }); continue; }
      if (now === null) { entries.push({ ...base, id: `${hash}-${base.slug}`, event: 'class-removed', changes: [] }); continue; }
      const changes = diffSections(parseSections(then), parseSections(now));
      if (changes.length) entries.push({ ...base, id: `${hash}-${base.slug}`, event: 'changed', changes });
    }
  }

  entries.sort((a, b) => new Date(b.date) - new Date(a.date));
  fs.writeFileSync(OUTPUT, `${JSON.stringify({ entries }, null, 2)}\n`, 'utf-8');
  const counted = entries.filter(e => e.event === 'changed').reduce((n, e) => n + e.changes.length, 0);
  console.log(`   ✅ ${entries.length} entries, ${counted} section changes → ${path.relative(PROJECT_ROOT, OUTPUT)}`);
}

main();
