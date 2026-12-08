// set the homepage of all part repos on GitHub to their page on the material website.
// only changes repos that still have the old `github.io/mks-welcome` address.
//
// needs `GITHUB_PAC=...` in `tools/.env`
// (fine-grained token with `Administration: read and write` on the repos)
//
// run with
// mks-welcome $ node tools/update_repo_homepages.mjs          # dry run
// mks-welcome $ node tools/update_repo_homepages.mjs --apply  # update

import fs from 'node:fs'
import dotenv from 'dotenv'

dotenv.config({ path: 'tools/.env', quiet: true })

const OWNER = 'Make-Your-School'
const SITE = 'https://materialkoffer.makeyourschool.de'
const OLD_HOMEPAGE_RE = /^https:\/\/make-your-school\.github\.io\/mks-welcome\/part\/([^/]+)\/?$/i
const BACKUP_FILE = 'tools/temp/homepages-before.json'

async function github(method, path, body) {
    const response = await fetch(`https://api.github.com${path}`, {
        method,
        headers: {
            accept: 'application/vnd.github+json',
            authorization: `Bearer ${process.env.GITHUB_PAC}`,
            'user-agent': 'mks-tools',
        },
        body: body && JSON.stringify(body),
    })
    const data = await response.json()
    if (!response.ok) {
        throw Object.assign(new Error(data.message), { status: response.status })
    }
    return data
}

async function listRepos() {
    const repos = []
    for (let page = 1; ; page++) {
        const data = await github('GET', `/orgs/${OWNER}/repos?per_page=100&page=${page}`)
        repos.push(...data)
        if (data.length < 100) return repos
    }
}

// returns why a repo can not be updated, otherwise `null`
function skipReason({ name, oldName, archived, admin }) {
    // part names are case sensitive - the folder name is the name of the page
    if (!fs.existsSync(`public/mks/parts/${name}/readme.md`)) return 'no part folder'
    if (oldName !== name) return `old address names '${oldName}'`
    if (archived) return 'archived'
    if (!admin) return 'no admin right'
    return null
}

async function main() {
    if (!process.env.GITHUB_PAC) {
        throw new Error('GITHUB_PAC is missing in tools/.env')
    }
    const apply = process.argv.includes('--apply')

    const repos = await listRepos()
    const candidates = repos
        .map(({ name, homepage, archived, permissions }) => ({
            name,
            homepage,
            archived,
            admin: permissions?.admin,
            oldName: OLD_HOMEPAGE_RE.exec(homepage ?? '')?.[1],
            url: `${SITE}/part/${name}/`,
        }))
        .filter((repo) => repo.oldName)
        .sort((a, b) => a.name.localeCompare(b.name))

    const todo = []
    for (const repo of candidates) {
        const reason = skipReason(repo)
        if (reason) {
            console.log(`skip ${repo.name}: ${reason}`)
        } else {
            console.log(`${repo.name}: ${repo.homepage} -> ${repo.url}`)
            todo.push(repo)
        }
    }
    console.log(
        `${repos.length} repos, ${candidates.length} with the old address, ${todo.length} to update`,
    )

    if (!apply) {
        console.log('dry run - use `--apply` to update.')
        return
    }
    if (!todo.length) return

    // keep the old values, a later run must not overwrite them
    fs.mkdirSync('tools/temp', { recursive: true })
    const backup = fs.existsSync(BACKUP_FILE) ? JSON.parse(fs.readFileSync(BACKUP_FILE)) : {}
    for (const { name, homepage } of todo) backup[name] ??= homepage
    fs.writeFileSync(BACKUP_FILE, JSON.stringify(backup, null, 4) + '\n')

    let done = 0
    for (const { name, url } of todo) {
        try {
            await github('PATCH', `/repos/${OWNER}/${name}`, { homepage: url })
            done++
        } catch (error) {
            console.log(`FAILED ${name}: ${error.status} ${error.message}`)
            process.exitCode = 1
            // the token is not allowed to do this - no need to try the others
            if (error.status === 401 || error.status === 403) break
        }
        // be gentle with the rate limit for write requests
        await new Promise((resolve) => setTimeout(resolve, 1000))
    }
    console.log(`updated ${done} of ${todo.length}`)
}

main().catch((error) => {
    console.error(error.status ?? '', error.message)
    process.exitCode = 1
})
