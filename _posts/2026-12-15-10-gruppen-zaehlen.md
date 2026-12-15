---
title: "Wie zählen wir Gruppen sortierter Zahlen?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie zählen wir Gruppen sortierter Zahlen?

**Vorher:** [Wie hilft Sortieren beim Zählen?]({% post_url 2026-12-15-05-nachbarn-sortieren %})

## Das Teilproblem

Unsere ursprüngliche Folge ist nun sortiert:

```text
2  2  2  3  3  4  4  4  4  5  5  5  5  5
```

Wie können wir aus den benachbarten gleichen Zahlen ihre Häufigkeiten gewinnen?

<details markdown="1">
<summary>Hinweis 1</summary>

Beginne mit der ersten Zahl. Was passiert mit deinem Zähler, solange die nächste Zahl gleich bleibt?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Was musst du speichern, wenn eine neue Zahl beginnt? Welchen Startwert braucht deren Zähler?

</details>

<details markdown="1">
<summary>Hinweis 3</summary>

Was passiert mit der letzten Gruppe? Danach kommt keine neue Zahl mehr, die einen Wechsel auslöst.

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

1. Bei leerer Eingabe gibt es keine Gruppen.
2. Merke dir sonst die erste Zahl und beginne ihren Zähler bei `1`.
3. Gehe die übrigen Zahlen durch. Ist die Zahl gleich, erhöhe den Zähler.
4. Ist sie anders, speichere die vorige Zahl mit ihrem Zähler. Beginne für die neue Zahl wieder bei `1`.
5. Speichere nach der Schleife auch die letzte Gruppe.

</details>

Damit erhalten wir die Paare `(2, 3)`, `(3, 2)`, `(4, 4)` und `(5, 5)`.

## Umsetzung in Python

```python
zahlen = [2, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5]
ids = []
anzahlen = []
i = 0

while i < len(zahlen):
    aktuell = zahlen[i]
    anzahl = 0
    while i < len(zahlen) and zahlen[i] == aktuell:
        anzahl = anzahl + 1
        i = i + 1
    ids.append(aktuell)
    anzahlen.append(anzahl)

print(ids)
print(anzahlen)
```

Die innere Schleife zählt eine ganze Gruppe und setzt `i` auf die erste Position danach. Ist die Eingabe leer, wird keine Schleife ausgeführt und beide Ergebnislisten bleiben leer.

## Umsetzung in Java

Speichere das vollständige Programm als `GruppenZaehlen.java`:

```java
import java.util.ArrayList;

public class GruppenZaehlen {
  public static void main(String[] args) {
    int[] zahlen = {2, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5};
    ArrayList<Integer> ids = new ArrayList<>();
    ArrayList<Integer> anzahlen = new ArrayList<>();
    int i = 0;

    while (i < zahlen.length) {
      int aktuell = zahlen[i];
      int anzahl = 0;
      while (i < zahlen.length && zahlen[i] == aktuell) {
        anzahl++;
        i++;
      }
      ids.add(aktuell);
      anzahlen.add(anzahl);
    }

    System.out.println(ids);
    System.out.println(anzahlen);
  }
}
```

`&&` bedeutet „und“. Beide Programme erwarten aufsteigend sortierte Eingaben und geben `[2, 3, 4, 5]` und `[3, 2, 4, 5]` aus. Anschließend können wir wie beim [Finden der drei größten Häufigkeiten]({% post_url 2026-12-15-04-drei-haeufigkeiten-finden %}) die drei größten Anzahlen auswählen.

## Selbst probieren

Setze zunächst nur das Gruppenzählen in Python oder Java um. Teste eine leere Folge, eine einzelne Zahl und mehrere gleiche Zahlen. Was passiert bei einem Wechsel direkt vor dem Ende?

Für die praktische Lösung musst du nicht selbst sortieren: Python bietet `sorted(zahlen)`, Java für Arrays `Arrays.sort(zahlen)`. Alternativ können Häufigkeiten direkt beim Einlesen gezählt werden. Eigene Sortierverfahren helfen vor allem dabei, Algorithmik und Laufzeit zu verstehen.

**Zurück zum Anfang:** [Drei häufigste Zahlen: Das Problem]({% post_url 2026-12-15-01-drei-haeufigste-zahlen %})
