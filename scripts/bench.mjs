import { performance } from 'node:perf_hooks';
import { transpileRules } from '../dist/index.mjs';
const src = '---\ndescription: Strict TS standards\nglobs: src/**/*.ts\nalwaysApply: true\n---\n\n- Never use any.\n- Write unit tests.\n'.repeat(1);
const iterations = 10_000;
const start = performance.now();
for (let i = 0; i < iterations; i += 1) transpileRules(src);
const elapsedMs = performance.now() - start;
console.log(JSON.stringify({ workload: '6 adapters x 10,000 transpilations', elapsedMs: Number(elapsedMs.toFixed(2)), runsPerSec: Math.round((iterations / elapsedMs) * 1000) }, null, 2));
