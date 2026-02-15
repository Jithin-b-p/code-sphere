import type { Language } from '@/types/problem'

export const templates: Record<Language, string> = {
  javascript: `// Read input from stdin and write output to stdout
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

// TODO: solve the problem
console.log(input);
`,
  python: `# Read input from stdin and write output to stdout
import sys
data = sys.stdin.read().strip()

# TODO: solve the problem
print(data)
`,
}
