// build the Arduino library `MakeYourSchool` (the repository mks-library).
// it collects all examples that are shown on the website:
//
//     examples/<teil>/<Sketch>/<Sketch>.ino
//
// <teil> is the short address of the part (`/teil/<teil>/`), see docu/technical/part-urls.md
//
// run with
// mks-welcome $ node tools/build-library.mjs                 (writes to ../mks-library)
// mks-welcome $ node tools/build-library.mjs --out /path/to/mks-library
// mks-welcome $ node tools/build-library.mjs --version 0.3.0
// mks-welcome $ node tools/build-library.mjs --dry-run       (only report, write nothing)
//
// - writes: examples/, library.properties, README.md
// - keeps:  src/, LICENSE and everything else in the library repository
// - `depends=` is made of the `arduino_libraries` list in the front matter of the part readme.md
//   (names as in the Arduino Library Manager). a part whose examples include a library header
//   but has no such list stops the build.
//
// docu: docu/technical/library.md

import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'

import { findSketches } from './examples-list.mjs'

const { values: options } = parseArgs({
    options: {
        out: { type: 'string', default: path.resolve('..', 'mks-library') },
        version: { type: 'string' },
        'dry-run': { type: 'boolean', default: false },
    },
})
const outDir = path.resolve(options.out)
const dryRun = options['dry-run']

// headers of the Arduino cores (UNO R3 and R4): no library to install
const CORE_HEADERS = new Set([
    'SoftwareSerial.h',
    'Wire.h',
    'math.h',
    'WiFiS3.h',
    'WiFiUdp.h',
    'Arduino_LED_Matrix.h',
    'RTC.h',
])

const REPO_BASE = 'https://github.com/Make-Your-School'
const LIBRARY_URL = `${REPO_BASE}/mks-library`

// the same as `slugify` in src/content_md/partAlias.js (that file can not be loaded in plain node:
// it imports modules without the file extension). keep both in sync.
const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }
const slugify = (title) =>
    String(title ?? '')
        .replace(/\u00ad|&shy;/g, '')
        .toLowerCase()
        .replace(/[äöüß]/g, (char) => UMLAUTS[char])
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

function frontmatter(file, key) {
    const text = fs.readFileSync(file, 'utf8')
    const match = text.match(new RegExp(`^${key}:\\s*['"]?(.*?)['"]?\\s*$`, 'm'))
    return match ? match[1].replace(/­/g, '') : undefined
}

