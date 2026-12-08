---
title: Serieller Monitor
keywords: [Serieller Monitor, serieller Monitor, Seriellen Monitor, seriellen Monitor, serielle Monitor, Serial Monitor]
---

# Serieller Monitor

Der serielle Monitor ist ein Fenster in der Arduino IDE. Darin siehst du Nachrichten, die dein Mikrocontroller an den Computer schickt.

<!-- more_details -->

## Öffnen

1. Verbinde das Board per USB-Kabel mit dem Computer.
2. Wähle in der Arduino IDE unter `Werkzeuge` das richtige Board und den richtigen Port aus.
3. Lade dein Programm auf das Board.
4. Klicke unter `Werkzeuge` auf `Serieller Monitor`.

## Nachrichten ausgeben

```cpp
void setup() {
    Serial.begin(115200);
}

void loop() {
    Serial.println("Hallo!");
    delay(1000);
}
```

## Geschwindigkeit

Die Zahl in `Serial.begin()` (die _Baudrate_) muss mit der Einstellung im seriellen Monitor übereinstimmen.
Siehst du nur wirre Zeichen, passen die beiden meistens nicht zusammen.
