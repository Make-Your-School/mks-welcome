# Handover: abbreviations inside inline code (`HIGH`, `LOW`)

Status: idea / not implemented. Written 2026-12-06 so the work can be picked up
in a separate session.

## Goal

`HIGH` and `LOW` now have abbreviation files (`public/mks/abbr/HIGH.md`,
`public/mks/abbr/LOW.md`, both still untracked). In plain text they get the
explanation box. In inline code (`` `HIGH` ``) they do not, because the
plugin only looks at `text` tokens.

We want both: the explanation box **and** the code highlighting.

## Why it does not work today

`src/components/markdown-it-plugins/markdown-it-plugin-abbr-as-mdabbr.js`,
function `abbr_replace`: the loop skips every token that is not
`currentToken.type === "text"`. Inline code is a `code_inline` token, so it is
skipped.

## Proposed change

In `abbr_replace`, also handle `code_inline` tokens, but only on an
**exact match** of the whole code content with an abbreviation key:

- `` `HIGH` `` / `` `LOW` `` / `` `I2C` `` → abbr + code style
- `` `INPUT_PULLUP` ``, `` `digitalRead(4)` ``, `` `5V` `` → untouched

Exact match keeps real code snippets such as `` `if (x == HIGH)` `` safe.
Matching words inside a code span would be noisy and mostly unwanted.

Render it as the existing `MDAbbr` component with `<code>` in the default slot:

```html
<MDAbbr>
  <template #default><code>HIGH</code></template>
  <template #abbrDescription>...</template>
</MDAbbr>
```

The renderer is `md.renderer.rules.abbr` at the end of the plugin. Today it
puts `token.content` in the default slot. Add a flag (for example
`token.meta.inlineCode = true`) and wrap the content in `<code>` when it is
set. Escape the content (`md.utils.escapeHtml`), since inline code is not
HTML.

## Things to check

- `src/components/MDComponents/MDAbbr.vue`: does the slot styling and the
  tooltip trigger still work around a `<code>` element? Do the abbr underline
  and the code background look right together (light and dark mode)?
- How inline code is styled today (search for the CSS used for `code` in
  markdown content, and whether `MDCode` is used for inline code or only for
  fences). Use the same class so the look matches other inline code.
- Existing content: search `public/mks/parts/*/readme.md` and `src/md_content`
  for inline code that exactly equals an abbreviation key, to see what changes
  visually (`` `HTML` ``, `` `I2C` ``, `` `PWM` `` …).
- Test page: `src/md_content/abbr_test.md`. Add inline-code cases there and
  look at them in `quasar dev`.
- The Node side (`mksAbbrLoadNodeJS`) and the browser side (`mksAbbrLoad`) both
  feed this plugin. Check that nothing else relies on `text`-only matching.

## Where it is used

The first user is `public/mks/parts/mks-generic-Taster/readme.md`, section
"Warum braucht es einen PullUp-Widerstand?". It mixes plain `HIGH` / `LOW`
and `` `HIGH` `` / `` `LOW` ``. After the change, the author can decide
whether to use code style everywhere or only in some places.

## Not part of this task

The `update_submodules` workflow work is separate (see commit `f9544ef`).
