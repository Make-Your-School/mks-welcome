# Pulssensor - minimal

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Pulssensor getestet.

Der Arduino zeigt deinen Puls (Schläge pro Minute) im Seriellen Monitor an.

- schließe den Pulssensor an Pin D2 auf dem Grove Shield an
- klemme den Sensor an dein Ohrläppchen oder an eine Fingerspitze
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- zuerst erscheint `Messe ...`, bis zehn Herzschläge erkannt wurden
- danach erscheint jede Sekunde der Puls, z.B. `Puls_pro_Minute:72`
- bleib ruhig sitzen und bewege den Sensor nicht, das stört die Messung

Die Werte kannst du auch im Seriellen Plotter anschauen.
