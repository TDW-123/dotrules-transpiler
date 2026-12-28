import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { transpileRules } from '../dist/index.mjs';

const require = createRequire(import.meta.url);

test('transpiles .agentrules into all 6 editor/agent target formats', () => {
  const src = '---\ndescription: Strict TypeScript rules\nglobs: src/**/*.ts, tests/**/*.mjs\nalwaysApply: true\n---\n\n- Never use any.\n- Prefer zero dependencies.';
  const files = transpileRules(src);
  assert.equal(files.length, 6);
  const paths = new Set(files.map((f) => f.path));
  assert.ok(paths.has('.cursor/rules/project.mdc'));
  assert.ok(paths.has('CLAUDE.md'));
  assert.ok(paths.has('.agents/rules/project.md'));
  assert.ok(paths.has('.windsurfrules'));
  assert.ok(paths.has('.github/copilot-instructions.md'));
  assert.ok(paths.has('.clinerules'));

  const cjs = require('../dist/index.cjs');
  const filtered = cjs.transpileRules(src, { targets: ['cursor', 'claude-code'] });
  assert.equal(filtered.length, 2);
});
