import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const serverDir = join(distDir, 'server')

mkdirSync(serverDir, { recursive: true })
mkdirSync(join(distDir, '.openai'), { recursive: true })

const hosting = JSON.parse(readFileSync(join(root, '.openai', 'hosting.json'), 'utf8'))

writeFileSync(
  join(distDir, '.openai', 'hosting.json'),
  `${JSON.stringify({ project_id: hosting.project_id }, null, 2)}\n`,
)

writeFileSync(
  join(serverDir, 'index.js'),
  `const fallbackPaths = new Set(['/index.html', '/']);\n\nexport default {\n  async fetch(request, env) {\n    const response = await env.ASSETS.fetch(request);\n\n    if (response.status !== 404) {\n      return response;\n    }\n\n    const accept = request.headers.get('accept') || '';\n    const url = new URL(request.url);\n\n    if (request.method === 'GET' && (accept.includes('text/html') || fallbackPaths.has(url.pathname))) {\n      return env.ASSETS.fetch(new Request(new URL('/index.html', url), request));\n    }\n\n    return response;\n  },\n};\n`,
)
