import type { RuleAdapter } from './types.js';

export const cursorAdapter: RuleAdapter = {
  name: 'cursor',
  description: 'Emits Cursor IDE rule file (.cursor/rules/project.mdc).',
  outputPath: '.cursor/rules/project.mdc',
  emit: (rules) => ({
    path: '.cursor/rules/project.mdc',
    content: `---\ndescription: ${rules.description}\nglobs: ${rules.globs.join(', ')}\nalwaysApply: ${rules.alwaysApply}\n---\n\n${rules.body}\n`,
  }),
};
