---
title: Bibliotheken
keywords: [Bibliothek, Bibliotheken, Library, Libraries, Bibliotheksverwalter, Library-Manager]
---

# Bibliotheken

Eine Bibliothek ist fertiger Code von anderen Leuten. Du kannst ihn in deinem Programm benutzen, ohne ihn selbst zu schreiben.

<!-- more_details -->

Viele Bauteile brauchen eine Bibliothek, damit du sie leicht ansteuern kannst. Der Code für ein Display oder einen GPS-Empfänger ist zum Beispiel ziemlich lang. Mit der Bibliothek reicht oft eine Zeile.

## Die MakeYourSchool Bibliothek

Die Bibliothek `MakeYourSchool` machst du **einmal** am Anfang. Danach hast du zwei Dinge:

- alle Bibliotheken, die die Beispiele auf dieser Seite brauchen, sind schon installiert
- alle Beispiele der Bauteile sind direkt in der Arduino IDE zu finden

So installierst du sie:

1. Klicke am linken Rand der Arduino IDE auf den Knopf mit dem Büchersymbol. Das ist der Bibliotheksverwalter.
2. Gib oben in die Suchleiste `MakeYourSchool` ein.
3. Klicke auf `Installieren`.
4. Die IDE fragt, ob sie die Bibliotheken installieren soll, die dazugehören. Klicke auf `Alle installieren` (englisch: `Install all`).

### Beispiele finden

Unter `Datei` → `Beispiele` → `MakeYourSchool` gibt es für jedes Bauteil einen Ordner. Darin liegen die Beispiele, zum Beispiel:

`Datei` → `Beispiele` → `MakeYourSchool` → `taster-knopf` → `Taster-minimal`

Die Ordner heißen wie die kurze Adresse des Bauteils auf dieser Seite. Der Name des Beispiels beginnt mit dem Bauteil. Dahinter steht, was das Beispiel macht. Das einfachste Beispiel heißt immer `…-minimal`.

Findest du die Beispiele nicht, starte die Arduino IDE einmal neu.

## Eine einzelne Bibliothek installieren

Brauchst du nur eine bestimmte Bibliothek, geht es genauso:

1. Klicke am linken Rand auf den Knopf mit dem Büchersymbol.
2. Gib den Namen in die Suchleiste ein, zum Beispiel `Grove - LCD RGB Backlight`.
3. Klicke bei der richtigen Bibliothek auf `Installieren`.

Beim Bauteil und bei jedem Beispiel steht, welche Bibliothek es braucht.

> [!wichtig]
> Achte darauf, genau die Bibliothek zu verwenden, die beim jeweiligen Sensor oder Aktor genannt ist.
>
> Es gibt viele Bibliotheken, die ähnlich heißen, aber nicht gleich sind.
> Unsere Empfehlung ist mit dem dazugehörigen Beispiel getestet.

## Wenn etwas nicht klappt

- Steht im unteren Fenster `No such file or directory` und der Name einer Datei, fehlt eine Bibliothek. Installiere sie, wie oben beschrieben.
- Gibt es mehrere Treffer in der Suche, nimm den mit genau dem Namen, der beim Bauteil steht.
- Ein Beispiel läuft nur mit einer älteren Version der Bibliothek? Dann melde dich bei uns. Wir testen die Beispiele mit der aktuellen Version.
