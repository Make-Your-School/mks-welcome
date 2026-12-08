// compile all example sketches that are shown on the website.
// run with
// mks-welcome $ yarn check:compile
// mks-welcome $ yarn check:compile GPS      (only examples with `GPS` in their path)
//
// needs the arduino-cli with the cores `arduino:avr` and `arduino:renesas_uno`
// and the libraries used by the examples (see their readme.md).
// - ARDUINO_CLI: path to the arduino-cli, if it is not on your PATH.
// - libraries that are not in the Library Manager (IRLib2) can be placed in
//   `tools/temp/irlib2-libraries/` (ignored by git).
//
// the sketches are copied to a temporary folder, so nothing is written into the repositories.

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

// the same loader as the website uses - so we compile what the visitors see.
import { loadExamplesFolder } from '../src/components/markdown-it-plugins/markdown-it-plugin-include-examples.js'

const run = promisify(execFile)
const cli = process.env.ARDUINO_CLI || 'arduino-cli'
const extraLibraries = 'tools/temp/irlib2-libraries'
const filter = process.argv[2] ?? ''

function findSketches() {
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
                sketches.push(dir)
            }
        }
    }
    return sketches.sort()
}

async function compile(dir, tempDir) {
    const sketchDir = path.join(tempDir, path.basename(dir))
    fs.cpSync(dir, sketchDir, {
        recursive: true,
        filter: (source) => path.basename(source) !== 'build',
    })
    const board = dir.includes('R4_WiFi') ? 'arduino:renesas_uno:unor4wifi' : 'arduino:avr:uno'
    const args = ['compile', '--fqbn', board, '--build-path', path.join(tempDir, 'build')]
    args.push('--export-binaries=false')
    if (fs.existsSync(extraLibraries)) args.push('--libraries', path.resolve(extraLibraries))
    try {
        await run(cli, [...args, sketchDir], { maxBuffer: 16 * 1024 * 1024 })
        return null
    } catch (error) {
        const output = `${error.stderr}\n${error.stdout}`
        const line = output.split('\n').find((text) => text.includes('error: '))
        return line ?? output.trim().slice(-300)
    }
}

async function main() {
    try {
        await run(cli, ['version'])
    } catch {
        console.error(`'${cli}' not found. set ARDUINO_CLI to the path of your arduino-cli.`)
        process.exit(2)
    }
    const sketches = findSketches()
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mks-compile-'))
    const failed = []
    let next = 0
    const worker = async () => {
        while (next < sketches.length) {
            const index = next++
            const error = await compile(sketches[index], path.join(tempDir, String(index)))
            console.log(`${error ? 'FAIL' : 'ok  '} ${sketches[index]}`)
            if (error) failed.push(`${sketches[index]}\n      ${error}`)
        }
    }
    try {
        await Promise.all(Array.from({ length: 4 }, worker))
    } finally {
        fs.rmSync(tempDir, { recursive: true, force: true })
    }
    console.log(`\nsketches: ${sketches.length}, failed: ${failed.length}`)
    for (const entry of failed) console.log(`- ${entry}`)
    process.exitCode = failed.length ? 1 : 0
}

main()
