import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { auditTeaching } from './audit-teaching-depth.mjs'
import { auditTeachingReviews } from './audit-teaching-reviews.mjs'
import { interviewBook, readCourses, supplementReview } from './course-reader.mjs'

import {
  docImportPath,
  excerptFromMarkdown,
  extractTitle,
  normalizeDocPath,
  plainTextFromMarkdown,
  sectionForRoute
} from './content-utils.mjs'

const rootDir = resolve('.')
const docsDir = resolve('docs')
const generatedPath = resolve('src/generated/content-index.ts')
const searchIndexPath = resolve('public/search-index.json')

// Keep the editorial evidence table consistent with the articles in this build.
const courseFiles = (await collectMarkdownFiles(resolve('docs/tech-stack')))
  .filter(file => dirname(file) !== resolve('docs/tech-stack')).sort()
const courses = await readCourses(courseFiles)
const questionCount = courses.reduce((total, course) => total + course.clinic.questions.length, 0)
for (const index of ['README.md', 'docs/interview/README.md']) {
  const summary = (await readFile(resolve(index), 'utf8')).split('\n')
    .find(line => line.includes('tech-stack-practice.md)') && line.includes('道主问题'))
  if (summary?.match(/(\d+) 门课/)?.[1] !== String(courses.length) ||
      summary.match(/(\d+) 道主问题/)?.[1] !== String(questionCount)) {
    throw Error(`${index} 题库介绍应与讲义一致：${courses.length} 门课、${questionCount} 道主问题`)
  }
}
const review = supplementReview(courses, JSON.parse(await readFile(resolve('docs/clinics/reviews.json'), 'utf8')))
await writeFile(resolve('docs/tech-stack/clinic-review.md'), review)
const byFile = new Map(courses.map(course => [course.file, course]))
await mkdir(resolve('src/generated/lessons'), { recursive: true })
await Promise.all(courses.map(c => writeFile(resolve('src/generated/lessons', c.id), c.raw)))
await writeFile(resolve('docs/interview/tech-stack-practice.md'), interviewBook(courses))
await auditTeaching({ write: true, quiet: true, courses })
await auditTeachingReviews({ write: true, quiet: true })
const files = await collectMarkdownFiles(docsDir)

const docs = files
  .filter((file) => !file.includes(`${docsDir}\\superpowers\\`) && !file.includes(`${docsDir}/superpowers/`))
  .map(async (file) => {
    const raw = byFile.get(file)?.raw ?? await readFile(file, 'utf8')
    const path = docImportPath(rootDir, file)
    const route = normalizeDocPath(path)
    const title = extractTitle(raw)
    const excerpt = excerptFromMarkdown(raw, title)

    return {
      path,
      route,
      title,
      section: sectionForRoute(route),
      excerpt,
      text: plainTextFromMarkdown(raw)
    }
  })

const contentIndex = (await Promise.all(docs)).sort((a, b) =>
  a.route.localeCompare(b.route, 'zh-CN')
)

await mkdir(dirname(generatedPath), { recursive: true })
await mkdir(dirname(searchIndexPath), { recursive: true })

await writeFile(
  generatedPath,
  `export const generatedDocs = ${JSON.stringify(
    contentIndex.map(({ path, route, title, section, excerpt }) => ({
      path,
      route,
      title,
      section,
      excerpt
    })),
    null,
    2
  )} as const\n`,
  'utf8'
)

await writeFile(
  searchIndexPath,
  `${JSON.stringify(contentIndex, null, 2)}\n`,
  'utf8'
)

async function collectMarkdownFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = join(dir, entry.name)
      if (entry.isDirectory()) {
        if (['clinics', 'workshops', 'superpowers'].includes(entry.name)) return []
        return collectMarkdownFiles(fullPath)
      }
      return entry.isFile() && entry.name.endsWith('.md') ? [fullPath] : []
    })
  )

  return files.flat()
}
