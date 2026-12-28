#!/usr/bin/env node
/**
 * Update Casks/gogems.rb with a notarized release version, build number, and DMG SHA-256.
 *
 * Usage:
 *   node scripts/update-cask.mjs --version 1.0.0 --build 1 --dmg /path/to/Gogems-1.0.0-universal.dmg
 *   node scripts/update-cask.mjs --version 1.0.0 --build 1 --sha256 <64-hex-chars>
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CASK_PATH = path.resolve(__dirname, '..', 'Casks', 'gogems.rb');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith('--')) {
      args[key.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const version = args.version;
const build = args.build;
let sha256 = args.sha256;

if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error('Error: --version must be semantic version like 1.0.0');
  process.exit(2);
}
if (!build || !/^[1-9]\d*$/.test(build)) {
  console.error('Error: --build must be a positive integer like 1');
  process.exit(2);
}
if (!sha256 && args.dmg) {
  if (!fs.existsSync(args.dmg)) {
    console.error(`Error: DMG file not found: ${args.dmg}`);
    process.exit(2);
  }
  sha256 = crypto.createHash('sha256').update(fs.readFileSync(args.dmg)).digest('hex');
}
if (!sha256 || !/^[0-9a-f]{64}$/i.test(sha256)) {
  console.error('Error: Provide --dmg <path> or --sha256 <64-hex-chars>');
  process.exit(2);
}
sha256 = sha256.toLowerCase();

let content = fs.readFileSync(CASK_PATH, 'utf8');
const nextVersionLine = `  version "${version},${build}"`;
const nextShaLine = `  sha256 "${sha256}"`;

if (!/^  version ".*"$/m.test(content) || !/^  sha256 ".*"$/m.test(content)) {
  console.error(`Error: Unexpected Cask format in ${CASK_PATH}`);
  process.exit(1);
}

content = content.replace(/^  version ".*"$/m, nextVersionLine);
content = content.replace(/^  sha256 ".*"$/m, nextShaLine);

fs.writeFileSync(CASK_PATH, content, 'utf8');
console.log(`✅ Updated ${CASK_PATH}`);
console.log(`   version: ${version},${build}`);
console.log(`   sha256:  ${sha256}`);
