import type { RuleAdapter } from './types.js';

export const antigravityAdapter: RuleAdapter = {
  name: 'antigravity',
  description: 'Emits Antigravity workspace rules (.agents/rules/project.md).',
  outputPath: '.agents/rules/project.md',
  emit: (rules) => ({
    path: '.agents/rules/project.md',
    content: `---\ndescription: ${rules.description}\n---\n\n${rules.body}\n`,
  }),
};
