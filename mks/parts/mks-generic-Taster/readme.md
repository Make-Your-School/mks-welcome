---
title: 'Taster/Knopf'
date: '2018-10-01T14:48:30.000Z'
tags:
    - 'input'
    - 'sensor'
    - 'button'
    - 'momentary'
coverImage: '59_taster_knopf.avif'
material_number: '59'
material_type: 'input'
manufacture: 'Generic'
repo_name: 'generic-Taster'
repo_prefix: 'mks'
repo_manufacture: 'generic'
repo_part: 'Taster'
clone_url: 'https://github.com/Make-Your-School/mks-generic-Taster.git'
embedded_example_file: 'examples/Taster_minimal/Taster_minimal.ino'
status: 'active'
difficulty: 'advanced'
---

# Taster/Knopf

![Taster/Knopf](./59_taster_knopf.avif)

## Beschreibung

Taster oder auch Knöpfe sind eine sehr einfache Eingabemöglichkeit für Elektronik-Projekte und funktionieren ähnlich wie man es zuhause von Knöpfen von der Waschmaschine oder dem Geschirrspüler kennt. Dahinter verbirgt sich nichts Kompliziertes: Der Taster stellt eine elektrische Verbindung her, Strom fließt und der Computer (Arduino in unserem Fall) merkt, dass etwas passiert ist.

Diese Taster brauchen ein paar Kabel, damit sie benutzt werden können. Einen externen Widerstand brauchst du nicht: Der Arduino hat dafür einen eingebauten (siehe unten). Schneller geht es mit dem [Taster/Knopf (Platine)](/mks-welcome/part/mks-SeeedStudio-Grove_Button), den man direkt per Grove-Kabel anschließen kann.

![Taster/Knopf](./taster2jpg.avif)

@[youtube](https://www.youtube.com/watch?v=ITsk6dPSsqA)

## Aufbau

Um diesen Taster zu nutzen, braucht es noch:

- Ein Breadboard
- Zwei Jumperkabel (male/male)

So bekommt man ihn zum Laufen:

1. Stecke den Taster so auf das Breadboard:  
   ![Taster auf Breadboard Nah](./taster-nah2.avif)
1. Verbinde die beiden Kabel mit dem Taster und den Arduino wie auf diesem Diagramm. Achte darauf die Pins `GND` und `4` zu nutzen. Achte dabei darauf, dass die Beine diagonal gegenüber angeschlossen werden. Mehr dazu unten.
   ![Diagramm](./diagram.avif)
1. Füge dann den Code von unten ein. Mit dem Code kannst du testen, ob der Schalter funktioniert und der Arduino ihn erkennt.
1. Öffne den **Serial Monitor** auf dem Laptop. Gehe dazu unter `Werkzeuge` oben im Menü und klicke auf `Serieller Monitor`. Dann öffnet sich unten ein Bereich, in dem dir der Zustand des Tasters angezeigt wird.

### Schaltdiagramm des Tasters

![Anschlüsse des Tasters](./button-pins.avif)

![Schaltdiagramm](./schaltdiagramm.svg)

Der Taster ist so wie im Bild aufgebaut. Wenn man also zwei Beine gegenüber anschließt, fließt der Strom immer durch den Taster hindurch, auch wenn er nicht gedrückt ist.
Um etwas zu schalten gehen also nur diagonale Verbindungen (A <-> C oder B <-> D), oder U-Verbindungen (A <-> B und C <-> D).

### Warum braucht es einen PullUp-Widerstand?

Der Mikrocontroller kann nur erkennen, ob an einem Pin `HIGH` oder `LOW` anliegt: also ob der Pin mit `5V` oder mit `GND` _verbunden_ ist.

Bei uns verbindet der Taster den Pin mit `GND`, wenn man ihn drückt.
Doch in welchem Zustand befindet sich der Pin, wenn der Taster **nicht** gedrückt ist?  
Unklar bzw. undefiniert: Der Pin „schwebt" und liest zufällige Werte (er fängt Störungen auf). Genau hier braucht es eine Lösung.

Wir verbinden den Pin mit `5V`.
Dann liegt der Pin an `5V` (`HIGH`), solange der Taster nicht gedrückt (offen) ist.
Wenn du den Taster drückst, wird der Pin mit `GND` verbunden (`LOW`).

Allerdings haben wir jetzt ein kleines Problem: Beim Drücken verbinden wir damit auch `5V` direkt mit `GND`:

![Schaltdiagramm: Kurzschluss ohne Widerstand](./schaltdiagramm-kurzschluss.svg)

Das ergibt einen Kurzschluss. Den wollen wir nicht haben.

Deshalb schalten wir einen hohen Widerstand (z. B. 10 kΩ) zwischen `5V` und Pin.
Wenn wir nun den Taster drücken, fließt nur ein sehr kleiner Strom durch den Widerstand. Der ist so klein, dass es kein Kurzschluss ist.
Ist der Taster nicht gedrückt, wird der Pin über den Widerstand nach `5V` _gezogen_. `5V` nennt man auch `HIGH` oder „oben". Deshalb heißt dieser Widerstand **Pull-up** (_hoch-ziehen_).

Zum Verstehen zeichnen wir den Widerstand hier extern ein. Im echten Aufbau übernimmt ihn der Arduino (siehe unten).

![Schaltdiagramm mit externem Pull-up-Widerstand](./schaltdiagramm-pullup.svg)

- Taster **offen**: Es fließt kein Strom, der Pin wird über den Widerstand nach `5V` gezogen → `HIGH`.
- Taster **gedrückt**: Der Pin ist direkt mit `GND` verbunden → `LOW`. Durch den Widerstand fließt nur ein kleiner Strom nach `GND`.

Da diese Funktion sehr oft gebraucht wird, hat der Mikrocontroller genau so einen PullUp schon eingebaut. Diesen kann man per Code _an- und ausschalten_:
Sobald man den digitalen Pin in den Modus `INPUT_PULLUP` schaltet (im Gegensatz zum normalen `INPUT`), wird dieser interne Widerstand (typisch ca. 20–50 kΩ) eingeschaltet.

**Achtung, die Logik ist umgedreht:** Mit `INPUT_PULLUP` liest der Pin `LOW`, wenn der Taster **gedrückt** ist, und `HIGH`, wenn er **nicht gedrückt** ist.

Siehe auch die [Arduino Reference - pinMode](https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/)

## Beispiele

!!!show-examples:./examples/

<!-- infolist -->

## Weitere Informationen

- [Taster/Knopf (Platine)](/mks-welcome/part/mks-SeeedStudio-Grove_Button)
- [Adafruit Button-Sortiment](https://www.adafruit.com/product/1010)

## Projektbeispiele:

- [Funduino - Taster Tutorial](https://funduino.de/nr-5-taster-am-arduino)

## Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [Steckplatine (Breadboard) - Wikipedia Artikel](https://de.wikipedia.org/wiki/Steckplatine)
