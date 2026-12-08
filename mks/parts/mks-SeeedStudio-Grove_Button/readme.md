---
title: 'Taster/Knopf (Platine)'
date: "2018-10-01T14:49:00.000Z"
tags: 
  - "sensor"
coverImage: "60_taster_knopf_platine.avif"
material_number: "60"
material_type: "input"
material_short_descr: "Seeed Studio Grove – Button"
manufacture: "Seeed Studio"
manufacture_url: "https://www.seeedstudio.com/"
repo_name: "mks-SeeedStudio-Grove_Button"
product_url: "http://wiki.seeedstudio.com/Grove-Button/"
clone_url: "https://github.com/Make-Your-School/mks-SeeedStudio-Grove_Button.git"
repo_prefix: "mks"
repo_part: "Grove_Button"
embedded_example_file: "examples/Taster_Standardcode-interne-LED/Taster_Standardcode-interne-LED.ino"
status: 'active'
difficulty: 'recommend'
---


# Taster/Knopf (Platine)

![Taster/Knopf (Platine)](./60_taster_knopf_platine.avif)

## Beschreibung

Taster oder auch Knöpfe sind eine sehr einfache Eingabemöglichkeit für Elektronik-Projekte und funktionieren ähnlich wie man es zuhause von Knöpfen von der Waschmaschine oder dem Geschirrspüler kennt. Dahinter verbirgt sich nichts Kompliziertes: Der Taster stellt eine elektrische Verbindung her, Strom fließt und der Computer (Arduino in unserem Fall) merkt, dass etwas passiert ist.

Im Gegensatz zu dem anderen [Taster](/part/mks-generic-Taster/), ist dieser bereits auf einer kleinen Platine vormontiert und lässt sich dadurch mit Standard-Grove-Verbindungskabeln und direkt mithilfe des [Grove Shields](/part/mks-SeeedStudio-Grove_Base_Shield_V2/) an einen Arduino oder [Raspberry Pi](/part/mks-Raspberry_Pi-4B/) anschließen. Sehr praktisch :) Das Modul muss hierfür an einen digitalen Pin angeschlossen werden.

## Video

Hier ist ein Video, welches erklärt wie man einen Taster anschließt und was man dafür wissen muss. In dem Video geht es um diesen Taster, als auch um den anderen [Taster](/part/mks-generic-Taster/), welcher gelötet werden muss.

@[youtube](https://www.youtube.com/watch?v=ITsk6dPSsqA)

### Anleitung
1. Hole dir auch noch einen [LED-Sockel](/part/mks-SeeedStudio-Grove_LED_Socket/) mit einer LED und leg es bereit.
1. Schließe den Taster mit einem Grove Kabel an Pin `D2` an dem Grove Shield an. Schließe den LED-Sockel an `D3` des Grove-Shields an.
1. Nehme den Beispielcode `Taster_Standardcode-externe-LED` von unten und lade ihn auf den Arduino hoch.
1. Drücke den Taster und schaue ob die LED angeht. Falls nicht, schau nochmal bei dem [LED-Sockel](/part/mks-SeeedStudio-Grove_LED_Socket/) nach, ob alles stimmt und die LED richtig herum steckt.
1. Wenn alles stimmt, sollte die LED leuchten, wenn man auf den Taster drückt.







## Beispiele

!!!show-examples:./examples/



<!-- infolist -->

## Wichtige Links für die ersten Schritte:

Alle weiteren Hintergrundinformationen sowie ein Beispielaufbau und alle notwendigen Programmbibliotheken sind auf dem offiziellen Wiki (bisher nur in englischer Sprache) von Seeed Studio zusammengefasst. Zusätzlich findet man über alle gängigen Suchmaschinen meist nur mit der Eingabe der genauen Komponenten-Bezeichnungen entsprechende Projektbeispiele und Tutorials.

- [Seeed Studio Wiki - Taster](http://wiki.seeedstudio.com/Grove-Button/)

## Projektbeispiele:

- [Funduino - Taster Tutorial](https://funduino.de/nr-5-taster-am-arduino)

## Weiterführende Hintergrundinformationen:

- [GPIO - Wikipedia Artikel](https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe)
- [GitHub-Repository: Taster-Knopf-Platine](https://github.com/MakeYourSchool/60-Taster-Knopf-Platine)



