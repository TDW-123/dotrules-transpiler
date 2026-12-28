import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { transpileRules } from './index.js';

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('dotrules v1.0.0\nUsage: dotrules [--input .agentrules] [--out .] [--targets cursor,claude-code,...] [--check]');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
const getFlag = (name: string, fallback: string): string => {
  const i = argv.indexOf(`--${name}`);
  return i !== -1 && argv[i + 1] !== undefined ? (argv[i + 1] ?? fallback) : fallback;
};
const input = getFlag('input', '.agentrules');
const outDir = getFlag('out', '.');
const targetsRaw = getFlag('targets', '');
const targets = targetsRaw ? targetsRaw.split(',').map((s) => s.trim()).filter(Boolean) : undefined;
const files = transpileRules(readFileSync(input, 'utf8'), { targets });
if (argv.includes('--check')) {
  const drifted = files.filter((f) => {
    const p = join(outDir, f.path);
    return !existsSync(p) || readFileSync(p, 'utf8') !== f.content;
  });
  if (drifted.length > 0) {
    console.error(`Drift detected in: ${drifted.map((d) => d.path).join(', ')}`);
    process.exit(1);
  }
  console.log(`All ${files.length} target rule files are up to date.`);
} else {
  for (const file of files) {
    const dest = join(outDir, file.path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, file.content, 'utf8');
  }
  console.log(`Generated ${files.length} rule files.`);
}
