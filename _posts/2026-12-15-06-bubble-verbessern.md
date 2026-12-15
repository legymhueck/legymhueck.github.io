---
title: "Welche Vergleiche können wir sparen?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Welche Vergleiche können wir sparen?

**Vorher:** [Wie hilft Sortieren beim Zählen?]({% post_url 2026-12-15-05-nachbarn-sortieren %})

## Das Teilproblem

Unsere Bubble-Sort-Grundfassung vergleicht bei jedem Durchgang erneut alle Nachbarpaare. Welche Arbeit ist unnötig?

<details markdown="1">
<summary>Hinweis 1</summary>

Welche Zahl steht nach dem ersten Durchgang ganz hinten? Muss sie beim nächsten Durchgang noch verglichen werden?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Was weißt du, wenn bei einem vollständigen Durchgang kein Tausch nötig war und der hintere Teil schon fertig ist?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

Erstens: Nach jedem Durchgang ist hinten mindestens eine Zahl mehr fertig. Wir kürzen den nächsten Durchgang um ein Paar.

Zweitens: Wir merken uns mit einer booleschen Variable `getauscht`, ob ein Tausch stattfand. Bleibt sie falsch, ist die Folge sortiert und wir brechen ab.

</details>

## Schritt 1: Hinten kürzen

Ersetze die Funktion aus dem vorherigen Python-Beitrag durch:

```python
def bubble_sort(zahlen):
    for ende in range(len(zahlen) - 1, 0, -1):
        for i in range(ende):
            if zahlen[i] > zahlen[i + 1]:
                zahlen[i], zahlen[i + 1] = zahlen[i + 1], zahlen[i]
```

Oder ersetze die Methode im Java-Programm:

```java
public static void bubbleSort(int[] zahlen) {
  for (int ende = zahlen.length - 1; ende > 0; ende--) {
    for (int i = 0; i < ende; i++) {
      if (zahlen[i] > zahlen[i + 1]) {
        int hilf = zahlen[i];
        zahlen[i] = zahlen[i + 1];
        zahlen[i + 1] = hilf;
      }
    }
  }
}
```

`ende` beginnt an der letzten Position und wandert nach jedem Durchgang um eins nach links.

## Schritt 2: Auf Tausche achten

Eine boolesche Variable nimmt einen von zwei Werten an: wahr oder falsch. Zu Beginn eines Durchgangs setzen wir sie auf falsch, bei einem Tausch auf wahr. Ist sie am Ende noch falsch, beendet `break` die äußere Schleife.

Python, mit beiden Verbesserungen:

```python
def bubble_sort(zahlen):
    for ende in range(len(zahlen) - 1, 0, -1):
        getauscht = False
        for i in range(ende):
            if zahlen[i] > zahlen[i + 1]:
                zahlen[i], zahlen[i + 1] = zahlen[i + 1], zahlen[i]
                getauscht = True
        if not getauscht:
            break
```

Java, mit beiden Verbesserungen:

```java
public static void bubbleSort(int[] zahlen) {
  for (int ende = zahlen.length - 1; ende > 0; ende--) {
    boolean getauscht = false;
    for (int i = 0; i < ende; i++) {
      if (zahlen[i] > zahlen[i + 1]) {
        int hilf = zahlen[i];
        zahlen[i] = zahlen[i + 1];
        zahlen[i + 1] = hilf;
        getauscht = true;
      }
    }
    if (!getauscht) {
      break;
    }
  }
}
```

## Selbst prüfen

Gehe `1  2  3  4` mit beiden Verbesserungen durch. Wie viele Paare vergleichst du, bevor abgebrochen wird?

**Nächster Schritt:** [Kann man Zahlen auch durch Einfügen sortieren?]({% post_url 2026-12-15-07-durch-einfuegen-sortieren %})
