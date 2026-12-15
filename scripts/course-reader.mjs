import { marked } from 'marked'
import { readFile, readdir } from 'node:fs/promises'
import { basename, relative, resolve } from 'node:path'
import { extractTitle, sectionForRoute } from './content-utils.mjs'
import { articleDigest } from './audit-teaching-reviews.mjs'

const clean = text => text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
const join = parts => parts.map(part => part.trim()).filter(Boolean).join('\n\n') + '\n'

// Move whole sections only. Never treat sample output, a quoted heading, or
// an embedded README in a fence as a cut point.
function sections(source, level) {
  const raw = clean(source)
  const tokens = marked.lexer(raw)
  if (tokens.map(t => t.raw).join('') !== raw) throw Error('Markdown 无法无损拆分')
  const groups = [{ name: '', raw: '' }]
  for (const token of tokens) {
    if (token.type === 'heading' && token.depth === level) {
      groups.push({ name: token.text, raw: '' })
    }
    groups.at(-1).raw += token.raw
  }
  return groups
}

export function parseClinic(source) {
  const [prefix, start, interview, extra] = sections(source, 2)
  if (prefix.raw.trim() || !start?.name.startsWith('第一课：') ||
      !interview?.name.startsWith('模拟面试：') || extra) throw Error('需要独立的第一课和模拟面试')
  const [intro, ...questions] = sections(interview.raw, 3)
  if (questions.length < 3) throw Error('模拟面试不足三题')
  for (const q of questions) {
    q.answer = q.raw.slice(q.raw.indexOf('\n') + 1).trim()
    if (!q.name.endsWith('？') || !/^\*\*参考答案\*\*[^]*?\*\*追问\*\*[^]*?？[^\n]+/u.test(q.answer)) {
      throw Error('缺少明确问题、答案或已解答的追问：' + q.name)
    }
  }
  return { start: start.raw, interview: interview.raw, intro: intro.raw, questions }
}

function answerKey(questions, level) {
  return questions.map(q => join([
    '#'.repeat(level) + ' ' + q.name,
    '<details>\n<summary>查看参考答案与追问</summary>',
    q.answer, '</details>'
  ]))
}

export function composeLesson(original, clinic, workshop = '') {
  const [opening, ...parts] = sections(original, 2)
  const gate = parts.findIndex(s => s.name.includes('独立通关'))
  if (gate < 1 || !parts.slice(gate + 1).some(s => /证据|作品集/.test(s.name))) {
    throw Error('无法定位通关和学习证据')
  }
  const closing = parts.splice(gate)
  const beginner = [], lessons = [], advanced = [], oral = []
  for (const section of parts) {
    if (/^(场景开场|一句话|小白|(?:建议)?学习路线$)/.test(section.name)) beginner.push(section)
    else if (/^(进阶层[一二三四五六七八九十]+：|进阶故障实验：)/.test(section.name) &&
             parts.some(s => s.name.startsWith('进阶层一：'))) advanced.push(section)
    else if (/^(面试题|面试怎么讲|学习检查清单)$/.test(section.name)) oral.push(section)
    else lessons.push(section)
  }
  // Keep the prerequisites, warnings and lab setup together. In the front-end
  // series, move the entire advanced unit immediately after the hands-on pair.
  const lastLab = lessons.findLastIndex(s => /^(基础实验|故障实验)/.test(s.name))
  if (advanced.length && lastLab < 0) throw Error('进阶课之前找不到基础实验')
  lessons.splice(lastLab + 1, 0, ...advanced)
  const firstLine = opening.raw.indexOf('\n')
  if (firstLine < 0 || !opening.raw.startsWith('# ')) throw Error('缺少课程标题')
  return join([opening.raw.slice(0, firstLine), clinic.start, opening.raw.slice(firstLine),
    ...[...beginner, ...lessons].map(s => s.raw), workshop, ...oral.map(s => s.raw),
    clinic.intro, ...answerKey(clinic.questions, 3), ...closing.map(s => s.raw)])
}

// The reviewed base stays identifiable. Errata belong to the current teaching
// edition only: fail closed if any passage has moved, changed or duplicated.
export function applyErrata(original, raw, id) {
  const entries = JSON.parse(raw)
  if (!Array.isArray(entries) || !entries.length) throw Error('勘误表为空：' + id)
  return entries.reduce((source, { from, to, matches }) => {
    if (typeof from !== 'string' || !from.trim() || typeof to !== 'string' ||
        !to.trim() || from === to || !Number.isInteger(matches) || matches < 1 ||
        source.split(from).length - 1 !== matches) throw Error('勘误定位失败：' + id + ' / ' + from)
    return source.replaceAll(from, () => to)
  }, clean(original))
}

