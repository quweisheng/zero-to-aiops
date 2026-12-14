import { Marked, Renderer, type Token, type Tokens } from 'marked'

import { markdownLinkToRoute } from './content'

export interface MarkdownHeading {
  depth: number
  id: string
  text: string
}

export async function renderMarkdown(raw: string, currentRoute: string): Promise<string> {
  const renderer = new Renderer()
  const createHeadingId = createHeadingIdFactory()
  const shortcuts = new Map<string, string>()
  const course = /^\/tech-stack\/[^/]+\/[^/]+$/.test(currentRoute)
  const book = currentRoute === '/interview/tech-stack-practice'

  renderer.heading = function heading({ tokens, depth }) {
    const text = textFromInlineTokens(tokens)
    const id = createHeadingId(text)
    const content = this.parser.parseInline(tokens)
    let anchor = ''
    if (depth === 2 && (course || book)) {
      const defense = shortcuts.has('实战工作坊') && !shortcuts.has('模拟面试') &&
        !shortcuts.has('项目答辩') && !text.startsWith('模拟面试：') && /答辩|面试/.test(text)
      const label = book ? text
        : /^(入门实验|基础实验|实验一|最小实验|AIOps 入门实验|入门练习|AIOps 入门项目|Chroma 快速实验|可复现基础实验|零基础本机实验)/.test(text) ? '动手练习'
        : text.startsWith('实战工作坊：') ? '实战工作坊'
        : defense ? '项目答辩'
        : text.startsWith('模拟面试：') ? '模拟面试'
        : text.includes('独立通关') ? '独立通关' : ''
      if (label && !shortcuts.has(label)) {
        shortcuts.set(label, id)
        if (course && label === '实战工作坊') anchor = 'workshop'
        if (course && label === '项目答辩') anchor = 'workshop-interview'
      }
    }

    const body = anchor ? `<span id="${anchor}">${content}</span>` : content
    return `<h${depth} id="${escapeHtml(id)}">${body}</h${depth}>`
  }

  renderer.link = function link({ href, title, tokens }) {
    const route = markdownLinkToRoute(href, currentRoute)
    const resolvedHref = route.startsWith('/') && !route.startsWith('//') && href.includes('.md')
      ? import.meta.env.BASE_URL + route.slice(1) : route
    const text = this.parser.parseInline(tokens)
    const titleAttribute = title ? ` title="${escapeHtml(title)}"` : ''
    const externalAttributes = /^https?:\/\//.test(resolvedHref)
      ? ' target="_blank" rel="noreferrer"'
      : ''

    return `<a href="${escapeHtml(resolvedHref)}"${titleAttribute}${externalAttributes}>${text}</a>`
  }

  renderer.table = function table(token) {
    const tableHtml = Renderer.prototype.table.call(this, token)
    return `<div class="markdown-table-scroll" role="region" aria-label="可横向滚动的表格" tabindex="0">${tableHtml}</div>`
  }

  const marked = new Marked({ renderer, gfm: true, breaks: false })
  const html = await marked.parse(stripBom(raw))
  if (!shortcuts.size) return html
  const links = [...shortcuts].map(([label, id]) => `<a href="#${escapeHtml(id)}">${escapeHtml(label)}</a>`)
  return html.replace('</h1>', () =>
    '</h1><nav aria-label="本页速查" class="lesson-links">' + links.join(' · ') + '</nav>')
}

export function extractMarkdownHeadings(raw: string): MarkdownHeading[] {
  const marked = new Marked({ gfm: true, breaks: false })
  const createHeadingId = createHeadingIdFactory()

  return marked
    .lexer(stripBom(raw))
    .filter(isHeadingToken)
    .filter((token) => token.depth >= 2 && token.depth <= 3)
    .map((token) => {
      const text = textFromInlineTokens(token.tokens)

      return {
        depth: token.depth,
        id: createHeadingId(text),
        text
      }
    })
}

function stripBom(value: string): string {
  return value.replace(/^\uFEFF/, '')
}

function createHeadingIdFactory(): (text: string) => string {
  const seen = new Map<string, number>()

  return (text: string) => {
    const base = slugifyHeading(text)
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)

    return count === 0 ? base : `${base}-${count + 1}`
  }
}

function slugifyHeading(text: string): string {
  const slug = text
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[`*_~()[\]{}<>]/g, '')
    .replace(/[^\p{Letter}\p{Number}\s-]+/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

  return slug || 'section'
}

function isHeadingToken(token: Token): token is Tokens.Heading {
  return token.type === 'heading'
}

function textFromInlineTokens(tokens: Token[]): string {
  return tokens
    .map((token) => {
      if ('tokens' in token && Array.isArray(token.tokens)) {
        return textFromInlineTokens(token.tokens)
      }

      if ('text' in token && typeof token.text === 'string') {
        return token.text
      }

      return token.raw ?? ''
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
