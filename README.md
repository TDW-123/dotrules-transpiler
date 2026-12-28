# dotrules-transpiler

[![CI](https://github.com/TDW-123/dotrules-transpiler/actions/workflows/ci.yml/badge.svg)](https://github.com/TDW-123/dotrules-transpiler/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

**Write your AI coding rules once in `.agentrules` and transpile to Cursor, Claude Code, Antigravity, Windsurf, GitHub Copilot, and Cline in microseconds.**

## Why This Exists

Teams waste time duplicating identical guidelines across `CLAUDE.md`, `.cursor/rules`, `.windsurfrules`, `.clinerules`, and `.github/copilot-instructions.md`. `dotrules-transpiler` compiles one source of truth with `--check` CI drift detection.

## Benchmark

Measured on Node.js (`npm run bench`):

| Workload | Total Time | Throughput |
| --- | ---: | --- |
| 6 adapters × 10,000 transpilations | 26.40 ms | **378,799 runs/sec** |

## Quick Start

```bash
npx dotrules --input .agentrules --out .
npx dotrules --input .agentrules --out . --check
```

## Contributing

Add a new IDE/agent adapter in 2 minutes — see [CONTRIBUTING.md](CONTRIBUTING.md).

## 15 Good First Issues

1. Add `aider` (`.aider.conf.yml` / `CONVENTIONS.md`) adapter
2. Add `codex` (`AGENTS.md`) adapter
3. Add `gemini-cli` (`GEMINI.md`) adapter
4. Add `zed` (`.rules`) adapter
5. Add `continue-dev` adapter
6. Add `roo-code` adapter
7. Add `amazon-q` adapter
8. Add `goose` (`.goosehints`) adapter
9. Add `junie` (`.junie/guidelines.md`) adapter
10. Add `import` subcommand consolidating existing `CLAUDE.md` -> `.agentrules`
11. Add `@include path/to/file.md` directive support
12. Add per-adapter section filtering (`<!-- only: cursor -->`)
13. Add `--watch` mode for live syncing
14. Add `--dry-run` unified diff preview
15. Add GitHub Actions workflow recipe for drift enforcement

## License

[MIT](LICENSE) © TDW-123
