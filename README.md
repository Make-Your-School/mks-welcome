# Make Your School - Material

Dieses Repository beinhaltet die Dokumentation zu allen technischen Materialien im Projekt Make Your School.

Eine gerenderte Version gibt es unter:
https://materialkoffer.makeyourschool.de/

Stöbere gern in den verschiedenen Unterordnern bzw. Sub-Repositories - für jedes Bauteil gibt es hier ein Repository:
https://github.com/orgs/Make-Your-School/repositories?q=mks-

## Struktur

Die Übersichtsseite liegt im Ordner [`public/mks/`](./public/mks/readme.md).
Darunter findest du die verschiedenen Bauteile im Ordner [`public/mks/parts/`](./public/mks/parts/).
Jedes Bauteil liegt in einem eigenen Repository, das hier als git submodule eingebunden ist.

Im Ordner [`public/mks/abbr/`](./public/mks/abbr/) findest du die Tool-Tip-Wörter (abbreviations / Abkürzungen).
Alle diese hier verfügbaren Abkürzungen werden automatisch auf der gerenderten Seite mit den Tool-Tips ergänzt.
Der Inhalt der Tooltips ist dann der gerenderte Inhalt aus dem jeweils entsprechenden File.

Im Ordner [`public/mks/topics/`](./public/mks/topics/) findest du kurze Erklär-Seiten zu allgemeinen Themen (Breadboard, serieller Monitor, ...).
Jede Seite hat einen eigenen Unterordner mit einer `readme.md` und den dazugehörigen Bildern.
Wie bei den Abkürzungen werden die Stichwörter automatisch mit einem Tool-Tip ergänzt, der auf die ganze Seite verlinkt.
Details: [docu/neues_thema_hinzufuegen.md](./docu/neues_thema_hinzufuegen.md)

Im Ordner [`public/mks/tags/`](./public/mks/tags/) findest du die Erklärungen für alle _Funktions-Gruppen_ / tags
(momentan noch ungenutzt.)

- [`public/`](./public/)
    - [`mks/`](./public/mks/)
        - [`parts/`](./public/mks/parts/)
            - [`mks-SeeedStudio-Grove_Ultrasonic_Ranger`](./public/mks/parts/mks-SeeedStudio-Grove_Ultrasonic_Ranger/)
                - [`readme.md`](./public/mks/parts/mks-SeeedStudio-Grove_Ultrasonic_Ranger/readme.md)
            - [`mks-generic-Endschalter`](./public/mks/parts/mks-generic-Endschalter/)
                - [`readme.md`](./public/mks/parts/mks-generic-Endschalter/readme.md)
            - [`mks-generic-Taster`](./public/mks/parts/mks-generic-Taster/)
                - [`readme.md`](./public/mks/parts/mks-generic-Taster/readme.md)
            - ...
        - [`topics/`](./public/mks/topics/)
            - [`Breadboard/`](./public/mks/topics/Breadboard)
                - [`readme.md`](./public/mks/topics/Breadboard/readme.md)
            - ...
        - [`tags/`](./public/mks/tags/)
            - [`Entfernung/`](./public/mks/tags/Entfernung)
                - [`readme.md`](./public/mks/tags/Entfernung/readme.md)
            - [`Taster_Schalter/`](./public/mks/tags/Taster_Schalter)
                - [`readme.md`](./public/mks/tags/Taster_Schalter/readme.md)
            - ...
        - [`abbr/`](./public/mks/abbr/)
            - [`UART.md`](./public/mks/abbr/UART.md)
            - ...

## contributions

### mks-welcome Struktur & Inhalt

Du hast eine Idee zu einer Verbesserung der Struktur oder des Inhalts?
Dann schreibe uns bitte im [issues-tracker](https://github.com/Make-Your-School/mks-welcome/issues)

### Bauteilspezifisch Inhalt/Code

Wenn es ein spezifisches Bauteil betrifft, bitte im Bauteil-eigenen Repository ein issue erstellen:
In der gerenderten Seite ist das jeweilige Bauteil-Repository ganz am Ende der Seite mit dem Text `edit source` verlinkt.

Mehr infos zu diesem Prozess findest du in [docu/contributions.md](./docu/contributions.md)

### Bauteil hinzufügen

[docu/neues_bauteil_hinzufuegen.md](./docu/neues_bauteil_hinzufuegen.md)

### Themen-Seite hinzufügen

[docu/neues_thema_hinzufuegen.md](./docu/neues_thema_hinzufuegen.md)

### Beispiele schreiben

[docu/beispiele.md](./docu/beispiele.md)

### Schaltpläne zeichnen

[docu/technical/schematics.md](./docu/technical/schematics.md)

### Bibliothek `MakeYourSchool`

Die Arduino Bibliothek mit allen Beispielen und den Bibliotheken, die sie brauchen,
wird aus diesem Repository erzeugt (Repository [mks-library](https://github.com/Make-Your-School/mks-library)):
[docu/technical/library.md](./docu/technical/library.md)

## DEV

Für development des renderings an sich, siehe [./docu/technical/dev.md](./docu/technical/dev.md)
