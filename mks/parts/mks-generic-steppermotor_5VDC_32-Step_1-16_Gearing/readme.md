---
title: 'Schrittmotor'
date: "2018-10-02T07:00:52.000Z"
tags: 
  - "output"
coverImage: "40_schrittmotor.avif"
material_number: "40"
material_type: "output"
material_short_descr: "Small reduction stepper Motor"
manufacture: "Generic"
repo_name: "mks-generic-steppermotor_5VDC_32-Step_1-16_Gearing"
repo_prefix: "mks"
repo_manufacture: "generic"
repo_part: "steppermotor_5VDC_32-Step_1-16_Gearing"
product_url: "https://www.adafruit.com/product/858"
clone_url: "https://github.com/Make-Your-School/mks-generic-steppermotor_5VDC_32-Step_1-16_Gearing.git"
embedded_example_file: "examples/Schrittmotor-28BYJ_48/Schrittmotor-28BYJ_48.ino"
arduino_libraries:
    - 'Grove I2C Motor Driver v1.3'
    - 'Stepper'
status: 'active'
difficulty: 'advanced'
---


# Schrittmotor

![Schrittmotor](./40_schrittmotor.avif)

## Beschreibung

Ein Schrittmotor (englisch: *stepper motor*) wird immer mithilfe eines Motortreibers angesteuert. 
Er kann sehr genau positioniert werden, selbst ohne Sensoren, da er in einzelnen, unabhängig von äußeren Belastungen, immer gleichbleibenden Schritten weiterdreht (innerhalb der angegeben Belastungsgrenze). 
Praktisch bedeutet das: Der Mikrocontroller sendet an den Motortreiber die Richtung und die Anzahl an Schritten, die weitergedreht werden sollen. 
Solange man die Anfangsposition kennt und den Überblick der vorwärts und rückwärts gedrehten Schritten behält, ist die Position des Motors bekannt. 
Der Schrittmotor ist dadurch sehr präzise, dafür relative langsam.

Ein Schrittmotor kommt durch seine genaue und einfache Positionierbarkeit oft in der Bewegung von Maschinen oder Robotern zum Einsatz.

Du findest zwei Anleitungen, wie man Schrittmotoren benutzt auf dieser Seite weiter unten. Weitere Informationen sind beim [Motortreiber](/part/mks-SeeedStudio-Grove_I2C_Motor_Driver_V1.3/) Beispiel `Stepper-Motor` zusammengefasst.

## Video

