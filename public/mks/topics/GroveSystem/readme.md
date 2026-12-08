---
title: Grove System
keywords:
    [
        Grove System,
        Grove-System,
        Grove Systems,
        Grove-Systems,
        Grove-Kabel,
        Grove Kabel,
        Grove-Stecker,
        Grove-Anschluss,
    ]
---

# Grove System

Das Grove System ist ein Stecksystem: Sensoren und andere Bauteile werden mit einem einheitlichen Kabel angeschlossen, ganz ohne Löten.

<!-- more_details -->

## Was gehört dazu?

- **Module**: Sensoren und Aktoren auf kleinen Platinen mit Grove-Buchse.
- **Grove-Kabel**: Kabel mit vier Adern. Der Stecker passt nur in einer Richtung.
- **Grove Shield**: eine Platine mit vielen Buchsen, die du auf den Arduino steckst. Mehr dazu auf der Seite zum [Grove Shield](/part/mks-SeeedStudio-Grove_Base_Shield_V2/).

## So schließt du ein Modul an

1. Trenne den Arduino vom Strom.
2. Stecke das Grove Shield auf den Arduino.
3. Stelle den Spannungs-Schalter am Shield passend zu deinem Board ein. Beim Arduino UNO ist das `5V`.
4. Verbinde das Modul mit einem Grove-Kabel mit der passenden Buchse.
5. Verbinde den Arduino wieder mit dem Computer.

## Welche Buchse ist die richtige?

| Beschriftung  | Wofür?                                                    |
| ------------- | --------------------------------------------------------- |
| `D2`, `D3`, … | digitale Signale (an / aus), z.B. [Taster](/part/mks-SeeedStudio-Grove_Button/) oder LED         |
| `A0`, `A1`, … | analoge Signale (viele Zwischenwerte), z.B. [Drehregler](/part/mks-SeeedStudio-Grove_Rotary_Angle_Sensor/)    |
| `I2C`         | Module, die über I2C kommunizieren, z.B. manche [Displays](/part/mks-SeeedStudio-Grove_LCD_RGB_Backlight/)  |
| `UART`        | Module mit serieller Schnittstelle, z.B. Bluetooth-Module |

Welche Buchse ein Modul braucht, steht auf seiner Seite im Materialkoffer.

Die Nummer an der Buchse ist die Nummer des Pins in deinem Programm: Steckt ein Taster in `D4`, liest du ihn mit `digitalRead(4)`.

## Die Farben im Kabel

| Farbe   | Bedeutung                          |
| ------- | ---------------------------------- |
| Schwarz | GND (Minus)                        |
| Rot     | VCC (Plus, Stromversorgung)        |
| Weiß    | zweites Signal (oft nicht genutzt) |
| Gelb    | erstes Signal                      |
