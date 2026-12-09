// short, readable part addresses: `/teil/tastenfeld/` next to `/part/mks-Adafruit-Membrane_3x4_matrix_keypad/`
// the alias is made of the `title` of the part (see docu/technical/part-urls.md).
// no vue imports here: the module has to work in the router and in node tools.

import mksContent from './mksContent.js'

// the style of the part addresses a user can choose in the settings
export const URL_STYLE_TEIL = 'teil'
export const URL_STYLE_PART = 'part'

const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }

// 'Taster/Knopf (Platine)' -> 'taster-knopf-platine'
export const slugify = (title) =>
    String(title ?? '')
        // soft hyphens only hint at line breaks
        .replace(/­|&shy;/g, '')
        .toLowerCase()
        .replace(/[äöüß]/g, (char) => UMLAUTS[char])
        // remaining accents: é -> e
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

// returns { aliasToName, nameToAlias }
// a title that is used by more than one part gets no alias at all:
// a link to it would silently end up at the wrong part.
export const buildAliases = (parts) => {
    const namesByAlias = {}
    for (const [name, part] of Object.entries(parts)) {
        const alias = slugify(part.meta?.title)
        if (alias === '') {
            continue
        }
        ;(namesByAlias[alias] ??= []).push(name)
    }

    const aliasToName = {}
    const nameToAlias = {}
    for (const [alias, names] of Object.entries(namesByAlias)) {
        if (names.length === 1) {
            aliasToName[alias] = names[0]
            nameToAlias[names[0]] = alias
        } else {
            console.warn(
                `parts alias '${alias}' is used by ${names.join(', ')} - no /teil/ address for them. ` +
                    'Give the parts different titles.',
            )
        }
    }
    return { aliasToName, nameToAlias }
}

const { aliasToName, nameToAlias } = buildAliases(mksContent.parts)

// part name (repo name) of an alias, `undefined` if there is none.
// the lookup ignores the case: /teil/Tastenfeld/ finds the same part as /teil/tastenfeld/
// (the alias is meant to be easy to type - unlike the repo name of /part/).
export const partNameFromAlias = (alias) => aliasToName[String(alias).toLowerCase()]

export const partAliasFromName = (partName) => nameToAlias[partName]

// router path of a part in the chosen style.
// parts without an alias always use the `/part/` address.
export const partPath = (partName, style = URL_STYLE_PART) => {
    const alias = style === URL_STYLE_TEIL ? nameToAlias[partName] : undefined
    return alias ? `/teil/${alias}/` : `/part/${partName}/`
}
