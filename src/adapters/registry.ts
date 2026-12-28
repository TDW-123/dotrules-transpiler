import { antigravityAdapter } from './antigravity.js';
import { claudeCodeAdapter } from './claude-code.js';
import { clineAdapter } from './cline.js';
import { copilotAdapter } from './copilot.js';
import { cursorAdapter } from './cursor.js';
import type { RuleAdapter } from './types.js';
import { windsurfAdapter } from './windsurf.js';

export function createDefaultAdapters(): RuleAdapter[] {
  return [cursorAdapter, claudeCodeAdapter, antigravityAdapter, windsurfAdapter, copilotAdapter, clineAdapter];
}

export { antigravityAdapter, claudeCodeAdapter, clineAdapter, copilotAdapter, cursorAdapter, windsurfAdapter };
export { parseAgentRules } from './types.js';
export type { GeneratedFile, ParsedRules, RuleAdapter } from './types.js';
