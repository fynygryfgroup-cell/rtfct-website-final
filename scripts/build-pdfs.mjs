// Generates the downloadable PDFs for the RESOURCES section from the canonical
// markdown under /content. Runs before `next build`; the output under
// public/downloads is a build artifact and is not committed.
//
// Standing order: the MD is the source of truth. Fix the MD, rebuild the PDF.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const ROOT = process.cwd()
const CONTENT = path.join(ROOT, 'content')
const OUT = path.join(ROOT, 'public', 'downloads')

const PAGE = { width: 595.28, height: 841.89 }
const MARGIN = 56
const GOLD = rgb(0.788, 0.635, 0.153)
const INK = rgb(0.06, 0.06, 0.06)
const MUTED = rgb(0.42, 0.42, 0.42)

const stripInline = (text) =>
  text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/·/g, '-')
    .replace(/€/g, 'EUR ')
    .replace(/[^\x00-\x7F]/g, '')
    .trim()

/** Flatten markdown into a linear list of drawable blocks. */
function toBlocks(markdown) {
  const blocks = []
  const lines = markdown.split('\n')
  let paragraph = []
  let fenced = false

  const flush = () => {
    if (paragraph.length) {
      blocks.push({ type: 'p', text: stripInline(paragraph.join(' ')) })
      paragraph = []
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    if (line.startsWith('```')) {
      flush()
      fenced = !fenced
      continue
    }
    if (fenced) continue
    if (!line) {
      flush()
      continue
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    if (heading) {
      flush()
      blocks.push({ type: `h${heading[1].length}`, text: stripInline(heading[2]) })
      continue
    }
    if (/^([-*]|\d+\.)\s+/.test(line)) {
      flush()
      blocks.push({ type: 'li', text: stripInline(line.replace(/^([-*]|\d+\.)\s+/, '')) })
      continue
    }
    if (line.startsWith('|')) {
      flush()
      const cells = line.split('|').slice(1, -1).map((cell) => stripInline(cell))
      if (cells.every((cell) => /^:?-{2,}:?$/.test(cell.replace(/\s/g, '')) || cell === '')) continue
      blocks.push({ type: 'row', text: cells.filter(Boolean).join('  |  ') })
      continue
    }
    if (line.startsWith('>')) {
      flush()
      blocks.push({ type: 'quote', text: stripInline(line.replace(/^>\s?/, '')) })
      continue
    }
    if (/^(-{3,}|\*{3,})$/.test(line)) {
      flush()
      continue
    }
    paragraph.push(line)
  }
  flush()
  return blocks
}

function wrap(text, font, size, width) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) <= width) {
      current = candidate
      continue
    }
    if (current) lines.push(current)
    current = word
  }
  if (current) lines.push(current)
  return lines.length ? lines : ['']
}

const STYLES = {
  h1: { size: 18, gapBefore: 24, gapAfter: 12, color: INK, upper: true },
  h2: { size: 12, gapBefore: 20, gapAfter: 8, color: GOLD, upper: true },
  h3: { size: 10.5, gapBefore: 14, gapAfter: 6, color: INK, upper: true },
  h4: { size: 10, gapBefore: 12, gapAfter: 4, color: MUTED, upper: true },
  p: { size: 10, gapBefore: 0, gapAfter: 9, color: INK },
  li: { size: 10, gapBefore: 0, gapAfter: 5, color: INK, indent: 14, bullet: true },
  row: { size: 9, gapBefore: 0, gapAfter: 5, color: MUTED },
  quote: { size: 10, gapBefore: 0, gapAfter: 9, color: MUTED, indent: 14 },
}

async function renderPdf({ title, subtitle, meta, blocks, footer }) {
  const pdf = await PDFDocument.create()
  const body = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)

  let page = pdf.addPage([PAGE.width, PAGE.height])
  let cursor = PAGE.height - MARGIN
  const contentWidth = PAGE.width - MARGIN * 2

  const newPage = () => {
    page = pdf.addPage([PAGE.width, PAGE.height])
    cursor = PAGE.height - MARGIN
  }

  const draw = (text, { size, color, indent = 0, font = body }) => {
    const width = contentWidth - indent
    for (const line of wrap(text, font, size, width)) {
      if (cursor < MARGIN + size * 2) newPage()
      page.drawText(line, { x: MARGIN + indent, y: cursor, size, font, color })
      cursor -= size * 1.45
    }
  }

  page.drawText('EXFCT', { x: MARGIN, y: cursor, size: 10, font: bold, color: GOLD })
  cursor -= 28
  draw(title.toUpperCase(), { size: 20, color: INK, font: bold })
  if (subtitle) {
    cursor -= 6
    draw(subtitle, { size: 11, color: MUTED })
  }
  if (meta) {
    cursor -= 6
    draw(meta.toUpperCase(), { size: 8, color: MUTED })
  }
  cursor -= 10
  page.drawLine({
    start: { x: MARGIN, y: cursor },
    end: { x: PAGE.width - MARGIN, y: cursor },
    thickness: 1,
    color: GOLD,
  })
  cursor -= 24

  for (const block of blocks) {
    const style = STYLES[block.type] ?? STYLES.p
    if (!block.text) continue
    cursor -= style.gapBefore ?? 0
    if (cursor < MARGIN + 60) newPage()
    const text = style.upper ? block.text.toUpperCase() : block.text
    draw(style.bullet ? `- ${text}` : text, {
      size: style.size,
      color: style.color,
      indent: style.indent ?? 0,
      font: style.upper ? bold : body,
    })
    cursor -= style.gapAfter ?? 0
  }

  const pages = pdf.getPages()
  pages.forEach((current, index) => {
    current.drawText(`${footer}  |  ${index + 1} / ${pages.length}`, {
      x: MARGIN,
      y: MARGIN / 2,
      size: 7,
      font: body,
      color: MUTED,
    })
  })

  return pdf.save()
}

function readAll(dir) {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const parsed = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
      return { slug: file.replace(/\.md$/, ''), data: parsed.data, content: parsed.content }
    })
}

function asDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return typeof value === 'string' ? value : ''
}

async function main() {
  let written = 0

  const targets = [
    {
      dir: path.join(CONTENT, 'whitepapers'),
      out: path.join(OUT, 'whitepapers'),
      footer: 'EXFCT WHITEPAPER',
      lead: (doc) => (typeof doc.data.abstract === 'string' ? `## Abstract\n\n${doc.data.abstract}\n\n` : ''),
    },
    {
      dir: path.join(CONTENT, 'webinars'),
      out: path.join(OUT, 'webinars'),
      footer: 'EXFCT WEBINAR SLIDES',
      lead: () => '',
    },
  ]

  for (const target of targets) {
    const docs = readAll(target.dir)
    if (docs.length === 0) continue
    fs.mkdirSync(target.out, { recursive: true })
    for (const doc of docs) {
      const bytes = await renderPdf({
        title: String(doc.data.title ?? doc.slug),
        subtitle: String(doc.data.subtitle ?? ''),
        meta: [asDate(doc.data.published) || asDate(doc.data.date), doc.data.presenter]
          .filter(Boolean)
          .join('  -  '),
        blocks: toBlocks(target.lead(doc) + doc.content),
        footer: target.footer,
      })
      fs.writeFileSync(path.join(target.out, `${doc.slug}.pdf`), bytes)
      written += 1
    }
  }

  console.log(`build-pdfs: wrote ${written} PDF${written === 1 ? '' : 's'} to public/downloads`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
