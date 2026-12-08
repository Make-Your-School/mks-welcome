---
title: Arduino IDE
keywords: [Arduino IDE, Arduino-IDE]
---

# Arduino IDE

Die Arduino IDE ist das Programm, mit dem du Code für deinen Mikrocontroller schreibst und auf das Board lädst.

<!-- more_details -->

![Arduino IDE](./IDE.png)

## Installieren

Falls sie noch nicht auf deinem Computer ist, lade sie von der [Arduino Webseite](https://www.arduino.cc/en/software) herunter.

## Board und Port auswählen

1. Verbinde das Board per USB-Kabel mit dem Computer.
2. Wähle unter `Werkzeuge` → `Board` dein Board aus.
3. Wähle unter `Werkzeuge` → `Port` den Anschluss aus, an dem das Board steckt.

## Die wichtigsten Knöpfe

![Werkzeugleiste der Arduino IDE mit den Knöpfen zum Überprüfen, Hochladen und für den seriellen Monitor](./toolbar.png)

- **Haken** (Überprüfen): prüft, ob dein Code Fehler enthält.
- **Pfeil** (Hochladen): übersetzt den Code und lädt ihn auf das Board.
- **Lupe** (oben rechts): öffnet den seriellen Monitor.

## Aufbau eines Programms

Ein Arduino-Programm heißt _Sketch_ und hat immer zwei Teile:

```cpp
void setup() {
    // wird einmal beim Start ausgeführt
}

void loop() {
    // wird danach immer wieder ausgeführt
}
```

## Beispiele und Bibliotheken

- Unter `Datei` → `Beispiele` findest du fertige Programme zum Ausprobieren.
- Manche Bauteile brauchen eine _Bibliothek_ (zusätzlichen Code). Du installierst sie unter `Werkzeuge` → `Bibliotheken verwalten`.

> [!wichtig]
> Achte darauf, genau die Bibliothek zu verwenden, die in der Beschreibung bei dem jeweiligen Sensor/Aktor genannt ist.
>
> Es gibt durchaus viele Bibliotheken, die ähnlich sind - allerdings eben nicht identisch.
> Unsere Empfehlung ist jeweils mit dem dazugehörigen Beispiel getestet.

## Wenn etwas nicht klappt

- Lies die Fehlermeldung im unteren Fenster. Oft steht dort die Zeile mit dem Fehler.
- Prüfe, ob Board und Port richtig ausgewählt sind.
- Probiere ein anderes USB-Kabel: Manche Kabel können nur laden und keine Daten übertragen.
