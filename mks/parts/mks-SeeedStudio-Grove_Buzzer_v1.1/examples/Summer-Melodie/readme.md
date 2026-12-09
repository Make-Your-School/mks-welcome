# Summer - Melodie

Der Summer spielt immer wieder die Melodie von „Alle meine Entchen“.

- schließe den Summer an Pin D6 auf dem Grove Shield an
- lade den Beispiel-Code auf den Arduino

Der Sketch nutzt `tone()`. Das schickt ein PWM-Signal mit der Frequenz der Note
an den Summer. Die Frequenz bestimmt die Tonhöhe. Die Lautstärke bleibt immer
gleich - sie lässt sich beim Summer nicht ändern.

## Eigene Melodie

Im Sketch kannst du ändern:

- `noten` - die Noten (`c d e f g a b C`, ein Leerzeichen ist eine Pause)
- `laengen` - die Länge jeder Note in Schlägen (genau eine Zahl pro Note,
  `2` ist doppelt so lang wie `1`)
- `schlagDauer` - die Länge eines Schlags in Millisekunden (kleiner = schneller)
