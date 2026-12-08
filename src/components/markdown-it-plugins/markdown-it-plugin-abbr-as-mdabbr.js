// source / based on
// https://github.com/markdown-it/markdown-it-abbr/blob/master/index.mjs

// Enclose abbreviations in <MDAbbr> component

// import { mksAbbrCollection } from "src/content_md/mksAbbr";

// export const mksAbbrCollection = {}

import md2html from "./markdown-rendering.js";

// import { glob } from 'node:fs/promises'
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// topics are short pages in `public/mks/topics/<name>/readme.md`.
// every keyword gets a popup with the excerpt and a link to the full page.
// keywords: the folder name and the optional frontmatter list `keywords`.
export const mksTopicsLoadNodeJS = () => {
    const mksTopics = {};
    for (const filePath of fs.globSync(`public/mks/topics/*/readme.md`)) {
        const name = path.basename(path.dirname(filePath));
        const { data, excerpt } = matter(fs.readFileSync(filePath, "utf8"), {
            eval: false,
            excerpt: true,
            excerpt_separator: "<!-- more_details -->",
        });
        const preview = excerpt
            ? md2html(excerpt, `/mks/topics/${name}/readme.md`)
            : `<p>${data.title ?? name}</p>`;
        const description = `${preview}<p><router-link to="/topics/${encodeURIComponent(name)}">Mehr dazu &rarr;</router-link></p>`;
        for (const keyword of [name, ...(data.keywords ?? [])]) {
            mksTopics[keyword] = { name, description };
        }
    }
    console.log("mksTopics:", Object.keys(mksTopics));
    return mksTopics;
};

export const mksAbbrLoadNodeJS = () => {
    // console.group('mksAbbrLoadNodeJS')
    let mksAbbrList = {};

    // https://nodejs.org/docs/latest/api/fs.html#fsglobsyncpattern-options
    // console.log('process.cwd()', process.cwd())
    // const items_dir = globSync(`../../md_content/abbr/*.md`)
    // const files = fs.globSync(`src/md_content/abbr/*.md`);
    const files = fs.globSync(`public/mks/abbr/*.md`);
    // console.log('files', files)
    for (const filePath of files) {
        // console.log('filePath', filePath)
        const data = fs.readFileSync(filePath, "utf8");
        // console.log('data', data)
        const item_name = path.basename(filePath, path.extname(filePath));
        // console.log(`item_name: '${item_name}'`)
        const abbrDescription = md2html(data);
        mksAbbrList[item_name] = abbrDescription;
        // mksAbbrList[item_name] = {}
        // mksAbbrList[item_name].name = item_name
        // mksAbbrList[item_name].path_readme = filePath
        // mksAbbrList[item_name].content =
        // console.log('mksAbbrList[item_name].content', mksAbbrList[item_name].content)
    }
    // console.log('mksAbbrList:', mksAbbrList)
    console.log("mksAbbrList:", Object.keys(mksAbbrList));
    console.groupEnd();
    return mksAbbrList;
};

// export const mksAbbrLoadWeb = () => {
export const mksAbbrLoad = () => {
    // console.group("mksAbbrLoad");

    let mksAbbrList = {};
    const items_dir = import.meta.glob(`../../../public/mks/abbr/*.md`, {
        // query: "?url&raw",
        // query: "?raw",
        eager: true,
    });
    // console.log("items_dir", items_dir);
    // const path_regex = new RegExp(`\.\.\/\.\.\/public\/mks\/abbr\/(?<item_name>.*)\.md`);
    const path_regex = new RegExp(`../../../public/mks/abbr/(?<item_name>.*).md`);
    // /src/components/markdown-it-plugins/markdown-it-plugin-abbr-as-mdabbr.js
    // /public/mks/abbr/HTML.md

    // console.log("path_regex", path_regex);
    for (const path in items_dir) {
        console.log("path", path);
        console.log("items_dir[path]", items_dir[path]);
        const { item_name } = path_regex.exec(path).groups;
        console.log(`item_name: '${item_name}'`);
        mksAbbrList[item_name] = {};
        mksAbbrList[item_name].name = item_name;
        mksAbbrList[item_name].path_readme = path;
        mksAbbrList[item_name].path_base = `mks/abbr/`;
        mksAbbrList[item_name].content = items_dir[path].default;
        // const content = preProcessingMD(
        //     items_dir[path].default,
        //     mksAbbrList[item_name].path_base
        // );
        // console.log(`mksAbbrList['${item_name}'] content:`, content);
        // mksAbbrList[item_name].content = content;
        // console.log(`${item_name} '${mksAbbrList[item_name].path_base}'`);
    }
    console.log("mksAbbrList:", mksAbbrList);
    // console.log("mksAbbrList:", Object.keys(mksAbbrList));
    console.groupEnd();
    return mksAbbrList;
};

