# Contributing to dotrules-transpiler

## First PR in 2 Minutes
1. Create `src/adapters/<tool>.ts` implementing `RuleAdapter`.
2. Register it in `src/adapters/registry.ts`.
3. Add assertions in `tests/transpile.test.mjs`.
4. Run `npm run typecheck && npm run build && npm test`.
5. Open a PR.
