# Neue Themen-Seite hinzufügen

Themen-Seiten sind kurze Erklärungen zu allgemeinen Dingen, die zu keinem einzelnen Bauteil gehören,
z.B. Breadboard oder serieller Monitor. Auf der Seite stehen sie unter **Grundlagen**.

Anders als Bauteile haben Themen kein eigenes Repository: sie liegen direkt hier in
[`public/mks/topics/`](../public/mks/topics/).

## Ordner anlegen

Jedes Thema bekommt einen eigenen Ordner. Alle Bilder und Beispiele liegen mit darin:

```text
public/mks/topics/
└── SerialMonitor/
    ├── readme.md
    ├── ide-serial-monitor-opened.png
    └── examples/
        └── Serieller_Monitor-minimal/
            └── Serieller_Monitor-minimal.ino
```

Der Ordnername wird Teil der Adresse (`/topics/SerialMonitor`). Verwende ihn ohne Leerzeichen und Umlaute.

## `readme.md` schreiben

```markdown
---
title: Serieller Monitor
keywords: [Serieller Monitor, seriellen Monitor, Serial Monitor]
---

# Serieller Monitor

Dieser Text erscheint im Tool-Tip und oben auf der Seite.

<!-- more_details -->

Dieser Text steht nur auf der ganzen Seite.
```

- `title`: Name in der Übersicht und im Browser-Tab.
- `keywords`: Wörter, die einen Tool-Tip bekommen sollen.
- Der Text bis `<!-- more_details -->` ist der Tool-Tip. Halte ihn kurz.
  Fehlt die Zeile, zeigt der Tool-Tip nur den Titel.

## Stichwörter

Überall, wo ein Stichwort in den Texten vorkommt, erscheint automatisch ein Tool-Tip mit einem Link auf die Themen-Seite.

- Der Ordnername ist immer ein Stichwort, weitere stehen in `keywords`.
- Groß-/Kleinschreibung zählt und gebeugte Formen müssen einzeln aufgeführt werden.
- Wähle eindeutige Wörter. `Grove` alleine würde z.B. hunderte Stellen markieren.
- Nicht ersetzt wird in Überschriften, Links, `Code` und auf der Seite selbst.
- Unterseiten von Bauteilen (weitere `.md`-Dateien neben der `readme.md`) bekommen keine Tool-Tips.

## Inhalte

### Bilder

Bilder relativ zum Ordner einbinden und immer mit Beschreibung:

```markdown
![Werkzeugleiste der Arduino IDE](./toolbar.png)
```

Bitte nur Bilder verwenden, die du veröffentlichen darfst, und Quelle und Lizenz angeben.

### SVG-Bilder mit Hover-Effekt

In SVG-Bildern sind Elemente mit `class="hover-show"` nur sichtbar, wenn man mit der Maus über das Bild fährt
oder darauf tippt. Beispiel: [`Breadboard/breadboard.svg`](../public/mks/topics/Breadboard/breadboard.svg)
zeigt so die Verbindungen.

```xml
<g class="hover-show">
    <!-- z.B. die Verbindungslinien -->
</g>
```

### Code-Beispiele

Wie bei den Bauteilen: jedes Beispiel in einen eigenen Unterordner von `examples/`,
die Datei heißt wie der Ordner (oder `main`). Eingebunden werden alle mit:

```markdown
!!!show-examples:./examples/
```

Vor und nach dieser Zeile muss eine Leerzeile stehen.

### Links auf andere Seiten

```markdown
[Grove Shield](/part/mks-SeeedStudio-Grove_Base_Shield_V2/)
[Breadboard](/topics/Breadboard)
```

## Testen

Mit `yarn dev` starten (siehe [dev.md](./technical/dev.md)).

Ein neues Thema und Änderungen an der `readme.md` lädt `yarn dev` von allein.
Die Tool-Tips auf anderen Seiten (Stichwörter) kennen ein neues Thema aber erst nach einem Neustart
von `yarn dev`. Das gilt nur für die Entwicklung, im Build ist alles dabei.
