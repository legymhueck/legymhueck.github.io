---
title: "Wie finden wir die drei größten Häufigkeiten?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie finden wir die drei größten Häufigkeiten?

**Vorher:** [Alle verschiedenen Zahlen zählen]({% post_url 2026-12-15-03-alle-zahlen-zaehlen %})

## Das Teilproblem

Wir haben diese beiden Listen:

```text
ID:       4  2  3  5
Anzahl:   4  3  2  5
```

Welche drei IDs gehören zu den drei größten Anzahlen?

<details markdown="1">
<summary>Hinweis 1</summary>

Suche zunächst nur die größte Anzahl. An welcher Position steht sie? Welche ID steht an derselben Position?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Wie verhinderst du, dass du dieselbe Position bei der nächsten Suche erneut auswählst?

</details>

<details markdown="1">
<summary>Hinweis 3</summary>

Du kannst das größte Paar aus ID und Anzahl nach vorne tauschen. Suche danach nur noch im Rest.

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

1. Suche die größte Anzahl im noch nicht ausgewählten Bereich.
2. Tausche sie an den Anfang dieses Bereichs -- und tausche die zugehörigen IDs genauso.
3. Wiederhole die Suche im restlichen Bereich, bis drei Plätze belegt sind.

Hier stehen danach die IDs `5`, `4` und `2` vorne. Ihr Produkt ist `40`.

</details>

## Umsetzung in Python

```python
ids = [4, 2, 3, 5]
anzahlen = [4, 3, 2, 5]

if len(ids) != len(anzahlen) or len(ids) < 3:
    raise ValueError("Gleich lange Listen mit mindestens drei Einträgen nötig")

for anfang in range(3):
    groesste = anfang
    for i in range(anfang + 1, len(anzahlen)):
        if anzahlen[i] > anzahlen[groesste]:
            groesste = i
    anzahlen[anfang], anzahlen[groesste] = anzahlen[groesste], anzahlen[anfang]
    ids[anfang], ids[groesste] = ids[groesste], ids[anfang]

print(ids[:3])
print(ids[0] * ids[1] * ids[2])
```

`groesste` merkt sich eine Position. Die beiden Tausche halten ID und Anzahl zusammen. `ids[:3]` enthält die ersten drei IDs. Die Listen werden dabei verändert.

## Umsetzung in Java

Speichere das vollständige Programm als `DreiHaeufigste.java`:

```java
import java.util.Arrays;

public class DreiHaeufigste {
  public static void main(String[] args) {
    int[] ids = {4, 2, 3, 5};
    int[] anzahlen = {4, 3, 2, 5};

    if (ids.length != anzahlen.length || ids.length < 3) {
      throw new IllegalArgumentException(
          "Gleich lange Arrays mit mindestens drei Einträgen nötig");
    }

    for (int anfang = 0; anfang < 3; anfang++) {
      int groesste = anfang;
      for (int i = anfang + 1; i < anzahlen.length; i++) {
        if (anzahlen[i] > anzahlen[groesste]) {
          groesste = i;
        }
      }
      int hilf = anzahlen[anfang];
      anzahlen[anfang] = anzahlen[groesste];
      anzahlen[groesste] = hilf;

      hilf = ids[anfang];
      ids[anfang] = ids[groesste];
      ids[groesste] = hilf;
    }

    System.out.println(Arrays.toString(Arrays.copyOf(ids, 3)));
    System.out.println((long) ids[0] * ids[1] * ids[2]);
  }
}
```

`||` bedeutet „oder“. `Arrays.copyOf(ids, 3)` kopiert die ersten drei IDs für die Ausgabe. Die Umwandlung zu `long` erlaubt größere Produkte als `int`, allerdings nicht beliebig große.

Bei gleichen Häufigkeiten behält die Suche zunächst die zuerst gefundene Position. Sind am dritten Platz mehrere IDs gleich häufig, können mehrere Auswahlen möglich sein; dann muss die Aufgabenstellung klären, wie damit umzugehen ist.

## Selbst prüfen

Verändere die Anzahlen. Bleibt jede ID beim Tauschen mit ihrer Anzahl verbunden? Was passiert, wenn es weniger als drei verschiedene IDs gibt?

**Nächster Schritt:** [Wie hilft Sortieren beim Zählen?]({% post_url 2026-12-15-05-nachbarn-sortieren %})
