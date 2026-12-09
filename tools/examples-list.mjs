// the example sketches that are shown on the website.
// used by compile-examples.mjs and build-library.mjs - so both work with the same set.

import fs from 'node:fs'
import path from 'node:path'

// the same loader as the website uses - so we use what the visitors see.
import { loadExamplesFolder } from '../src/components/markdown-it-plugins/markdown-it-plugin-include-examples.js'

/**
 * @param {string} filter only sketches with this text in their path
 * @returns {{dir: string, base: string, name: string}[]}
 *   dir: folder of the sketch, base: `public/mks/parts` or `public/mks/topics`,
 *   name: folder of the part or topic
 */
export function findSketches(filter = '') {
    const sketches = []
    for (const base of ['public/mks/parts', 'public/mks/topics']) {
        for (const name of fs.readdirSync(base)) {
            const examplesPath = path.join(base, name, 'examples')
            if (!fs.existsSync(examplesPath)) continue
            for (const example of Object.values(loadExamplesFolder(`${examplesPath}/`, name))) {
                const dir = example.example_path
                const sketch = path.join(dir, `${path.basename(dir)}.ino`)
                if (!fs.existsSync(sketch) || !dir.includes(filter)) continue
                if (/Noch nicht vorhanden/.test(fs.readFileSync(sketch, 'utf8'))) continue
                sketches.push({ dir, base, name })
            }
        }
    }
    return sketches.sort((a, b) => a.dir.localeCompare(b.dir))
}
