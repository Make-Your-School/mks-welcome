// inline local svg images (`![alt](./file.svg)`) as real <svg> elements,
// so they inherit `color` (currentColor) from the page and follow the
// light/dark toggle (body.body--dark) automatically.
//
// Vue drops <style> tags in templates, and svg-internal css would be global
// and clash between several svgs. So the rules of the svg's <style> block are
// applied as inline `style` attributes (supports `.class` and `tag` selectors)
// and ids are prefixed to stay unique.
//
// register AFTER `markdown-it-plugin-img-src-abs` (it wraps that renderer).

import fs from 'node:fs'
import path from 'node:path'

let svgCounter = 0

const parseRules = (css) => {
    const rules = []
    const re = /([^{}]+)\{([^}]*)\}/g
    const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')
    let m
    while ((m = re.exec(clean)) !== null) {
        const decl = m[2].trim().replace(/\s+/g, ' ')
        for (const sel of m[1].split(',')) {
            // only simple `.class` or `tag` selectors are supported
            // (`:root` and @media rules are intentionally ignored).
            const s = sel.trim()
            if (/^\.[\w-]+$/.test(s)) {
                rules.push({ cls: s.slice(1), decl })
            } else if (/^[a-z]+$/i.test(s)) {
                rules.push({ tag: s, decl })
            }
        }
    }
    return rules
}

export const svgToInline = (svgText, uid) => {
    let svg = svgText.replace(/<\?xml[\s\S]*?\?>/g, '').replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    // remove editor metadata (inkscape / illustrator / license info)
    svg = svg
        .replace(/<metadata[\s\S]*?<\/metadata>/g, '')
        .replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/g, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        // scripts have no place in inlined content
        .replace(/<script[^>]*\/>/g, '')
        .replace(/<script[\s\S]*?<\/script>/g, '')
    let rules = []
    svg = svg.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (_, css) => {
        // drop @media blocks (they would confuse the simple parser)
        const flat = css.replace(/@media[^{]*\{(?:[^{}]*\{[^}]*\})*[^{}]*\}/g, '')
        rules = rules.concat(parseRules(flat))
        return ''
    })
    // make ids unique
    const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    for (const id of ids) {
        svg = svg
            .replaceAll(`id="${id}"`, `id="${uid}-${id}"`)
            .replaceAll(`url(#${id})`, `url(#${uid}-${id})`)
            .replaceAll(`href="#${id}"`, `href="#${uid}-${id}"`)
            .replace(/(aria-(?:labelledby|describedby)=")([^"]*)(")/g, (_, a, v, c) => {
                const t = v.split(/\s+/).map((x) => (x === id ? `${uid}-${id}` : x))
                return a + t.join(' ') + c
            })
    }
    // apply rules per element: tag rules first, then class rules, own style last
    svg = svg.replace(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?(\/?)>/g, (full, tag, attrs = '', close) => {
        const classes = (/\sclass="([^"]*)"/.exec(attrs)?.[1] ?? '').split(/\s+/)
        let css = ''
        for (const r of rules) if (r.tag === tag) css += r.decl + ' '
        for (const r of rules) if (r.cls && classes.includes(r.cls)) css += r.decl + ' '
        if (!css) return full
        const own = /\sstyle="([^"]*)"/.exec(attrs)
        if (own) {
            attrs = attrs.replace(own[0], ` style="${css}${own[1]}"`)
        } else {
            attrs += ` style="${css.trim()}"`
        }
        return `<${tag}${attrs}${close}>`
    })
    return svg.trim()
}

const findSvgFile = (srcRaw, env) => {
    let src = srcRaw
    src = decodeURI(src)
    const candidates = [
        // after imgSrcAbs: path relative to `public/`
        path.join(process.cwd(), 'public', src),
        // untouched relative path
        env?.id ? path.resolve(path.dirname(env.id), src) : null,
    ]
    return candidates.find((f) => f && fs.existsSync(f))
}

export default function svgInline(md) {
    const defaultRender =
        md.renderer.rules.image ||
        function (tokens, idx, options, env, self) {
            return self.renderToken(tokens, idx, options)
        }

    md.renderer.rules.image = function (tokens, idx, options, env, self) {
        const src = tokens[idx].attrGet('src')
        if (src && !src.startsWith('http') && src.toLowerCase().endsWith('.svg')) {
            const file = findSvgFile(src, env)
            if (file) {
                svgCounter += 1
                const svg = svgToInline(fs.readFileSync(file, 'utf8'), `mks-svg-${svgCounter}`)
                return `<span class="md-svg-inline">${svg}</span>`
            }
            console.log(`svg-inline: file not found for '${src}'`)
        }
        return defaultRender(tokens, idx, options, env, self)
    }
}
