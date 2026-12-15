import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { marked } from 'marked'
import { describe, expect, it } from 'vitest'
import { applyErrata, composeLesson, parseClinic, supplementReview } from '../scripts/course-reader.mjs'
import { articleDigest } from '../scripts/audit-teaching-reviews.mjs'
import { docs, loadDocByRoute } from './content'
import { renderMarkdown } from './markdown'

const courses = docs.filter(d => /^\/tech-stack\/[^/]+\/[^/]+$/.test(d.route))
const code = raw => marked.lexer(raw).filter(t => t.type === 'code').map(t => t.text).sort()

describe('课程和面试题使用同一份讲义', () => {
  it('keeps amendments exact, literal, and tied to a specific base passage', () => {
    const rules = JSON.stringify([{ from: 'old', to: 'cost $&', matches: 1 }])
    expect(applyErrata('old\r\n', rules, 'test')).toBe('cost $&\n')
    for (const base of ['none', 'old old']) {
      expect(() => applyErrata(base, rules, 'test')).toThrow(/勘误定位失败/)
    }
  })

  it('publishes the corrections in the page, not only the review ledger', async () => {
    const loki = await loadDocByRoute('/tech-stack/observability/loki')
    const vm = await loadDocByRoute('/tech-stack/observability/victoriametrics')
    expect(loki.raw).toContain("'-config.file=loki-local.yaml'")
    expect(loki.raw).not.toContain('http://loki:3100')
    const tables = marked.lexer(loki.raw).filter(t => t.type === 'table')
    expect(tables.some(t => t.rows.some(r => r[0].text.includes('|= "ERROR"') && r[1].text === '包含字符串'))).toBe(true)
    expect(vm.raw).toContain('不能再减一次')
    expect(vm.raw).toContain('docker context show')
    const evidence = await loadDocByRoute('/tech-stack/clinic-review')
    expect(evidence.raw).toContain('作者自评，未交叉审校')
  })

  it('keeps pipelines, regex alternatives and literal separators inside their cells', async () => {
    const examples = {
      'cloud-native/docker': ['HEALTHCHECK CMD curl -f localhost:8000/health || exit 1'],
      'foundation/linux': ['sort file | uniq -c', 'cmd | tee out.log', 'cat hosts | xargs -I{} ping -c1 {}'],
      'foundation/markdown': ['|', '| 字段 | 含义 |', '|---|'],
      'foundation/shell-powershell': ['ps aux | grep nginx', '"ok" | Set-Content report.txt -Encoding UTF8',
        "ps aux --sort=-pcpu | sed -n '1,11p'", 'Get-Process | Sort-Object CPU -Descending'],
      'frontend/javascript': ['||'],
      'observability/alertmanager': ['severity=~"warning|critical"', 'env!~"dev|test"'],
    }
    for (const [path, expected] of Object.entries(examples)) {
      const { raw, route } = await loadDocByRoute('/tech-stack/' + path)
      const doc = new DOMParser().parseFromString(await renderMarkdown(raw, route), 'text/html')
      const actual = Array.from(doc.querySelectorAll('td code'), el => el.textContent)
      expect(actual, path).toEqual(expect.arrayContaining(expected))
    }
  })

  it('keeps every original fenced example, with the interview before the final task', async () => {
    expect(courses.length).toBeGreaterThanOrEqual(115)
    const search = new Map(JSON.parse(readFileSync('public/search-index.json', 'utf8')).map(d => [d.route, d.text]))
    for (const doc of courses) {
      const base = readFileSync(doc.path.slice(3), 'utf8')
      const { raw } = await loadDocByRoute(doc.route)
      const clinic = parseClinic(readFileSync('docs/clinics/' + basename(doc.path), 'utf8'))
      const plain = composeLesson(base, clinic)
      expect(code(plain), doc.route).toEqual(code(base))
      expect(raw.split('\n')[2], doc.route).toMatch(/^## 第一课：/)
      const tokens = marked.lexer(raw)
      // GFM silently truncates surplus cells, even around inline code. Check before padding/truncation.
      marked.walkTokens(tokens, token => {
        if (token.type !== 'table') return
        for (const line of token.raw.trimEnd().split('\n').slice(2)) {
          const cells = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/)
          expect(cells.length, doc.route + ': ' + line).toBeLessThanOrEqual(token.header.length)
        }
      })
      const sections = tokens.filter(t => t.type === 'heading' && t.depth === 2).map(t => t.text)
      const interview = sections.findIndex(title => title.startsWith('模拟面试：'))
      expect(interview, doc.route).toBeGreaterThan(0)
      expect(sections.findIndex(title => title.includes('独立通关')), doc.route).toBeGreaterThan(interview)
      if (doc.route.startsWith('/tech-stack/frontend/')) {
        expect(raw.indexOf('## 基础实验'), doc.route).toBeLessThan(raw.indexOf('## 进阶故障实验'))
      }
      expect(search.get(doc.route), doc.route).toContain('模拟面试：')
      const html = await renderMarkdown(raw, doc.route)
      const nav = html.match(/<nav aria-label="本页速查"[^>]*>(.*?)<\/nav>/)?.[1]
      if (sections.some(title => title.startsWith('实战工作坊：'))) {
        const practice = html.match(/<h2 [^>]+><span id="workshop-interview">([^<]+)<\/span>/g)
        expect(practice, doc.route).toHaveLength(1)
        expect(html.match(/id="workshop"/g), doc.route).toHaveLength(1)
        expect(nav, doc.route).toContain('项目答辩')
        expect(html.indexOf('id="workshop"')).toBeLessThan(html.indexOf('id="workshop-interview"'))
      }
      for (const title of ['动手练习', '模拟面试', '独立通关']) expect(nav, doc.route).toContain(title)
      for (const [, id] of nav.matchAll(/href="#([^"]+)"/g)) expect(html.includes('id="' + id + '"'), doc.route).toBe(true)
      expect(html.match(/<summary>查看参考答案与追问<\/summary>/g), doc.route).toHaveLength(clinic.questions.length)
    }
  }, 60000)

  it('contains one scenario per course and independently expandable answers', async () => {
    const book = await loadDocByRoute('/interview/tech-stack-practice')
    const html = await renderMarkdown(book.raw, book.route)
    const dom = new DOMParser().parseFromString(html, 'text/html')
    expect(dom.querySelectorAll('h3')).toHaveLength(courses.length)
    const questions = courses.flatMap(doc =>
      parseClinic(readFileSync('docs/clinics/' + basename(doc.path), 'utf8')).questions)
    expect(questions.length).toBeGreaterThanOrEqual(courses.length * 3)
    expect(dom.querySelectorAll('h4')).toHaveLength(questions.length)
    expect(dom.body.textContent).toContain(`${courses.length} 门课、${questions.length} 道主问题`)
    const targets = [...dom.links].filter(a => a.textContent === '回到课程').map(a => a.getAttribute('href'))
    expect(targets.sort()).toEqual(courses.map(c => c.route).sort())
    const links = [...dom.links].map(a => a.getAttribute('href'))
    expect(links.filter(href => href?.endsWith('#workshop')).length).toBeGreaterThanOrEqual(10)
    for (const doc of courses) {
      const { raw } = await loadDocByRoute(doc.route)
      const linked = /^## 实战工作坊：/m.test(raw)
      for (const hash of ['workshop', 'workshop-interview']) {
        expect(links.filter(href => href === doc.route + '#' + hash), doc.route).toHaveLength(linked ? 1 : 0)
      }
    }
    for (const q of dom.querySelectorAll('h4')) {
      const solution = q.nextElementSibling
      expect(solution.tagName).toBe('DETAILS')
      expect(solution.open).toBe(false)
      expect(solution.textContent).toContain('参考答案')
      expect(solution.textContent).toContain('追问')
    }
  }, 15000)

  it('does not silently reuse a review after edits or accept a missing answer', () => {
    const before = readFileSync('docs/clinics/git.md', 'utf8')
    expect(() => parseClinic(before.replace('**追问**', '追问'))).toThrow(/追问/)
    const items = { 'clinics/git.md': { reviewer: '同伴', evidence: '暂存快照', sha256: articleDigest(before) } }
    expect(() => supplementReview([{ id: 'git.md', supplement: before + '变更' }], { items })).toThrow(/交叉核对/)
  })
})
