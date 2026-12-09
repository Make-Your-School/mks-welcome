# Konventionen für Beispiele

Gilt für die Beispiele der Bauteile und Themen.

In die Beispiele gehört nur getesteter Code (mit der Hardware ausprobiert).
Ausnahmen werden in der `readme.md` des Beispiels gekennzeichnet:

```markdown
> **Hinweis:** dieses Beispiel wurde noch nicht mit einem GPS Modul getestet.
```

Vorlagen:

- [`mks-generic-Taster/examples/Taster-minimal`](../public/mks/parts/mks-generic-Taster/examples/Taster-minimal)
- [`mks-SpectraSymbol-Flex_Sensor_v1/examples/Biegesensor-minimal`](../public/mks/parts/mks-SpectraSymbol-Flex_Sensor_v1/examples/Biegesensor-minimal)

## Übersicht: was fehlt noch?

```bash
yarn check:examples
```

listet fehlende Beispiele, Beispiele ohne `readme.md` und die als ungetestet
markierten. Nach jedem Deploy aktualisiert die CI damit das Issue
*Examples: missing or untested*. Sind alle erledigt, wird es geschlossen.

Damit ein Beispiel als ungetestet erkannt wird, muss die Zeile mit
`**Hinweis:**` beginnen und `noch nicht ... getestet` enthalten.

Wie man ein Beispiel mit der Hardware testet: [technical/hardware-test.md](./technical/hardware-test.md) (English).

## Kompilieren prüfen

```bash
ARDUINO_CLI=/pfad/zu/arduino-cli yarn check:compile
# nur einen Teil:
yarn check:compile GPS
```

kompiliert alle angezeigten Sketche. `ARDUINO_CLI` ist nur nötig, wenn das
`arduino-cli` nicht im `PATH` liegt. Das ersetzt nicht den Test mit der Hardware.

## Ordner

```text
examples/
    Teil-minimal/
        Teil-minimal.ino
        readme.md
```

Jedes Beispiel hat einen eigenen Ordner mit gleichnamigem Sketch und einer
`readme.md`. Ordner mit `dev` oder `old` im Namen werden nicht angezeigt.

### Namen

`Teil-Beschreibung`, zum Beispiel `Taster-minimal` oder `Servomotor-Kalibrieren`:

- Vor dem `-` steht der Name des Bauteils, wie im Materialkoffer (aus dem
  `title` der `readme.md`, ohne Umlaute). Hinter dem `-` steht, was das
  Beispiel macht. Genau ein `-` im Namen, damit man beides trennen kann.
- Wörter innerhalb einer Hälfte mit `_` verbinden oder zusammenschreiben:
  `Taster-externe_LED`, `Schrittmotor-mitGrossemMotortreiber`.
- Das einfachste Beispiel heißt `…-minimal`.
- Erlaubt sind nur `A-Z a-z 0-9 _ -`. Die Arduino IDE verlangt, dass Ordner und
  Sketch gleich heißen, und mag keine Umlaute oder Leerzeichen.
- Kurz halten. Der Name soll im Tab der Arduino IDE lesbar bleiben.
- Der Name muss nur innerhalb eines Bauteils eindeutig sein. Welches Bauteil
  genau gemeint ist, steht in der `readme.md` des Bauteils und im Ordner des
  Bauteils in der MakeYourSchool Bibliothek (`mks-library`).

## Sketch

### Kopf

Drei Zeilen: was macht das Beispiel, der Verweis auf die Anleitung und der genaue
Name des Bauteils (der Name des Repositories). Wer nur den Sketch hat, weiß so,
für welches Bauteil er gedacht ist.

```cpp
// minimal Beispiel um einen Taster abzufragen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-Taster
```

Keine Anleitung im Sketch - die steht in der `readme.md`.
Lizenz-, Autor\*innen- und Quellen-Angaben bleiben im Sketch (unter dem Kopf).

### Stil

