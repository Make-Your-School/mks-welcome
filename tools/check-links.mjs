// check that all links to parts and topics in the content point to something that exists.
// run with
// mks-welcome $ yarn check:links
// with `--report <file>` the result is also written as markdown (used by the CI).
// the report is empty if nothing is broken.

import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import MarkdownIt from 'markdown-it'

import { toInternalPath } from '../src/components/markdown-it-plugins/markdown-it-plugin-internal-links.js'

const { values: args } = parseArgs({ options: { report: { type: 'string' } } })

const md = new MarkdownIt({ html: true })

// all link targets of a markdown file - links in code blocks are not included
function findLinks(source) {
    const links = []
    const walk = (tokens, line) => {
        for (const token of tokens) {
            const tokenLine = token.map ? token.map[0] + 1 : line
            if (token.type === 'link_open') {
                links.push({ href: token.attrGet('href'), line: tokenLine })
            } else if (token.type === 'html_inline' || token.type === 'html_block') {
                for (const match of token.content.matchAll(/<a\s[^>]*href=["']([^"']*)["']/g)) {
                    links.push({ href: match[1], line: tokenLine })
                }
            }
            if (token.children) walk(token.children, tokenLine)
        }
    }
    walk(md.parse(source, {}), 1)
    return links
}

// returns the file that has to exist for this router path
function targetFile(routerPath) {
    const [section, name, ...rest] = decodeURIComponent(routerPath.split(/[?#]/)[0])
        .split('/')
        .filter(Boolean)
    if (!name) return null
    const folder = { part: 'parts', topics: 'topics' }[section]
    if (!folder) return null
    return path.join('public/mks', folder, name, ...(rest.length ? rest : ['readme.md']))
}

let checked = 0
const broken = []
for (const file of fs.globSync('public/**/*.md').sort()) {
    // front matter is kept, so that the line numbers stay correct
    for (const { href, line } of findLinks(fs.readFileSync(file, 'utf8'))) {
        const routerPath = toInternalPath(href)
        const target = routerPath && targetFile(routerPath)
        if (!target) continue
        checked++
        if (!fs.existsSync(target)) {
            broken.push({ file, line, href, target })
        }
    }
}

console.log(`checked ${checked} links to parts and topics: ${broken.length} broken`)
if (broken.length) {
    for (const { file, line, href, target } of broken) {
        console.log(`${file}:${line}  ${href}  (missing: ${target})`)
    }
    process.exitCode = 1
}

if (args.report) {
    const items = broken.map(
        ({ file, line, href, target }) =>
            `- \`${file}\` line ${line}: \`${href}\` (missing: \`${target}\`)`,
    )
    fs.writeFileSync(args.report, items.map((item) => item + '\n').join(''))
}
