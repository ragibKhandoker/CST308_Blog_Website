// Two small Vite plugins for the content files.
import { readFile, writeFile } from 'node:fs/promises'
import { replaceSection } from '../src/lib/text.js'

// Lets the "Write" boxes save into src/content while you run "npm run dev".
// It does not exist on the published website.
export const contentEditor = {
  name: 'content-editor',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/__save-content', async (req, res) => {
      const reply = (status, message) => {
        res.statusCode = status
        res.end(message)
      }
      // Only this website, opened on this computer, may save.
      const origin = req.headers.origin
      const isLocal = /^(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(req.headers.host ?? '')
      if (req.method !== 'POST' || !isLocal || origin !== `http://${req.headers.host}`) return reply(403, 'Not allowed')
      if (req.headers['content-type'] !== 'application/json') return reply(415, 'JSON only')
      try {
        let body = ''
        for await (const chunk of req) {
          body += chunk
          if (body.length > 200_000) return reply(413, 'Text is too long')
        }
        const { file, section, text } = JSON.parse(body)
        if (!/^[a-z0-9-]+\.md$/.test(file) || typeof text !== 'string') return reply(400, 'Unknown file')
        const path = new URL(`../src/content/${file}`, import.meta.url)
        const updated = replaceSection(await readFile(path, 'utf8'), section, text)
        if (updated === null) return reply(404, 'Section not found')
        await writeFile(path, updated)
        reply(200, 'Saved')
      } catch (error) {
        server.config.logger.error(String(error))
        reply(500, 'Could not save')
      }
    })
  },
}

// Removes the private <!-- notes --> when you build the website.
export const stripNotes = {
  name: 'strip-notes',
  apply: 'build',
  enforce: 'pre',
  async load(id) {
    if (!id.endsWith('.md?raw')) return null
    const text = await readFile(id.slice(0, -'?raw'.length), 'utf8')
    return `export default ${JSON.stringify(text.replace(/<!--[\s\S]*?-->/g, ''))}`
  },
}
