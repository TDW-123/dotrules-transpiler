import { createDefaultAdapters, parseAgentRules } from './adapters/registry.js';
import type { GeneratedFile, RuleAdapter } from './adapters/types.js';

export function transpileRules(
  source: string,
  options: { readonly targets?: readonly string[] | undefined; readonly adapters?: readonly RuleAdapter[] | undefined } = {},
): GeneratedFile[] {
  const parsed = parseAgentRules(source);
  const all = options.adapters ?? createDefaultAdapters();
  const wanted = options.targets ? new Set(options.targets.map((t) => t.toLowerCase())) : undefined;
  return all.filter((a) => !wanted || wanted.has(a.name.toLowerCase())).map((a) => a.emit(parsed));
}

export {
  antigravityAdapter, claudeCodeAdapter, clineAdapter, copilotAdapter, createDefaultAdapters, cursorAdapter, parseAgentRules, windsurfAdapter,
} from './adapters/registry.js';
export type { GeneratedFile, ParsedRules, RuleAdapter } from './adapters/types.js';
