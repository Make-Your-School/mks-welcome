# Schaltpläne und Diagramme als SVG

Schaltpläne werden als SVG angelegt und passen sich automatisch an den hellen
und dunklen Modus an.

Vorlage:
[`mks-generic-Taster/schaltdiagramm-pullup.svg`](../public/mks/parts/mks-generic-Taster/schaltdiagramm-pullup.svg)

## Einbinden

Die Datei liegt neben der `readme.md` des Bauteils. Der Abschnitt zum
Anschließen gehört in die `readme.md` des Bauteils (nicht in die des Beispiels):

```markdown
## Anschließen

![Schaltplan: Bauteil am Arduino](./schaltplan.svg)
```

## Hell / Dunkel

- Linien, Flächen und Texte immer in `currentColor` zeichnen, keine festen Farben.
- Keinen Hintergrund zeichnen (kein weißes Rechteck).
- Dieser Block sorgt für die richtige Farbe, wenn die Datei alleine angezeigt
  wird (z.B. auf GitHub):

```xml
<style>
    :root { color: #000; }
    @media (prefers-color-scheme: dark) { :root { color: #fff; } }
    .l { stroke: currentColor; stroke-width: 2; fill: none; }
    .d { fill: currentColor; }
    text { fill: currentColor; font: 22px sans-serif; }
</style>
```

Auf der Webseite wird das SVG direkt in die Seite eingebettet und übernimmt die
Textfarbe der Seite. So folgt es auch dem Hell/Dunkel Schalter.

## Einschränkungen

Siehe
[`markdown-it-plugin-svg-inline.js`](../src/components/markdown-it-plugins/markdown-it-plugin-svg-inline.js):

- Im `<style>` Block funktionieren nur einfache Selektoren: `.klasse` und `tag`.
- Die Regeln werden als `style` Attribut gesetzt und haben damit Vorrang vor
  Attributen wie `font-size="16"`. Abweichungen deshalb auch als Klasse anlegen.
- `<title>` und `<desc>` mit `id` angeben und mit
  `role="img" aria-labelledby="t d"` verknüpfen.
- Das Einbetten funktioniert in der `readme.md` von Bauteilen und Themen, nicht in
  der `readme.md` eines Beispiels.
- Beim Entwickeln (`yarn dev`): wird nur das SVG geändert, die zugehörige
  `readme.md` einmal neu speichern, sonst bleibt die alte Version sichtbar.
