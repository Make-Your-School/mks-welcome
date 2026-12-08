// report the examples that still need work:
// - missing: active parts without an example, or with a placeholder only
// - without readme.md
// - not yet tested with the hardware (marked in their readme.md, see docu/beispiele.md)
// run with
// mks-welcome $ yarn check:examples
// with `--report <file>` the result is also written as markdown (used by the CI).
// the report is empty if there is nothing to do.

import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'

import { getsubmodules } from '../getsubmodules.js'
// the same loader as the website uses - so we report what the visitors see.
import { loadExamplesFolder } from '../src/components/markdown-it-plugins/markdown-it-plugin-include-examples.js'

const { values: args } = parseArgs({ options: { report: { type: 'string' } } })

const topicsPath = 'public/mks/topics'
const placeholder = /Noch nicht vorhanden/i
// > **Hinweis:** dieses Beispiel wurde noch nicht mit ... getestet.
const untested = /\*\*Hinweis:\*\*[^\n]*noch nicht[^\n]*getestet/i

const result = { missing: [], noReadme: [], untested: [] }

function checkFolder(folder, name, url, expectExample) {
    const examplesPath = path.join(folder, 'examples')
    const examples = fs.existsSync(examplesPath)
        ? Object.entries(loadExamplesFolder(`${examplesPath}/`, name))
        : []
    if (examples.length === 0 && expectExample) {
        result.missing.push(`[${name}](${url}) - no example`)
    }
    for (const [exampleName, example] of examples) {
        const files = Object.values(example.files)
        const dir = example.example_path
        // parts have their own repository, topics are folders inside of mks-welcome
        const exampleUrl = example.example_url.replace(
            /\/examples\/[^/]*$/,
            `/examples/${exampleName}`,
        )
        const entry = `[${name} - ${exampleName}](${exampleUrl})`

        const isPlaceholder = files.some(
            (file) =>
                ['ino', 'py'].includes(file.file_ext) &&
                placeholder.test(fs.readFileSync(file.file_path, 'utf8')),
        )
        if (isPlaceholder) {
            result.missing.push(`${entry} - placeholder`)
            continue
        }

        const readme = files.find((file) => file.file_name.toLowerCase() === 'readme.md')
        if (!readme) {
            result.noReadme.push(entry)
        } else if (untested.test(fs.readFileSync(path.join(dir, readme.file_name), 'utf8'))) {
            result.untested.push(entry)
        }
    }
}

// parts - only the active ones
for (const submodule of Object.values(getsubmodules())) {
    const readme = fs.readFileSync(path.join(submodule.path, 'readme.md'), 'utf8')
    if (/^status:\s*['"]active['"]/m.test(readme)) {
        checkFolder(submodule.path, path.basename(submodule.path), submodule.urlWeb, true)
    }
}
// topics - they do not need to have examples
const topicsUrl = `https://github.com/Make-Your-School/mks-welcome/tree/main/${topicsPath}`
for (const topic of fs.readdirSync(topicsPath, { withFileTypes: true })) {
    if (topic.isDirectory()) {
        checkFolder(
            path.join(topicsPath, topic.name),
            topic.name,
            `${topicsUrl}/${topic.name}`,
            false,
        )
    }
}

const sections = [
    ['missing', 'Missing examples'],
    ['noReadme', 'Examples without readme.md'],
    ['untested', 'Examples not yet tested with the hardware'],
]
const report = sections
    .filter(([key]) => result[key].length > 0)
    .map(([key, title]) => {
        const lines = result[key].sort((a, b) => a.localeCompare(b)).map((line) => `- ${line}`)
        return `### ${title} (${lines.length})\n\n${lines.join('\n')}\n`
    })
    .join('\n')

console.log(report || 'All examples are complete.')
if (args.report) {
    fs.writeFileSync(args.report, report)
}
