// dev server only: reload the page if a file used by a part or topic page changes.
//
// the markdown-it plugins read example files, svg schematics and code files
// with `fs` while compiling `<name>/readme.md` and inline their content.
// vite does not know about these dependencies, so it would keep serving the
// cached result. changes to `<name>/readme.md` itself are handled by vite.

import path from 'node:path'

// captures the folder of the page: `public/mks/{parts,topics}/<name>`
const RE_CONTENT_FILE = /^(public\/mks\/(?:parts|topics)\/[^/]+)\/(.+)$/

export default function watchContent() {
    return {
        name: 'mks-watch-content',
        apply: 'serve',
        configureServer(server) {
            const root = process.cwd()
            const onFileEvent = (file) => {
                const relative = path.relative(root, file).split(path.sep).join('/')
                const match = RE_CONTENT_FILE.exec(relative)
                if (!match || match[2] === 'readme.md') return
                const readme = path.posix.join(root.split(path.sep).join('/'), match[1], 'readme.md')
                const { moduleGraph, hot } = server.environments.client
                const modules = moduleGraph.getModulesByFile(readme)
                // page was not requested yet, so there is nothing outdated.
                if (!modules?.size) return
                for (const module of modules) moduleGraph.invalidateModule(module)
                hot.send({ type: 'full-reload' })
            }
            for (const event of ['add', 'change', 'unlink']) {
                server.watcher.on(event, onFileEvent)
            }
        },
    }
}