// a list in the front matter:
//   key:
//       - 'value'
function frontmatterList(file, key) {
    const text = fs.readFileSync(file, 'utf8')
    const match = text.match(new RegExp(`^${key}:[ \\t]*\\n((?:[ \\t]+-.*\\n)+)`, 'm'))
    if (!match) return []
    return match[1]
        .split('\n')
        .map((line) => line.replace(/^\s*-\s*/, '').replace(/^['"]|['"]$/g, '').trim())
        .filter(Boolean)
}

function includesOf(sketchDir) {
    const found = new Set()
    const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const file = path.join(dir, entry.name)
            if (entry.isDirectory()) walk(file)
            else if (/\.(ino|h|hpp|cpp|c)$/.test(entry.name)) {
                const text = fs.readFileSync(file, 'utf8')
                for (const m of text.matchAll(/^\s*#\s*include\s*[<"]([^>"]+)[>"]/gm)) found.add(m[1])
            }
        }
    }
    walk(sketchDir)
    // headers that are part of the sketch itself
    const local = (header) => fs.existsSync(path.join(sketchDir, header))
    return [...found].filter((header) => !local(header))
}

function main() {
    const parts = new Map() // slug -> { title, name, base, libraries, sketches: [] }
    const missing = new Map() // part -> [sketch, ...]

    for (const { dir, base, name } of findSketches()) {
        const readmeFile = path.join(base, name, 'readme.md')
        const title = frontmatter(readmeFile, 'title')
        if (!title) throw new Error(`no title in ${readmeFile}`)
        const slug = slugify(title)
        if (!parts.has(slug)) {
            const libraries = frontmatterList(readmeFile, 'arduino_libraries')
            parts.set(slug, { title, name, base, libraries, sketches: [] })
        }
        const part = parts.get(slug)
        if (part.name !== name) throw new Error(`'${slug}' is used by ${part.name} and ${name}`)
        part.sketches.push(dir)

        const needsLibrary = includesOf(dir).some((header) => !CORE_HEADERS.has(header))
        if (needsLibrary && !part.libraries.length) {
            missing.set(name, [...(missing.get(name) ?? []), path.basename(dir)])
        }
    }

    if (missing.size) {
        console.error('these parts include a library but have no `arduino_libraries` in their readme.md:')
        for (const [name, sketches] of missing) console.error(`  ${name}  (${sketches.join(', ')})`)
        console.error('add the names from the Arduino Library Manager, see docu/neues_bauteil_hinzufuegen.md')
        process.exit(1)
    }

    const needed = new Map() // library name -> [part, ...]
    for (const part of parts.values()) {
        for (const library of part.libraries) needed.set(library, [...(needed.get(library) ?? []), part.name])
    }

    const sketchCount = [...parts.values()].reduce((sum, part) => sum + part.sketches.length, 0)
    console.log(`${parts.size} parts and topics, ${sketchCount} examples, ${needed.size} libraries`)
    if (dryRun) {
        for (const [library, names] of [...needed].sort()) console.log(`  ${library}: ${names.join(', ')}`)
        return
    }

    // library.properties
    const propertiesFile = path.join(outDir, 'library.properties')
    const oldProperties = fs.existsSync(propertiesFile) ? fs.readFileSync(propertiesFile, 'utf8') : ''
    const oldValue = (key) => {
        const value = oldProperties.match(new RegExp(`^${key}=(.*)$`, 'm'))?.[1]
        if (!value) throw new Error(`no '${key}=' in ${propertiesFile}`)
        return value
    }
    const version = options.version ?? oldValue('version')
    const properties = [
        'name=MakeYourSchool',
        `version=${version}`,
        // author and maintainer stay as they are in the library
        `author=${oldValue('author')}`,
        `maintainer=${oldValue('maintainer')}`,
        'sentence=Beispiele für den MakeYourSchool Materialkoffer.',
        'paragraph=Zu jedem Bauteil des Materialkoffers gibt es fertige Beispiele. Diese Bibliothek installiert auch alle Bibliotheken, die die Beispiele brauchen. Die Beispiele findest du in der Arduino IDE unter Datei > Beispiele > MakeYourSchool.',
        'category=Other',
        `url=${LIBRARY_URL}`,
        'architectures=*',
        'includes=MakeYourSchool.h',
        `depends=${[...needed.keys()].sort((a, b) => a.localeCompare(b)).join(', ')}`,
        '',
    ].join('\n')
    fs.writeFileSync(propertiesFile, properties)

    // examples/
    const examplesDir = path.join(outDir, 'examples')
    fs.rmSync(examplesDir, { recursive: true, force: true })
    const readmeParts = []
    for (const [slug, part] of [...parts].sort(([a], [b]) => a.localeCompare(b))) {
        const partDir = path.join(examplesDir, slug)
        const names = part.sketches.map((dir) => path.basename(dir)).sort()
        for (const dir of part.sketches) {
            fs.cpSync(dir, path.join(partDir, path.basename(dir)), {
                recursive: true,
                filter: (source) => path.basename(source) !== 'build',
            })
        }
        const isPart = part.base.endsWith('parts')
        const lines = [`# ${part.title}`, '']
        if (isPart) {
            const productUrl = frontmatter(path.join(part.base, part.name, 'readme.md'), 'product_url')
            lines.push(
                'Beispiele für dieses Bauteil aus dem MakeYourSchool Materialkoffer.',
                '',
                'Genau dieses Bauteil ist gemeint (Hersteller und Typ stehen im Namen):',
                '',
                `- Bauteil: ${part.name.replace(/^mks-/, '')}`,
                `- Anleitung und Anschluss: ${REPO_BASE}/${part.name}`,
            )
            if (productUrl) lines.push(`- Produktseite: ${productUrl}`)
        } else {
            lines.push('Beispiele zu diesem Thema aus MakeYourSchool.')
        }
        lines.push('', '## Beispiele', '', ...names.map((n) => `- \`${n}\``), '')
        fs.writeFileSync(path.join(partDir, 'readme.md'), lines.join('\n'))
        readmeParts.push(`- \`${slug}\`: ${part.title} (${names.length})`)
    }

    // README.md
    const readme = [
        '# MakeYourSchool - Bibliothek',
        '',
        'Beispiele für den MakeYourSchool Materialkoffer.',
        'Diese Bibliothek installiert alle Bibliotheken, die die Beispiele brauchen.',
        '',
        '## Installieren',
        '',
        'In der Arduino IDE: Bibliotheken verwalten, nach `MakeYourSchool` suchen, installieren.',
        '',
        '## Beispiele',
        '',
        'In der Arduino IDE unter Datei > Beispiele > MakeYourSchool.',
        'Ein Ordner pro Bauteil, darin die Beispiele. Der Name des Ordners ist die kurze Adresse des Bauteils auf der',
        'MakeYourSchool Webseite (`/teil/<ordner>/`). Der Name eines Beispiels ist `Bauteil-Beschreibung`.',
        '',
        ...readmeParts,
        '',
        '## Wie diese Bibliothek entsteht',
        '',
        'Der Inhalt von `examples/`, `library.properties` und dieser Datei wird aus dem Repository',
        '[mks-welcome](https://github.com/Make-Your-School/mks-welcome) erzeugt (`tools/build-library.mjs`).',
        'Ändere diese Dateien bitte nicht hier, sondern in den Repositories der Bauteile.',
        '',
    ].join('\n')
    fs.writeFileSync(path.join(outDir, 'README.md'), readme)
    console.log(`written to ${outDir} (version ${version})`)
}

main()
