import type { RuleAdapter } from './types.js';

export const windsurfAdapter: RuleAdapter = {
  name: 'windsurf',
  description: 'Emits Windsurf editor rules (.windsurfrules).',
  outputPath: '.windsurfrules',
  emit: (rules) => ({
    path: '.windsurfrules',
    content: `# ${rules.description}\n\n${rules.body}\n`,
  }),
};
