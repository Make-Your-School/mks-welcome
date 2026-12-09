// compare the text of all parts with the old materialkoffer on makeyourschool.de
// (WordPress REST API, post type `cpt_material`).
// only the text of the description is compared - images, markup and code (examples) are ignored.
//
// run with
// mks-welcome $ yarn diff:old-site
// options:
//   --report <file>   write the result as markdown (the diff blocks are collapsed)
//   --part <name>     only compare parts whose folder name contains <name>
//
// needs network access and the `diff` command.

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

const { values: args } = parseArgs({
    options: { report: { type: 'string' }, part: { type: 'string' } },
})

const API = 'https://makeyourschool.de/wp-json/wp/v2/cpt_material'
const md = new MarkdownIt({ html: true })

const NAMED = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    shy: '',
    hellip: '…',
    ndash: '–',
    mdash: '—',
}
function decodeEntities(text) {
    return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
        if (name[0] === '#') {
            const code =
                name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : +name.slice(1)
            return code === 0xad ? '' : String.fromCodePoint(code)
        }
        return NAMED[name.toLowerCase()] ?? whole
    })
}

// html -> one line per block, whitespace and typographic differences normalised
function htmlToLines(html) {
    html = html.replace(/<(script|style|pre)[\s\S]*?<\/\1>/gi, '\n')
    html = html.replace(/<\/(p|li|h[1-6]|div|tr|ul|ol|blockquote|figure)>|<br\s*\/?>/gi, '\n')
    const text = decodeEntities(html.replace(/<[^>]*>/g, ''))
    return text
        .replace(/[‘’]/g, "'")
        .replace(/[“”„]/g, '"')
        .split('\n')
        .flatMap((line) =>
            line
                .replace(/\s+/g, ' ')
                .trim()
                .split(/(?<=[.!?:]) (?=[A-ZÄÖÜ])/),
        )
        .filter(Boolean)
}

// the old site only has the description, the readme has tutorial, examples and links as well
function descriptionOf(markdown) {
    const match = markdown.match(/^##\s+Beschreibung\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m)
    return match ? match[1] : markdown
}

// WordPress double-encodes the soft hyphens (`&amp;shy;`) in the titles
const cleanTitle = (title) => decodeEntities(htmlToLines(title).join(' ')).replace(/\u00ad/g, '')
const normTitle = (title) => cleanTitle(title).toLowerCase()

async function fetchOld() {
    const items = []
    for (let page = 1; ; page++) {
        const response = await fetch(
            `${API}?per_page=100&page=${page}&_fields=id,title,content,link`,
        )
        if (response.status === 400) break // page after the last one
        if (!response.ok) throw new Error(`${API}: HTTP ${response.status}`)
        const chunk = await response.json()
        items.push(...chunk)
        if (chunk.length < 100) break
    }
    return items
}

function unifiedDiff(oldLines, newLines) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'diff-old-site-'))
    try {
        fs.writeFileSync(path.join(dir, 'old'), oldLines.join('\n') + '\n')
        fs.writeFileSync(path.join(dir, 'new'), newLines.join('\n') + '\n')
        const result = spawnSync(
            'diff',
            [
                '-u',
                '--label',
                'old site',
                '--label',
                'repo',
                path.join(dir, 'old'),
                path.join(dir, 'new'),
            ],
            { encoding: 'utf8' },
        )
        if (result.error) throw result.error
        return result.stdout
    } finally {
        fs.rmSync(dir, { recursive: true })
    }
}

const old = new Map()
for (const item of await fetchOld()) old.set(normTitle(item.title.rendered), item)

const changed = []
const onlyInRepo = []
let same = 0
for (const name of fs.readdirSync('public/mks/parts').sort()) {
    if (args.part && !name.includes(args.part)) continue
    const file = path.join('public/mks/parts', name, 'readme.md')
    if (!fs.existsSync(file)) continue
    const { data, content } = matter(fs.readFileSync(file, 'utf8'))
    const key = normTitle(String(data.title ?? ''))
    const item = old.get(key)
    if (!item) {
        onlyInRepo.push(name)
        continue
    }
    old.delete(key)
    const diff = unifiedDiff(
        htmlToLines(item.content.rendered),
        htmlToLines(md.render(descriptionOf(content))),
    )
    if (diff) changed.push({ name, link: item.link, diff })
    else same++
}
const onlyOnSite = args.part
    ? []
    : [...old.values()].map((item) => ({
          title: cleanTitle(item.title.rendered),
          link: item.link,
      }))

console.log(
    `${same} parts unchanged, ${changed.length} changed, ` +
        `${onlyInRepo.length} only in the repo, ${onlyOnSite.length} only on the old site`,
)
for (const { name, link, diff } of changed) console.log(`\n=== ${name}  (${link})\n${diff}`)
if (onlyInRepo.length)
    console.log(`\nonly in the repo (new parts or renamed):\n  ${onlyInRepo.join('\n  ')}`)
if (onlyOnSite.length)
    console.log(
        `\nonly on the old site (removed or renamed):\n${onlyOnSite.map((i) => `  ${i.title}  ${i.link}`).join('\n')}`,
    )

if (args.report) {
    const out = [`${same} parts unchanged, ${changed.length} changed.\n`]
    for (const { name, link, diff } of changed) {
        out.push(
            `<details><summary>${name} (<a href="${link}">old site</a>)</summary>\n\n\`\`\`diff\n${diff}\`\`\`\n\n</details>\n`,
        )
    }
    if (onlyInRepo.length)
        out.push(`**Only in the repo:**\n\n${onlyInRepo.map((n) => `- ${n}`).join('\n')}\n`)
    if (onlyOnSite.length)
        out.push(
            `**Only on the old site:**\n\n${onlyOnSite.map((i) => `- [${i.title}](${i.link})`).join('\n')}\n`,
        )
    // empty if there is no difference (the CI closes its issue then)
    const differences = changed.length || onlyInRepo.length || onlyOnSite.length
    fs.writeFileSync(args.report, differences ? out.join('\n') : '')
}