Hier ist eine Übersicht, welche Motoren es gibt und was sie machen:
@[youtube](https://www.youtube.com/watch?v=wVxcmO2YuxA)




## Anleitung für den großen Motortreiber
1. Wie oben erwähnt, braucht dieser Motor einen Motortreiber. Überprüfe, ob dein Motortreiber so aussieht wie in diesem Bild. Falls ja, ist das die richtige Anleitung und gehe zu Schritt 2. Falls nein, dann gucke weiter unten weiter.  
![Das Bild des großen Motortreibers](./70_motortreiber.avif)
1. Nimm den [Motortreiber](/part/mks-SeeedStudio-Grove_I2C_Motor_Driver_V1.3/) und schließe ihn mit einem Grove-Kabel an eine `I2C`-Schnittstelle des Arduinos an. 
1. Verbinde den Schrittmotor mit dem Motortreiber wie auf dem Bild dargestellt. 
    Es gibt fünf Kabel und nur vier Pins: Das rote Kabel bleibt ohne Kontakt. (*steckt neben* dem Stecker)  
    ![Verbindung](./verbindung.avif)
1. prüfe das der Motortreiber vom Arduino mit Strom mit versorgt wird.
    dafür muss die Steckbrücke **neben** der Power-EingangsKlemme *gebrückt* sein.
    (z.B. mit einem *weiblich-weiblich* Jumper-Kabel)
<!-- 1. Schließe eine Batterie an den Motortreiber. Nimm dazu eine 9V-Blockbatterie und einen Batterieclip. Es sollte in etwa so aussehen:  
    ![Aufbau](./aufbau.avif) -->
1. Öffne die Arduino IDE und klicke am linken Rand auf das Symbol mit den Büchern (das ist der Bibliotheksverwalter). 
    - Suche nach `Grove I2C Motor Driver`
    - klicke anschließend auf Installieren
    - Das ist eine Bibliothek mit Code, mit der man den Motortreiber steuern kann.
1. Nimm den untenstehenden Code mit dem Namen `Schrittmotor-mitGrossemMotortreiber` und lade ihn auf den Arduino hoch. 
1. Der Motor sollte sich nun abwechselnd hin- und herdrehen.
    - spiele mit den Werten in `Motor.StepperRun(512);` 
    - finde heraus wie viele *Schritte* es braucht damit die Welle sich genau einmal herum dreht.

## Anleitung für den kleinen Motortreiber

Es gibt für den Schrittmotor auch noch einen kleinen Motortreiber, der sieht so aus:  
![Der Kleine Motortreiber](./Motortreiber-ULN2003.avif)

Hier ist eine Anleitung, wie man ihn benutzt:
1. Hier ist ein Bild von dem Motortreiber von nah. Stecke den Motortreiber rechts mit dem weißen Klip an. Den Motortreiber selbst müssen wir an sechs Stellen mit dem Arduino verbinden: Pin `IN1` - `IN4`, sowie `GND` und `VCC`.  
![](./nah.avif)
1. Der normale Weg, wäre alles mit einzelnen Kabeln zu verbinden, aber am schnellsten verbindet man es und testet es so:  
![](./uebersicht.avif)  
So stecken die Pins `IN1` - `IN4` vom Motortreiber bei dem Arduino in den Pins `3` - `6`. Jetzt müssen wir noch `GND` und `VCC` verbinden, das machen wir mit Kabeln, die wir zu den gleichnamigen Pins am Arduino stecken (siehe Bild). Jetzt ist alles verbunden. Nun brauchen wir den Code.
1. Um den Schrittmotor zu benutzen braucht man eine Bibliothek (das ist Code, den andere Leute geschrieben haben, den wir nutzen). Klicke dazu links im Programm auf das Büchersymbol. Das öffnet eine Seitenleiste. Gebe dort oben im Suchfeld `Stepper` ein und klicke bei der Bibliothek mit diesem Namen auf installieren (falls nicht schon geschehen).
1. Öffne unten das Codebeispiel mit dem Namen `Schrittmotor-28BYJ_48` und kopiere es und füge es in der Arduino IDE ein. Falls du den Motortreiber nicht genau mit den Pins `3` - `6` verbunden hast, dann ändere die Pins im Code entsprechend. 
1. Lade den Code auf den Arduino hoch und teste ob es funktioniert. 

Dieser Motortreiber hat den Namen "28BYJ-48". Hier sind ein paar Anleitungen dazu: [Funduino](https://funduino.com/en/blogs/instructions/no-15-stepper-motor), [joy.it](https://joy-it.net/files/files/Produkte/SBC-Moto1/SBC-Moto1_Anleitung_2024-05-08.pdf) [Hochschule Hamm-Lippstadt](https://wiki.hshl.de/wiki/index.php/Schrittmotor_28BYJ-48_mit_ULN2003_Treiberplatine)


## Beispiele

!!!show-examples:./examples/



<!-- infolist -->



## Wichtige Links für die ersten Schritte:

Weitere Hintergrundinformationen, ein Beispielaufbau und alle benötigten Programmbibliotheken lassen sich über gängige Suchmaschinen finden, indem man die genauen Komponentenbezeichnungen eingibt.

- [Adafruit Schrittmotor](https://www.adafruit.com/product/858)
    - hier findest du Bilder wie der Steppermotor innen aussieht.
- [Seeed Studio Wiki – Motortreiber](http://wiki.seeedstudio.com/Grove-I2C_Motor_Driver_V1.3/)

## Projektbeispiele:

- [Funduino - Schrittmotor](https://funduino.de/nr-15-schrittmotor)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [Schrittmotor - Wikipedia Artikel](https://de.wikipedia.org/wiki/Schrittmotor)



