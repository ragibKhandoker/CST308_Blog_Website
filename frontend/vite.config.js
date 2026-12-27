import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { contentEditor, stripNotes } from './tools/content-editor.js'

export default defineConfig({
  plugins: [stripNotes, contentEditor, react(), tailwindcss()],
})
