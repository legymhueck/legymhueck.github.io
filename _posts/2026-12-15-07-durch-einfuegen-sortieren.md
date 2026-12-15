---
title: "Kann man Zahlen auch durch Einfügen sortieren?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Kann man Zahlen auch durch Einfügen sortieren?

**Vorher:** [Wie hilft Sortieren beim Zählen?]({% post_url 2026-12-15-05-nachbarn-sortieren %})

## Das Teilproblem

Stell dir vor, du hast bereits die sortierten Karten `2  4` auf der Hand. Wie fügst du eine `3` ein, ohne die Karten wieder durcheinanderzubringen?

<details markdown="1">
<summary>Hinweis 1</summary>

Vergleiche die neue Karte mit den Karten auf der Hand. Wo muss sie hin?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Im Array kann die `3` nicht einfach zwischen zwei Plätze geschoben werden. Welche Zahl musst du zuerst nach rechts verschieben?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

Merke dir die neue Zahl. Schiebe größere Zahlen nach rechts und setze sie in die entstandene Lücke. Wiederhole das für jede weitere Zahl. Das Verfahren heißt *Insertion Sort*.

```text
Start:                       4 | 2  3  1
2 einsortieren:            2  4 | 3  1
3 einsortieren:          2  3  4 | 1
1 einsortieren:        1  2  3  4 |
```

Links vom Strich steht der bereits sortierte Teil.

</details>

## Umsetzung in Python

```python
def insertion_sort(zahlen):
    for i in range(1, len(zahlen)):
        neu = zahlen[i]
        j = i - 1
        while j >= 0 and zahlen[j] > neu:
            zahlen[j + 1] = zahlen[j]
            j = j - 1
        zahlen[j + 1] = neu


zahlen = [4, 2, 3, 1]
insertion_sort(zahlen)
print(zahlen)
```

`neu` merkt sich die einzufügende Zahl. `j` beginnt links davon. Solange dort ein größerer Wert steht, schieben wir ihn nach rechts. `j >= 0` verhindert, dass wir über den Anfang hinausgehen.

## Umsetzung in Java

Speichere als `InsertionSort.java`:

```java
import java.util.Arrays;

public class InsertionSort {
  public static void insertionSort(int[] zahlen) {
    for (int i = 1; i < zahlen.length; i++) {
      int neu = zahlen[i];
      int j = i - 1;
      while (j >= 0 && zahlen[j] > neu) {
        zahlen[j + 1] = zahlen[j];
        j--;
      }
      zahlen[j + 1] = neu;
    }
  }

  public static void main(String[] args) {
    int[] zahlen = {4, 2, 3, 1};
    insertionSort(zahlen);
    System.out.println(Arrays.toString(zahlen));
  }
}
```

`&&` bedeutet „und“, `j--` verringert `j` um eins. Beide Programme verändern die Folge und geben `[1, 2, 3, 4]` aus.

## Selbst prüfen

Sortiere `3  1  2` von Hand. Welche Zahl merkst du dir zuerst? Welche Zahl verschiebst du?

**Nächster Schritt:** [Wie sortieren wir durch Auswählen?]({% post_url 2026-12-15-08-durch-auswaehlen-sortieren %})
