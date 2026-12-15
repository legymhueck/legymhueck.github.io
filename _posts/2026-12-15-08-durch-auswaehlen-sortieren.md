---
title: "Wie sortieren wir durch Auswählen?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie sortieren wir durch Auswählen?

**Vorher:** [Drei größte Häufigkeiten finden]({% post_url 2026-12-15-04-drei-haeufigkeiten-finden %})

## Das Teilproblem

Beim Finden der drei häufigsten IDs haben wir mehrfach die größte Anzahl ausgewählt. Wie können wir nach einer ähnlichen Idee eine ganze Folge aufsteigend sortieren?

<details markdown="1">
<summary>Hinweis 1</summary>

Welche Zahl gehört bei aufsteigender Reihenfolge an den Anfang?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Wenn die kleinste Zahl an ihrem Platz steht: Wo suchst du die nächste?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

Suche die kleinste Zahl und tausche sie an den Anfang. Suche danach im Rest erneut die kleinste Zahl. Wiederhole das, bis nur noch eine Zahl übrig ist. Das heißt *Selection Sort*.

```text
Start:                       | 4  2  3  1
1 suchen und tauschen:     1 | 2  3  4
2 suchen:               1  2 | 3  4
3 suchen:            1  2  3 | 4
```

Links vom Strich stehen die Zahlen bereits an ihrem endgültigen Platz.

</details>

## Umsetzung in Python

```python
def selection_sort(zahlen):
    for anfang in range(len(zahlen) - 1):
        minimum = anfang
        for i in range(anfang + 1, len(zahlen)):
            if zahlen[i] < zahlen[minimum]:
                minimum = i
        if minimum != anfang:
            zahlen[anfang], zahlen[minimum] = zahlen[minimum], zahlen[anfang]


zahlen = [4, 2, 3, 1]
selection_sort(zahlen)
print(zahlen)
```

`anfang` ist die erste Position des unsortierten Bereichs. `minimum` merkt sich die Position des kleinsten bisher gefundenen Werts. Nach der Suche tauschen wir bei Bedarf.

## Umsetzung in Java

Speichere als `SelectionSort.java`:

```java
import java.util.Arrays;

public class SelectionSort {
  public static void selectionSort(int[] zahlen) {
    for (int anfang = 0; anfang < zahlen.length - 1; anfang++) {
      int minimum = anfang;
      for (int i = anfang + 1; i < zahlen.length; i++) {
        if (zahlen[i] < zahlen[minimum]) {
          minimum = i;
        }
      }
      if (minimum != anfang) {
        int hilf = zahlen[anfang];
        zahlen[anfang] = zahlen[minimum];
        zahlen[minimum] = hilf;
      }
    }
  }

  public static void main(String[] args) {
    int[] zahlen = {4, 2, 3, 1};
    selectionSort(zahlen);
    System.out.println(Arrays.toString(zahlen));
  }
}
```

Auch hier enthält `minimum` eine *Position*, nicht den Wert selbst. Beide Programme verändern die Folge und geben `[1, 2, 3, 4]` aus.

## Selbst prüfen

Sortiere `3  1  2` von Hand. Wie oft suchst du das kleinste Element? Bei welchen Schritten ist ein Tausch nötig?

**Nächster Schritt:** [Wie viel Arbeit machen die Verfahren?]({% post_url 2026-12-15-09-arbeit-vergleichen %})
