import { readFile, readdir, stat } from 'node:fs/promises'
import { join, relative } from 'node:path'
import matter from 'gray-matter'

const CONTENT_DIR = '/home/mrdth/Documents/openclaw'

interface ParsedDocument {
  title: string
  description: string
  path: string
  stem: string
  type: string
  date?: string
}

async function walkDir(dir: string, baseDir: string): Promise<string[]> {
  const files: string[] = []
  const entries = await readdir(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...await walkDir(fullPath, baseDir))
    } else if (entry.name.endsWith('.md')) {
      files.push(fullPath)
    }
  }

  return files
}

function deriveType(filePath: string, baseDir: string): string {
  const relativePath = relative(baseDir, filePath)
  const parts = relativePath.split('/').filter(Boolean)
  parts.pop()
  return parts.join('/') || 'uncategorized'
}

function deriveTitle(data: { title?: string }, stem: string): string {
  if (data.title) return data.title
  return stem
    .replace(/\.md$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

async function parseDocuments(): Promise<ParsedDocument[]> {
  const files = await walkDir(CONTENT_DIR, CONTENT_DIR)
  const documents: ParsedDocument[] = []

  for (const file of files) {
    try {
      const content = await readFile(file, 'utf-8')
      const { data } = matter(content)

      const relativePath = relative(CONTENT_DIR, file)
      const stem = relativePath.replace(/\.md$/, '')
      const path = '/' + stem

      documents.push({
        title: deriveTitle(data, stem.split('/').pop() || ''),
        description: data.description || '',
        date: data.date || undefined,
        path,
        stem,
        type: deriveType(file, CONTENT_DIR)
      })
    } catch (e) {
      console.error(`Failed to parse ${file}:`, e)
    }
  }

  return documents.sort((a, b) => {
    if (a.type !== b.type) return a.type.localeCompare(b.type)
    return a.title.localeCompare(b.title)
  })
}

// Import the cache from the GET endpoint and clear it
declare global {
  var documentsCache: ParsedDocument[] | null
}

export default defineEventHandler(async (event) => {
  // Clear the cache by setting global variable
  globalThis.documentsCache = null

  // Rebuild
  const documents = await parseDocuments()
  globalThis.documentsCache = documents

  return {
    success: true,
    message: 'Content index rebuilt successfully',
    count: documents.length
  }
})