// export const mksAbbrLoad = () => {
//     console.log("import.meta.env.MODE", import.meta.env.MODE);
// }

export default function abbr_plugin(md, opts) {
    // console.log(`MarkdownItPluginAbbrAsMDAbbr.abbr_plugin`);
    const opts_defaults = {
        abbreviations: {},
        topics: {},
    };

    opts = Object.assign({}, opts_defaults, opts);
    // console.log("opts", opts);
    // console.log('mksAbbrCollection', mksAbbrCollection)
    // console.log('opts.abbreviations', opts.abbreviations)
    opts.abbreviations = Object.fromEntries(
        Object.entries(opts.abbreviations).map(([key, value]) => [`:${key}`, value]),
    );
    // console.log('opts.abbreviations', opts.abbreviations)
    const topics = new Map(Object.entries(opts.topics));
    // topics win over abbreviations with the same keyword
    for (const [keyword, topic] of topics) {
        opts.abbreviations[`:${keyword}`] = topic.description;
    }

    const escapeRE = md.utils.escapeRE;
    const arrayReplaceAt = md.utils.arrayReplaceAt;

    // ASCII characters in Cc, Sc, Sm, Sk categories we should terminate on;
    // you can check character classes here:
    // http://www.unicode.org/Public/UNIDATA/UnicodeData.txt
    const OTHER_CHARS = " \r\n$+<=>^`|~";

    const UNICODE_PUNCT_RE = md.utils.lib.ucmicro.P.source;
    const UNICODE_SPACE_RE = md.utils.lib.ucmicro.Z.source;

    function abbr_scan_for_def(state, startLine, endLine, silent) {
        let labelEnd;
        let pos = state.bMarks[startLine] + state.tShift[startLine];
        const max = state.eMarks[startLine];

        if (pos + 2 >= max) {
            return false;
        }

        if (state.src.charCodeAt(pos++) !== 0x2a /* * */) {
            return false;
        }
        if (state.src.charCodeAt(pos++) !== 0x5b /* [ */) {
            return false;
        }

        const labelStart = pos;

        for (; pos < max; pos++) {
            const ch = state.src.charCodeAt(pos);
            if (ch === 0x5b /* [ */) {
                return false;
            } else if (ch === 0x5d /* ] */) {
                labelEnd = pos;
                break;
            } else if (ch === 0x5c /* \ */) {
                pos++;
            }
        }

        if (labelEnd < 0 || state.src.charCodeAt(labelEnd + 1) !== 0x3a /* : */) {
            return false;
        }

        if (silent) {
            return true;
        }

        const label = state.src.slice(labelStart, labelEnd).replace(/\\(.)/g, "$1");
        const title = state.src.slice(labelEnd + 2, max).trim();
        if (label.length === 0) {
            return false;
        }
        if (title.length === 0) {
            return false;
        }
        if (!opts.abbreviations) {
            opts.abbreviations = {};
        }
        // prepend ':' to avoid conflict with Object.prototype members
        if (typeof opts.abbreviations[":" + label] === "undefined") {
            opts.abbreviations[":" + label] = title;
        }

        state.line = startLine + 1;
        return true;
    }

    const isOwnTopicPage = (topic, env) => env?.id?.includes(`/mks/topics/${topic.name}/`);

    function createAbbrToken(state, keyword) {
        const token = new state.Token("abbr", "MDAbbr", 0);
        token.content = keyword;
        token.meta = {
            abbrDescription: opts.abbreviations[":" + keyword].toString(),
        };
        return token;
    }

    function abbr_replace(state) {
        // console.log(`MarkdownItPluginAbbrAsMDAbbr.abbr_replace`);
        const blockTokens = state.tokens;

        // const mksAbbrTemp = mksAbbrLoad()
        // console.log('mksAbbrTemp', mksAbbrTemp)
        // // console.log("mksAbbrCollection", mksAbbrCollection);

        if (!opts.abbreviations) {
            console.log("!opts.abbreviations", !opts.abbreviations);
            return;
        }
        // https://stackoverflow.com/questions/679915/how-do-i-test-for-an-empty-javascript-object
        if (Object.keys(opts.abbreviations).length == 0) {
            return;
        }
        // console.log('opts.abbreviations', opts.abbreviations)

        const regSimple = new RegExp(
            "(?:" +
                Object.keys(opts.abbreviations)
                    .map(function (x) {
                        return x.substr(1);
                    })
                    .sort(function (a, b) {
                        return b.length - a.length;
                    })
                    .map(escapeRE)
                    .join("|") +
                ")",
        );

        const abbrList =
            // "(?<abbr>" +
            "(" +
            Object.keys(opts.abbreviations)
                .map(function (x) {
                    return x.substr(1);
                })
                .sort(function (a, b) {
                    return b.length - a.length;
                })
                .map(escapeRE)
                .join("|") +
            ")";
        // console.log('abbrList', abbrList)

        const regText =
            "(^|" +
            UNICODE_PUNCT_RE +
            "|" +
            UNICODE_SPACE_RE +
            "|[" +
            OTHER_CHARS.split("").map(escapeRE).join("") +
            "])" +
            abbrList +
            "($|" +
            UNICODE_PUNCT_RE +
            "|" +
            UNICODE_SPACE_RE +
            "|[" +
            OTHER_CHARS.split("").map(escapeRE).join("") +
            "])";

        // console.log("regText", regText);
        const reg = new RegExp(regText, "g");

        for (let j = 0, l = blockTokens.length; j < l; j++) {
            if (blockTokens[j].type !== "inline") {
                continue;
            }
            let tokens = blockTokens[j].children;
            // a changed heading text would also change its anchor id
            const inHeading = blockTokens[j - 1]?.type === "heading_open";
            // we scan backwards, so `link_close` comes first
            let linkDepth = 0;

            // We scan from the end, to keep position when new tags added.
            for (let i = tokens.length - 1; i >= 0; i--) {
                const currentToken = tokens[i];
                if (currentToken.type === "link_close") linkDepth++;
                if (currentToken.type === "link_open") linkDepth--;
                // inline code only if the whole content is a keyword,
                // so that real code snippets like `x == HIGH` stay untouched.
                if (currentToken.type === "code_inline") {
                    const keyword = currentToken.content;
                    const topic = topics.get(keyword);
                    // headings: the anchor id is built from text and code tokens only
                    if (
                        !inHeading &&
                        Object.hasOwn(opts.abbreviations, ":" + keyword) &&
                        !(topic && (linkDepth > 0 || isOwnTopicPage(topic, state.env)))
                    ) {
                        const token = createAbbrToken(state, keyword);
                        token.meta.inlineCode = true;
                        tokens[i] = token;
                    }
                    continue;
                }
                if (currentToken.type !== "text") {
                    continue;
                }

                let pos = 0;
                const text = currentToken.content;
                reg.lastIndex = 0;
                const nodes = [];

                // fast regexp run to determine whether there are any abbreviated words
                // in the current token
                if (!regSimple.test(text)) {
                    continue;
                }

                let m;

                while ((m = reg.exec(text))) {
                    // console.log("m", m);
                    const topic = topics.get(m[2]);
                    const ownPage = topic && isOwnTopicPage(topic, state.env);
                    if (topic && (inHeading || linkDepth > 0 || ownPage)) {
                        // keep as plain text
                        reg.lastIndex -= m[3].length;
                        continue;
                    }
                    if (m.index > 0 || m[1].length > 0) {
                        const token = new state.Token("text", "", 0);
                        token.content = text.slice(pos, m.index + m[1].length);
                        nodes.push(token);
                    }

                    // const token_o = new state.Token("abbr_open", "abbr", 1);
                    // token_o.attrs = [["title", opts.abbreviations[":" + m[2]]]];
                    // nodes.push(token_o);

                    nodes.push(createAbbrToken(state, m[2]));

                    // const token_c = new state.Token("abbr_close", "abbr", -1);
                    // nodes.push(token_c);

                    reg.lastIndex -= m[3].length;
                    pos = reg.lastIndex;
                }

                if (!nodes.length) {
                    continue;
                }

                if (pos < text.length) {
                    const token = new state.Token("text", "", 0);
                    token.content = text.slice(pos);
                    nodes.push(token);
                }

                // replace current node
                blockTokens[j].children = tokens = arrayReplaceAt(tokens, i, nodes);
            }
        }
    }

    md.block.ruler.before("reference", "abbr_scan_for_def", abbr_scan_for_def, { alt: ["paragraph", "reference"] });

    md.core.ruler.after("linkify", "abbr_replace", abbr_replace);

    md.renderer.rules.abbr = function (tokens, idx, options, env, slf) {
        // console.log(`MarkdownItPluginAbbrAsMDAbbr.abbr called`)
        // the default rendering does escape html... we want it raw!
        const token = tokens[idx];
        // console.log(`token: `, token)
        // inline code is not HTML, so it has to be escaped
        const content = token.meta?.inlineCode ? `<code>${md.utils.escapeHtml(token.content)}</code>` : token.content;
        const resultHTML = `<${token.tag} ${slf.renderAttrs(token)}>
        <template #default>${content}</template>
        <template #abbrDescription>${token.meta?.abbrDescription}</template>
        </${token.tag}>`;
        // console.log(`resultHTML: `, resultHTML)
        return resultHTML;
    };
}
