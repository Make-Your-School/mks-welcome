// list the content changes since the last release (the latest git tag):
// - the text (readme.md) of changed, new and removed parts
// - the files of changed examples (names only)
// - changed topics
// run with
// mks-welcome $ yarn diff:release
// options:
//   --since <ref>     compare with this tag/commit instead of the latest tag
//   --report <file>   also write the result as markdown (used by the CI).
//                     the report is empty if nothing changed.
//
// needs the full git history - also of the submodules (`git fetch --unshallow`).

import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { parseArgs } from 'node:util'

const { values: args } = parseArgs({
    options: { report: { type: 'string' }, since: { type: 'string' } },
})

function git(cwd, ...gitArgs) {
    const result = spawnSync('git', gitArgs, {
        cwd,
        encoding: 'utf8',
        maxBuffer: 256 * 1024 * 1024,
    })
    if (result.status !== 0)
        throw new Error(`git ${gitArgs.join(' ')} (in ${cwd}): ${result.stderr.trim()}`)
    return result.stdout
}

const base = args.since ?? git('.', 'describe', '--tags', '--abbrev=0').trim()
const zero = /^0+$/

const parts = [] // { name, status, text, examples, note }
const topics = [] // { file, diff }

// parts are submodules: the entries with mode 160000 that changed
const raw = git('.', 'diff', '--raw', '--no-abbrev', base, 'HEAD', '--', 'public/mks/parts')
for (const line of raw.split('\n').filter(Boolean)) {
    const [info, folder] = line.split('\t')
    const [, , oldSha, newSha] = info.split(' ')
    const name = folder.split('/').pop()
    if (zero.test(oldSha)) {
        parts.push({ name, status: 'new' })
    } else if (zero.test(newSha)) {
        parts.push({ name, status: 'removed' })
    } else {
        try {
            const diffOf = (...paths) => git(folder, 'diff', '-U1', oldSha, newSha, '--', ...paths)
            const text = diffOf('readme.md')
            const examples = git(
                folder,
                'diff',
                '--name-status',
                oldSha,
                newSha,
                '--',
                'examples',
            ).trim()
            if (text || examples) parts.push({ name, status: 'changed', text, examples })
        } catch (error) {
            parts.push({
                name,
                status: 'changed',
                note: `could not compare (${error.message.split('\n')[0]})`,
            })
        }
    }
}

const topicDiff = git('.', 'diff', '-U1', base, 'HEAD', '--', 'public/mks/topics/*.md')
if (topicDiff) topics.push({ diff: topicDiff })

// without the git header lines, and shortened - the issue body has a size limit
const maxDiffLines = 40
function shorten(diff) {
    const lines = diff.split('\n').filter((line) => !/^(diff --git|index |--- |\+\+\+ )/.test(line))
    if (lines.length <= maxDiffLines) return lines.join('\n')
    const more = lines.length - maxDiffLines
    return `${lines.slice(0, maxDiffLines).join('\n')}\n... (${more} more lines, see \`git diff\`)`
}

// the fenced blocks are written so that the content cannot end them (longer fence)
const fence = (lang, content) => {
    const ticks = '`'.repeat(
        Math.max(3, ...[...content.matchAll(/`+/g)].map((m) => m[0].length + 1)),
    )
    return `${ticks}${lang}\n${content.trimEnd()}\n${ticks}`
}

const out = []
for (const part of parts) {
    const label = { new: 'new part', removed: 'removed part', changed: 'changed' }[part.status]
    const body = []
    if (part.note) body.push(part.note)
    if (part.text) body.push(fence('diff', shorten(part.text)))
    if (part.examples) body.push('Examples:\n\n' + fence('', part.examples))
    out.push(
        body.length
            ? `<details><summary>${part.name} - ${label}</summary>\n\n${body.join('\n\n')}\n\n</details>\n`
            : `- ${part.name} - ${label}\n`,
    )
}
if (topics.length) {
    out.push(
        `<details><summary>topics - changed</summary>\n\n${fence('diff', shorten(topics[0].diff))}\n\n</details>\n`,
    )
}

console.log(`changes since ${base}: ${parts.length} parts${topics.length ? ', topics' : ''}`)
for (const part of parts) console.log(`  ${part.status.padEnd(8)} ${part.name}`)

if (args.report) {
    fs.writeFileSync(
        args.report,
        out.length ? `Changes since \`${base}\`:\n\n${out.join('\n')}` : '',
    )
}
