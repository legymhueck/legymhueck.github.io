---
title: "Wie hilft Sortieren beim Zählen?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie hilft Sortieren beim Zählen?

**Vorher:** [Alle verschiedenen Zahlen zählen]({% post_url 2026-12-15-03-alle-zahlen-zaehlen %})

## Das Teilproblem

Beim bisherigen Zählen suchen wir für jede Zahl in der Liste der bereits bekannten IDs. Gibt es eine andere Möglichkeit, gleiche Zahlen zu erkennen?

<details markdown="1">
<summary>Hinweis 1</summary>

Was passiert mit gleichen Zahlen, wenn die ganze Folge aufsteigend sortiert ist?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Lege die Karten `4  2  3  1` aus. Vergleiche immer zwei Nachbarn. Was könntest du tun, wenn links die größere Zahl liegt?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

Sortierte gleiche Zahlen stehen nebeneinander und können als Gruppe gezählt werden. Ein möglicher Weg zum Sortieren ist *Bubble Sort*: Vergleiche Nachbarn und tausche sie, wenn sie falsch herum stehen. Wiederhole die Durchgänge.

```text
Start:                 4  2  3  1
Nach Durchgang 1:      2  3  1  4
Nach Durchgang 2:      2  1  3  4
Nach Durchgang 3:      1  2  3  4
```

Nach jedem Durchgang ist mindestens eine weitere große Zahl hinten angekommen.

</details>

## Umsetzung in Python

```python
def bubble_sort(zahlen):
    for durchgang in range(len(zahlen) - 1):
        for i in range(len(zahlen) - 1):
            if zahlen[i] > zahlen[i + 1]:
                zahlen[i], zahlen[i + 1] = zahlen[i + 1], zahlen[i]


zahlen = [4, 2, 3, 1]
bubble_sort(zahlen)
print(zahlen)
```

`len(zahlen)` ist die Anzahl der Elemente. Positionen beginnen bei `0`. Die innere Schleife vergleicht die Nachbarn `i` und `i + 1`; die äußere wiederholt den Durchgang. Die Zuweisung mit Komma tauscht zwei Werte.

## Umsetzung in Java

Speichere das vollständige Programm als `BubbleSort.java`:

```java
import java.util.Arrays;

public class BubbleSort {
  public static void bubbleSort(int[] zahlen) {
    for (int durchgang = 0; durchgang < zahlen.length - 1; durchgang++) {
      for (int i = 0; i < zahlen.length - 1; i++) {
        if (zahlen[i] > zahlen[i + 1]) {
          int hilf = zahlen[i];
          zahlen[i] = zahlen[i + 1];
          zahlen[i + 1] = hilf;
        }
      }
    }
  }

  public static void main(String[] args) {
    int[] zahlen = {4, 2, 3, 1};
    bubbleSort(zahlen);
    System.out.println(Arrays.toString(zahlen));
  }
}
```

`zahlen.length` ist die Länge des Arrays. Zum Tauschen merken wir einen Wert in `hilf`, damit er nicht überschrieben wird. Beide Programme verändern die vorhandene Folge und geben `[1, 2, 3, 4]` aus.

## Selbst prüfen

Probiere `3  1  2  1`. Stehen beide Einsen am Ende nebeneinander? Das Sortieren allein liefert noch keine Häufigkeiten; das Zählen der Gruppen greifen wir später wieder auf.

**Nächster Schritt:** [Welche Vergleiche können wir sparen?]({% post_url 2026-12-15-06-bubble-verbessern %})
