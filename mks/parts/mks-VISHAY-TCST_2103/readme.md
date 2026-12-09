---
title: 'Lichtschranke'
date: "2018-10-01T13:28:21.000Z"
tags: 
  - "sensor"
coverImage: "14_lichtschranke.avif"
material_number: "14"
material_type: "input"
material_short_descr: "Gabel-Lichtschranke TCST 2103 Vishay"
manufacture: "VISCHAY"
manufacture_url: "https://www.vishay.com/"
repo_name: "mks-VISHAY-TCST_2103"
product_url: "https://www.vishay.com/en/product/81147/"
clone_url: "https://github.com/Make-Your-School/mks-VISHAY-TCST_2103.git"
repo_prefix: "mks"
repo_part: "TCST_2103"
embedded_example_file: "examples/Lichtschranke-minimal/Lichtschranke-minimal.ino"
status: 'active'
difficulty: 'advanced'
---


# Lichtschranke

![Lichtschranke](./14_lichtschranke.avif)

## Beschreibung
Die Gabellichtschranke funktioniert wie eine klassische Lichtschranke in einer kompakten Bauweise. Das Modul erkennt, sobald die Lichtschranke zwischen den zwei integrierten Dioden durch einen lichtundurchlässigen Gegenstand unterbrochen wird.

Die Lichtschranke kommuniziert über einen digitalen Pin und gibt entweder „High” oder „Low” aus, abhängig davon, ob der Lichtstrahl durchgelassen oder unterbrochen wird.

Ein üblicher Anwendungsfall ist ein Rotationssensor. Dabei wird eine drehende Achse mit einer gelöcherten Scheibe versehen, die durch die Lichtschranke dreht. Die Lichtschranke erfasst die einzelnen Löcher der Drehscheibe. Eine zeitgleiche Zeitmessung ermittelt schließlich die Drehgeschwindigkeit.

In welchen Bereichen man eine Lichtschranke einsetzen kann, lässt sich mithilfe von Suchmaschinen herausfinden (durch die Eingabe der Komponentenbezeichnung und dem verwendeten Mikrocontroller).



## Anschließen

![Schaltplan: Gabel-Lichtschranke TCST 2103 am Arduino](./schaltplan.svg)

Sender (IR-LED):

- `+` über einen 220 Ω Widerstand (R1) mit 5V verbinden
- `E` mit GND verbinden

Empfänger (Foto-Transistor):

- `+` mit Pin D2 verbinden
- `+` außerdem über einen 10 kΩ Widerstand (R2) mit 5V verbinden
- `D` mit GND verbinden

> **Achtung:** die LED immer nur mit Vorwiderstand anschließen - sonst geht sie kaputt.



## Beispiele

!!!show-examples:./examples/



<!-- infolist -->

## Wichtige Links für die ersten Schritte:

- [Datenblatt](https://asset.conrad.com/media10/add/160267/c1/-/en/000184250DS01/datenblatt-184250-vishay-gabel-lichtschranke-tcst-2103-tcst-2103-1-st.pdf)

## Projektbeispiele:

- [Funduino - Lichtschranke](https://funduino.de/arduino-lichtschranke)
- [Arduino Projekte - Drehgeschwindigkeitsmessung](https://arduino-projekte.info/drehzahlmesser/)
- [Youtube - Geschwindigkeitsmessung](https://www.youtube.com/watch?v=iMvzBdijVwU)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)



