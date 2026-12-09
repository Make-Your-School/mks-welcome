# Schematics and diagrams as SVG

Schematics are created as SVG and adapt automatically to the light and dark
mode.

Template:
[`mks-generic-Taster/schaltdiagramm-pullup.svg`](../../public/mks/parts/mks-generic-Taster/schaltdiagramm-pullup.svg)

## Embedding

The file lies next to the part's `readme.md`. The wiring section belongs in the
`readme.md` of the part (not in the one of the example). The heading stays
German, as the readmes are for the pupils:

```markdown
## Anschließen

![Schaltplan: Bauteil am Arduino](./schaltplan.svg)
```

## Light / dark

- Always draw lines, fills and texts in `currentColor`, no fixed colors.
- Draw no background (no white rectangle).
- This block sets the right color when the file is shown on its own (e.g. on
  GitHub):

```xml
<style>
    :root { color: #000; }
    @media (prefers-color-scheme: dark) { :root { color: #fff; } }
    .l { stroke: currentColor; stroke-width: 2; fill: none; }
    .d { fill: currentColor; }
    text { fill: currentColor; font: 22px sans-serif; }
</style>
```

On the website the SVG is embedded directly into the page and takes over the
text color of the page. So it also follows the light/dark switch.

## Limitations

See
[`markdown-it-plugin-svg-inline.js`](../../src/components/markdown-it-plugins/markdown-it-plugin-svg-inline.js):

- Only simple selectors work in the `<style>` block: `.class` and `tag`.
- The rules are set as a `style` attribute and so win over attributes like
  `font-size="16"`. Therefore also create deviations as a class.
- Give `<title>` and `<desc>` an `id` and link them with
  `role="img" aria-labelledby="t d"`.
- Embedding works in the `readme.md` of parts and topics, not in the `readme.md`
  of an example.
- During development (`yarn dev`): if only the SVG is changed, save the
  matching `readme.md` once again, otherwise the old version stays visible.
