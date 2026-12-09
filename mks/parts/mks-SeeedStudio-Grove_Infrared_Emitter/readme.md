---
title: 'Infrarot-Emitter'
date: '2018-10-01T13:29:36.000Z'
tags:
    - 'output'
coverImage: '15_infrarot_emitter.avif'
material_number: '15'
material_type: 'output'
material_short_descr: 'Seeed Studio Grove – Infrared Emitter'
manufacture: 'Seeed Studio'
manufacture_url: 'https://www.seeedstudio.com/'
repo_name: 'mks-SeeedStudio-Grove_Infrared_Emitter'
repo_prefix: 'mks'
repo_manufacture: 'SeeedStudio'
repo_part: 'Grove_Infrared_Emitter'
product_url: 'https://wiki.seeedstudio.com/Grove-Infrared_Emitter/'
clone_url: 'https://github.com/Make-Your-School/mks-SeeedStudio-Grove_Infrared_Emitter.git'
embedded_example_file: 'examples/Infrarot_Emitter-minimal/Infrarot_Emitter-minimal.ino'
arduino_libraries:
    - 'IRremote'
status: 'active'
difficulty: 'expert'
---

# Infrarot-Emitter

![Infrarot-Emitter](./15_infrarot_emitter.avif)

## Beschreibung

Der Infrarot Emitter wird zur Übertragung von Signalen über infrarotes Licht eingesetzt.
Als Partner kommt der [Infrarot-Empfänger](/part/mks-SeeedStudio-Grove_Infrared_Receiver) zum Einsatz, der die Signale empfängt.
Die Leuchtdiode strahlt in einer Wellenlänge von 940nm und kann nicht nur zum Bestrahlen des entsprechenden Empfängers genutzt werden, sondern ebenfalls als Infrarot-Fernbedienung von anderen Geräten eingesetzt werden.
Die maximale Reichweite beträgt ca. 10m.
Der Emitter kann direkt oder mithilfe des [Grove Shields](/part/mks-SeeedStudio-Grove_Base_Shield_V2/) an einen Arduino oder [Raspberry Pi](/part/mks-Raspberry_Pi-4B/) angeschlossen werden.
Er wird hierbei über einen digitalen Pin angesteuert.

Infrarot-Emitter und Infrarot-Empfänger können kombiniert als Signalübertragung genutzt werden oder auch als Lichtschranke verwendet werden.
Ein Beispiel dafür (_Infrarot Lichtschranke_) findest du beim [Infrarot-Empfänger](/part/mks-SeeedStudio-Grove_Infrared_Receiver).

## Beispiele

!!!show-examples:./examples/

<!-- infolist -->

## Wichtige Links für die ersten Schritte:

- [Seeed Studio Wiki](http://wiki.seeedstudio.com/Grove-Infrared_Emitter/) [- IR Emitter](http://wiki.seeedstudio.com/Grove-Infrared_Emitter/)
- [Sparkfun - Grundlagen IR Übertragung](https://learn.sparkfun.com/tutorials/ir-communication/all) [(englisch)](https://learn.sparkfun.com/tutorials/ir-communication/all)

## Projektbeispiele:

- [Hackster - Infrarot Übertragung](https://www.hackster.io/ctroberts/ir-launchpad-to-launchpad-communication-0dd109)
- [Nikolaus Lueneburg - IR Module](https://www.nikolaus-lueneburg.de/2014/10/arduino-infrarot-sende-und-empfangsmodul-teil-1/)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [GitHub-Repository: Infrarot-Emitter und -Empfänger](https://github.com/MakeYourSchool/15-16-Infrarot-Emitter-und-Empfaenger)
