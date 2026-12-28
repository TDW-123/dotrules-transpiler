export interface ParsedRules {
  readonly description: string;
  readonly globs: readonly string[];
  readonly alwaysApply: boolean;
  readonly body: string;
}

export interface GeneratedFile {
  readonly path: string;
  readonly content: string;
}

export interface RuleAdapter {
  readonly name: string;
  readonly description: string;
  readonly outputPath: string;
  emit(rules: ParsedRules): GeneratedFile;
}

export function parseAgentRules(source: string): ParsedRules {
  const normalized = source.replace(/\r\n/g, '\n');
  let description = 'Repository coding rules generated from .agentrules.';
  let globs: string[] = ['**/*'];
  let alwaysApply = true;
  let body = normalized.trim();

  if (normalized.startsWith('---\n')) {
    const end = normalized.indexOf('\n---\n', 4);
    if (end !== -1) {
      const meta = normalized.slice(4, end);
      body = normalized.slice(end + 5).trim();
      for (const line of meta.split('\n')) {
        const idx = line.indexOf(':');
        if (idx === -1) continue;
        const k = line.slice(0, idx).trim().toLowerCase();
        const v = line.slice(idx + 1).trim();
        if (k === 'description' && v) description = v.replace(/^["']|["']$/g, '');
        else if (k === 'globs' && v) globs = v.split(',').map((g) => g.trim()).filter(Boolean);
        else if (k === 'alwaysapply' || k === 'always_apply') alwaysApply = v.toLowerCase() !== 'false';
      }
    }
  }
  return { description, globs, alwaysApply, body };
}
