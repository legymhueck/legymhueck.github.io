---
title: "Wie zählen wir alle verschiedenen Zahlen?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie zählen wir alle verschiedenen Zahlen?

**Vorher:** [Wie oft kommt eine Zahl vor?]({% post_url 2026-12-15-02-eine-zahl-zaehlen %})

## Das Teilproblem

Wir möchten nicht nur die `4` zählen, sondern für jede vorkommende Zahl ihre Häufigkeit bestimmen. Welche Daten müssen wir uns dafür merken?

<details markdown="1">
<summary>Hinweis 1</summary>

Zu jeder bisher gesehenen Zahl brauchen wir einen passenden Zähler.

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Was unterscheidet zwei Fälle: Die aktuelle Zahl ist schon bekannt -- oder wir sehen sie zum ersten Mal?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

Wir führen zwei Listen: eine für die verschiedenen Zahlen, eine für ihre Häufigkeiten. Die Einträge an derselben Position gehören zusammen.

Gehe die Eingabe durch. Ist die aktuelle Zahl bekannt, erhöhe den zugehörigen Zähler. Andernfalls füge die Zahl und den Startwert `1` hinzu.

</details>

## Umsetzung in Python

```python
zahlen = [4, 2, 4, 3, 2, 4, 3, 5, 5, 5, 5, 5, 2, 4]
ids = []
anzahlen = []

for zahl in zahlen:
    if zahl in ids:
        platz = ids.index(zahl)
        anzahlen[platz] = anzahlen[platz] + 1
    else:
        ids.append(zahl)
        anzahlen.append(1)

print(ids)
print(anzahlen)
```

`in` prüft, ob die Zahl bereits in `ids` steht. `index` findet ihre Position; Positionen beginnen bei `0`. `append` hängt einen Wert an eine Liste an.

## Umsetzung in Java

Speichere das vollständige Programm als `AlleZahlenZaehlen.java`:

```java
import java.util.ArrayList;

public class AlleZahlenZaehlen {
  public static void main(String[] args) {
    int[] zahlen = {4, 2, 4, 3, 2, 4, 3, 5, 5, 5, 5, 5, 2, 4};
    ArrayList<Integer> ids = new ArrayList<>();
    ArrayList<Integer> anzahlen = new ArrayList<>();

    for (int zahl : zahlen) {
      int platz = ids.indexOf(zahl);
      if (platz >= 0) {
        anzahlen.set(platz, anzahlen.get(platz) + 1);
      } else {
        ids.add(zahl);
        anzahlen.add(1);
      }
    }

    System.out.println(ids);
    System.out.println(anzahlen);
  }
}
```

Eine `ArrayList<Integer>` kann ganze Zahlen aufnehmen und wachsen. `indexOf` liefert die Position oder `-1`, wenn die Zahl fehlt. `get` liest einen Eintrag, `set` ändert ihn und `add` hängt einen an.

## Ergebnis prüfen

Beide Programme geben aus:

```text
[4, 2, 3, 5]
[4, 3, 2, 5]
```

Die `4` steht an Position `0` und kommt viermal vor; die `5` steht an Position `3` und kommt fünfmal vor. Eine leere Eingabe ergibt zwei leere Listen.

**Nächster Schritt:** [Wie finden wir die drei größten Häufigkeiten?]({% post_url 2026-12-15-04-drei-haeufigkeiten-finden %})
