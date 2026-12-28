import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'

// Render the same component tree for direct links, indexing and first paint.
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const html = await readFile('dist/index.html', 'utf8')
  const slot = '<div id="root"></div>'
  if (!html.includes(slot)) throw new Error('Expected app root')
  const markup = renderToString(React.createElement(App))
  await writeFile('dist/index.html', html.replace(slot, () => '<div id="root">' + markup + '</div>'))
} finally {
  await server.close()
}
