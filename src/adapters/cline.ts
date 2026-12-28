import type { RuleAdapter } from './types.js';

export const clineAdapter: RuleAdapter = {
  name: 'cline',
  description: 'Emits Cline rules file (.clinerules).',
  outputPath: '.clinerules',
  emit: (rules) => ({
    path: '.clinerules',
    content: `# ${rules.description}\n\n${rules.body}\n`,
  }),
};
