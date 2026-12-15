---
title: "Wie oft kommt eine Zahl vor?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie oft kommt eine Zahl vor?

**Vorher:** [Das Ausgangsproblem]({% post_url 2026-12-15-01-drei-haeufigste-zahlen %})

## Das Teilproblem

Wie oft kommt die `4` in dieser Folge vor?

```text
4  2  4  3  2  4  3  5  5  5  5  5  2  4
```

Versuche, eine Anleitung zu finden, die auch für eine andere gesuchte Zahl funktioniert. Öffne die Hinweise nacheinander, wenn du Hilfe brauchst.

<details markdown="1">
<summary>Hinweis 1</summary>

Gehe die Folge von links nach rechts durch. Was musst du bei jeder Zahl mit der gesuchten Zahl vergleichen?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Benutze einen Zähler, um dir zu merken, wie viele passende Zahlen du bisher gesehen hast.

</details>

<details markdown="1">
<summary>Hinweis 3</summary>

Welchen Wert hat der Zähler vor der ersten Zahl? Was passiert bei einem Treffer -- und was bei einer anderen Zahl?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

1. Setze den Zähler auf `0`.
2. Vergleiche jede Zahl der Folge mit der gesuchten Zahl.
3. Erhöhe den Zähler bei jedem Treffer um `1`.
4. Gib nach der letzten Zahl den Zähler aus.

Für die `4` ist das Ergebnis `4`.

</details>

## Umsetzung in Python

Speichere das vollständige Programm als `eine-zahl-zaehlen.py`:

```python
zahlen = [4, 2, 4, 3, 2, 4, 3, 5, 5, 5, 5, 5, 2, 4]
gesucht = 4
anzahl = 0

for zahl in zahlen:
    if zahl == gesucht:
        anzahl = anzahl + 1

print(anzahl)
```

`for zahl in zahlen` betrachtet nacheinander alle Werte. `==` prüft, ob zwei Werte gleich sind. Eingerückte Zeilen gehören zur Schleife beziehungsweise zur Bedingung.

## Umsetzung in Java

Speichere das vollständige Programm als `EineZahlZaehlen.java`:

```java
public class EineZahlZaehlen {
  public static void main(String[] args) {
    int[] zahlen = {4, 2, 4, 3, 2, 4, 3, 5, 5, 5, 5, 5, 2, 4};
    int gesucht = 4;
    int anzahl = 0;

    for (int zahl : zahlen) {
      if (zahl == gesucht) {
        anzahl = anzahl + 1;
      }
    }

    System.out.println(anzahl);
  }
}
```

`int[]` bezeichnet hier ein Array aus ganzen Zahlen. Die `for`-Schleife betrachtet nacheinander alle Werte; die geschweiften Klammern begrenzen die jeweiligen Blöcke.

## Selbst prüfen

Ändere die gesuchte Zahl auf `5`, dann auf `9`. Welche Ergebnisse erwartest du? Die leere Folge sollte `0` ergeben.

**Nächster Schritt:** [Wie zählen wir alle verschiedenen Zahlen?]({% post_url 2026-12-15-03-alle-zahlen-zaehlen %})
