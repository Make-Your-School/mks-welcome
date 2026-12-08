---
title: 'Berührungssensor'
date: "2018-10-02T07:03:08.000Z"
tags: 
  - "sensor"
coverImage: "56_beruehrungssensor.avif"
material_number: "56"
material_type: "input"
material_short_descr: "Seeed Studio Grove – Touch Sensor"
manufacture: "Seeed Studio"
manufacture_url: "https://www.seeedstudio.com/"
repo_name: "mks-SeeedStudio-Grove_Touch_Sensor"
repo_prefix: "mks"
repo_manufacture: "SeeedStudio"
repo_part: "Grove_Touch_Sensor"
product_url: "http://wiki.seeedstudio.com/Grove-Touch_Sensor"
clone_url: "https://github.com/Make-Your-School/mks-SeeedStudio-Grove_Touch_Sensor.git"
embedded_example_file: "examples/Grove_Touch_Sensor_minimal/Grove_Touch_Sensor_minimal.ino"
status: 'active'
difficulty: 'recommend'
---


# Berührungssensor

![Berührungssensor](./56_beruehrungssensor.avif)

## Beschreibung
Der Berührungssensor erkennt, sobald sich ein Finger dem Sensor nähert. 
Dabei spielt es keine Rolle, ob der Finger den Sensor tatsächlich berührt oder dieser sich nur knapp darüber befindet. 
Er hat damit eine ähnliche Funktion wie ein [Taster](/part/mks-SeeedStudio-Grove_Button/) oder [Schalter](/part/mks-SeeedStudio-Grove_Switch-P/) und kann einen Mikrocontroller steuern. 
Der Sensor lässt sich direkt oder mithilfe des [Grove Shields](/part/mks-SeeedStudio-Grove_Base_Shield_V2/) an einen Arduino oder [Raspberry Pi](/part/mks-Raspberry_Pi-4B/) anschließen. 
Die erkannte Berührung (oder Annäherung) wird über ein digitales Signal ausgegeben.

### Aufbau

1. Schließe den Touch-Sensor mit einem Grove-Kabel an den `D2` Pin des Grove-Shields an.
1. Schließe eine LED and den `D3` Pin an. Am leichtesten geht es mit einem [LED-Sockel](/part/mks-SeeedStudio-Grove_LED_Socket/).
1. Kopiere den Code von unten in die Arduino IDE und lade ihn auf den Arduino. Wenn du jetzt den Sensor berührst, geht das Licht an!

![Beispielaufbau](./aufbau.avif)



## Beispiele

!!!show-examples:./examples/



<!-- infolist -->

## Wichtige Links für die ersten Schritte:

Alle weiteren Hintergrundinformationen sowie ein Beispielaufbau und alle notwendigen Programmbibliotheken sind auf dem offiziellen Wiki (bisher nur in englischer Sprache) von Seeed Studio zusammengefasst. Zusätzlich findet man über alle gängigen Suchmaschinen meist nur mit der Eingabe der genauen Komponenten-Bezeichnungen entsprechende Projektbeispiele und Tutorials.

- [Seeed Studio Wiki](http://wiki.seeedstudio.com/Grove-Touch_Sensor/) [- Touchsensor](http://wiki.seeedstudio.com/Grove-Touch_Sensor/)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [GitHub-Repository: Berührungssensor](https://github.com/MakeYourSchool/56-Beruehrungssensor)



