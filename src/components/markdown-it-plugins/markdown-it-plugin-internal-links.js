// render links to app pages as <router-link>:
// navigation stays inside of the app and the router adds the base path.
// the output has to be compiled by Vue - it does not work with `v-html`.

// `/mks-welcome` is the former base path - still found in older content.
const INTERNAL_LINK_RE = /^(?:\/mks-welcome)?(\/(?:part|teil|topics|tag|abbr)(?:[/?#].*)?)$/

// returns the router path for links to app pages, otherwise `null`
export const toInternalPath = (href) => INTERNAL_LINK_RE.exec(href)?.[1] ?? null

function internal_links(state) {
    for (const blockToken of state.tokens) {
        if (blockToken.type !== 'inline') {
            continue
        }
        // links can not be nested, so the next `link_close` belongs to the current link
        let isInternal = false
        for (const token of blockToken.children) {
            if (token.type === 'link_open') {
                const path = toInternalPath(token.attrGet('href') ?? '')
                isInternal = path !== null
                if (isInternal) {
                    token.tag = 'router-link'
                    token.attrs[token.attrIndex('href')] = ['to', path]
                }
            } else if (token.type === 'link_close' && isInternal) {
                token.tag = 'router-link'
                isInternal = false
            }
        }
    }
}

export default function mditPluginInternalLinks(md) {
    md.core.ruler.push('internal_links', internal_links)
}