- Namen und Kommentare auf Deutsch. Viele Schüler\*innen tun sich mit Englisch
  schwer - es soll keine zusätzliche Hürde sein.
    - Eigene Namen (Funktionen, Variablen, Konstanten) immer auf Deutsch:
      `istMagnetDa`, `leseMaximalWert`.
    - Namen von Arduino und Libraries bleiben wie sie sind. Ist einer nicht
      selbsterklärend, steht darüber ein deutscher Kommentar, z.B.
      `// lese den Pin: HIGH oder LOW` vor `digitalRead`.
    - Geläufige Fachwörter wie `Pin` und `LED` sind in Namen in Ordnung.
    - Keine deutschen Ersatz-Funktionen für Arduino Befehle.
- Einrückung mit 4 Leerzeichen, `{` am Ende der Zeile.
- Pins als Konstanten mit sprechendem Namen in `camelCase`:
  `const int sensorPin = A0;`
- Werte, die man anpassen soll, ebenfalls als Konstanten oben im Sketch.
- Kurze Kommentare, die erklären was passiert.
- Kommentare immer in einer eigenen Zeile.
- Berechnete Werte auf den erlaubten Bereich begrenzen (`constrain`),
  `map` alleine tut das nicht.

### Serieller Monitor

- Immer `115200`. Ausnahme: die Verbindung zu einem Modul (z.B. GPS, RFID,
  Bluetooth) nutzt die Geschwindigkeit des Moduls.
- `setup()` beginnt so (mit dem Namen des Sketches):

```cpp
void setup() {
    delay(500);
    Serial.begin(115200);
    unsigned long startZeit = millis();
    while ((!Serial) && ((millis() - startZeit) < 6000)) {
        // warte bis der computer sich mit dem Arduino Seriell verbunden hat.
        // oder mache nach über 6s warten ohne Verbindung weiter.
        1;
    }
    delay(500);
    Serial.println("Teil-minimal.ino");
}
```

- Ausgaben beschriften.
- Messwerte so ausgeben, dass sie auch der Serielle Plotter zeichnen kann:
    - `Name:Wert`, ohne Leerzeichen, z.B. `Helligkeit:412`
    - mehrere Werte in einer Zeile mit Komma trennen: `Sensor:712,Helligkeit:15`
    - Einheiten gehören in den Namen, nicht hinter den Wert: `Abstand_cm:23`
    - Umlaute sind in Ordnung.
    - Im `readme.md` des Beispiels auf den Seriellen Plotter hinweisen.
- Ereignisse und Zustände als Text ausgeben, z.B. `Magnet erkannt`.

## readme.md des Beispiels

```markdown
# Titel

Ein Satz: was passiert.

- schließe ... an Pin D2 auf dem Grove Shield an
- lade den Beispiel-Code auf den Arduino
- ...

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint ...
```

- Mit `du` anreden.
- Den Abschnitt _Serieller Monitor_ weglassen, wenn nichts ausgegeben wird.
- Libraries nennen, die installiert werden müssen. Von der aktuellen Version
  ausgehen - keine Hinweise zu alten Versionen.
  Der Name steht auch im Feld `arduino_libraries` in der `readme.md` des Bauteils
  (siehe [neues_bauteil_hinzufuegen.md](./neues_bauteil_hinzufuegen.md)).
    - Genau der Name aus dem Bibliotheksverwalter, eine Zeile pro Bibliothek:
      `- installiere die Bibliothek `Grove - LCD RGB Backlight` (siehe [Bibliotheken](/topics/Bibliotheken))`
    - Wie man eine Bibliothek installiert, steht nur auf der Seite
      [Bibliotheken](/topics/Bibliotheken). Nicht in jedem Beispiel wiederholen.

## Anschließen

Ist eine Schaltung nötig, um das Bauteil überhaupt benutzen zu können, gehört
sie in die `readme.md` des Bauteils (Abschnitt `## Anschließen`), mit
[Schaltplan](./technical/schematics.md) (English). Das Beispiel verweist nur darauf.
