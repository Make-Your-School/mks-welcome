---
title: 'Infrarot-Empfänger'
date: '2018-10-01T13:45:07.000Z'
tags:
    - 'sensor'
coverImage: '16_infrarot_empfaenger.avif'
material_number: '16'
material_type: 'input'
material_short_descr: 'Seeed Studio Grove – Infrared Receiver'
manufacture: 'Seeed Studio'
manufacture_url: 'https://www.seeedstudio.com/'
repo_name: 'mks-SeeedStudio-Grove_Infrared_Receiver'
product_url: 'https://wiki.seeedstudio.com/Grove-Infrared_Receiver/'
clone_url: 'https://github.com/Make-Your-School/mks-SeeedStudio-Grove_Infrared_Receiver.git'
repo_prefix: 'mks'
repo_part: 'Grove_Infrared_Receiver'
embedded_example_file: 'examples/Infrarot_Empfaenger-minimal/Infrarot_Empfaenger-minimal.ino'
arduino_libraries:
    - 'IRremote'
status: 'active'
difficulty: 'expert'
---

# Infrarot-Empfänger

![Infrarot-Empfänger](./16_infrarot_empfaenger.avif)

## Beschreibung

Der Infrarot-Empfänger wird zu Empfangen von Signalen über infrarotes Licht eingesetzt.
Als Partner kommt meist der [Grove Infrarot-Sender](/part/mks-SeeedStudio-Grove_Infrared_Emitter) zum Einsatz, der die Signale generiert.
Die maximale Reichweite beträgt ca. 10m.
Der Empfänger kann direkt oder mithilfe des [Grove Shields](/part/mks-SeeedStudio-Grove_Base_Shield_V2/) an einen Arduino oder [Raspberry Pi](/part/mks-Raspberry_Pi-4B/) angeschlossen werden.
Er wird hierbei über einen digitalen Pin eingelesen.

Infrarot-Emitter und Infrarot-Empfänger können kombiniert als Signalübertragung genutzt werden oder auch als Lichtschranke verwendet werden.
Der Infrarot-Empfänger kann ebenfalls eingesetzt werden, um _normale_ Fernseh-Fernbedienungen zu empfangen.

## Beispiele

!!!show-examples:./examples/

<!-- infolist -->

## Wichtige Links für die ersten Schritte:

- [Seeed Studio Wiki](http://wiki.seeedstudio.com/Grove-Infrared_Receiver/) [- IR Empfänger](http://wiki.seeedstudio.com/Grove-Infrared_Receiver/)
- [Sparkfun-Grundlagen IR Übertragung (englisch)](https://learn.sparkfun.com/tutorials/ir-communication/all)

## Projektbeispiele:

- [Hackster - Infrarot Übertragung](https://www.hackster.io/ctroberts/ir-launchpad-to-launchpad-communication-0dd109)
- [Nikolaus Lueneburg - IR Module](https://www.nikolaus-lueneburg.de/2014/10/arduino-infrarot-sende-und-empfangsmodul-teil-1/)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [GitHub-Repository: Infrarot-Emitter und -Empfänger](https://github.com/MakeYourSchool/15-16-Infrarot-Emitter-und-Empfaenger)