export async function readCourses(files) {
  const directory = resolve('docs/clinics')
  const corrections = resolve(directory, 'errata')
  const edits = new Set((await readdir(corrections)).filter(f => f.endsWith('.json')))
  const remaining = new Set((await readdir(directory)).filter(f => f.endsWith('.md')))
  const workshops = new Set((await readdir(resolve('docs/workshops'))).filter(f => f.endsWith('.md')))
  const courses = await Promise.all(files.map(async file => {
    const id = basename(file)
    if (!remaining.delete(id)) throw Error('找不到唯一的配套讲义：' + file)
    const [original, supplement] = await Promise.all([readFile(file, 'utf8'), readFile(resolve(directory, id), 'utf8')])
    try {
      const clinic = parseClinic(supplement)
      const correctionId = basename(id, '.md') + '.json'
      const errata = edits.delete(correctionId) ? await readFile(resolve(corrections, correctionId), 'utf8') : ''
      const updated = errata ? applyErrata(original, errata, id) : original
      const workshop = workshops.delete(id) ? clean(await readFile(resolve('docs/workshops', id), 'utf8')) : ''
      if (workshop && (!workshop.startsWith('## 实战工作坊：') || marked.lexer(workshop).some(t => t.depth === 1))) {
        throw Error('工作坊标题或层级错误')
      }
      const path = relative(resolve('docs/tech-stack'), file).replaceAll('\\', '/')
      return { file, path, id, clinic, original, supplement, workshop, errata, title: extractTitle(original),
        raw: composeLesson(updated, clinic, workshop) }
    } catch (error) {
      throw Error(id + '：' + error.message)
    }
  }))
  if (remaining.size) throw Error('讲义没有匹配的技术栈：' + [...remaining].join(', '))
  if (workshops.size) throw Error('工作坊没有匹配的技术栈：' + [...workshops].join(', '))
  if (edits.size) throw Error('勘误没有对应原教材：' + [...edits].join(', '))
  return courses
}

export function interviewBook(courses) {
  const groups = new Map()
  const questions = new Set()
  for (const { path, title, clinic, workshop } of courses) {
    const group = sectionForRoute('/tech-stack/' + path)
    if (!groups.has(group)) groups.set(group, [])
    for (const q of clinic.questions) {
      if (questions.has(q.name)) throw Error('跨课程重复面试题：' + q.name)
      questions.add(q.name)
    }
    const course = '../tech-stack/' + path
    const practice = workshop
      ? '[动手重现实验](' + course + '#workshop) · [进入项目答辩](' + course + '#workshop-interview)'
      : ''
    groups.get(group).push(join([
      '### ' + title.replace(/(?: 技术栈)?深讲$/, ''),
      '[回到课程](' + course + ') · ' + clinic.intro.replace(/^## 模拟面试：/, '').trim(),
      ...(practice ? [practice] : []),
      '<details>\n<summary>情境与纸笔推演</summary>',
      clinic.start.replace(/^## 第一课：(.+)\n/, '**$1**\n'), '</details>',
      ...answerKey(clinic.questions, 4)
    ]))
  }
  return join([
    '# 技术栈模拟面试题与答案',
    '这里有 ' + courses.length + ' 门课、' + questions.size + ' 道主问题，每题另附追问和解答。题目按技术分类，来自教学场景，不是企业真题或个人履历。',
    '第一次练，选你做过实验的一门课，用半分钟说结论，再画出请求或数据经过的地方。第二次练，让同伴只读追问，给自己三分钟，指出一条会推翻你判断的证据。答不出时点“回到课程”，用新输入重做实验。',
    '比如“告警少了九成”该不该庆祝？若收到一千条原始事件、合并后通知一百次，还要核对重大事件有没有漏掉。若原始事件本身从一千降到一百，先查采集有没有中断。面试时把这两种可能分开，再说用哪份记录判断，才算解释了数字。',
    '复盘时给每题写下：我的原答、漏掉的条件、能验证的证据、换条件后的新答案。请把纸面练习说成练习，不要把参考答案当作做过的生产项目。',
    ...[...groups].sort(([a], [b]) => (a === '基础工具' ? -1 : b === '基础工具' ? 1 : a.localeCompare(b, 'zh-CN')))
      .flatMap(([group, entries]) => ['## ' + group, ...entries])
  ])
}

export function supplementReview(courses, { date, items }) {
  const pending = new Set(Object.keys(items))
  const get = (key, raw) => {
    const record = items[key]
    if (!pending.delete(key) || !record?.reviewer || !record.evidence?.trim() ||
        articleDigest(raw) !== record.sha256) {
      throw Error('配套内容未复核或已变更，请重新交叉核对：' + key)
    }
    return record.reviewer + '：' + record.evidence.replaceAll('|', '\\|')
  }
  const lines = courses.map(c => {
    const workshop = c.workshop ? get('workshops/' + c.id, c.workshop) : '—'
    const errata = c.errata ? get('errata/' + basename(c.id, '.md') + '.json', c.errata) : '—'
    return `| [${c.title}](./${c.path}) | ${get('clinics/' + c.id, c.supplement)} | ${workshop} | ${errata} |`
  })
  if (pending.size) throw Error('存在无对应内容的审校记录：' + [...pending].join(', '))
  return join([
    '# 第一课、面试题与工作坊复核记录',
    date + ' · 这里记录 ' + courses.length + ' 门课各部分的核对方式。**本轮由作者独立处理，新增或修改部分均为作者自评，未交叉审校。** 以表格各列为准；此前的组名表示当时的 AI 审校角色，不是专家认证。旧版结论不覆盖新讲义、勘误或网页阅读顺序。每个文件按内容摘要核验，改稿需重新复核。',
    '纸笔推演检查题设、计算和追问；工作坊列注明本地运行范围。横线表示这门课没有新增长篇工作坊。原教材的八项审读见[原教材评测](./teaching-review.md)，网站合并后的[篇幅进度](./teaching-coverage.md)另列。三者均不代表读者通过考试或真实产品验收。',
    ['| 课程 | 第一课和模拟面试 | 实战工作坊 | 阅读版勘误 |', '|---|---|---|---|', ...lines].join('\n')
  ])
}
