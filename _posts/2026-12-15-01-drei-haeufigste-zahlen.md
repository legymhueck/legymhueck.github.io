---
title: "Drei häufigste Zahlen: Das Problem"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Drei häufigste Zahlen: Das Problem

Eine Zahlenfolge enthält manche Zahlen mehrmals. Welche drei Zahlen kommen am häufigsten vor?

```text
4  2  4  3  2  4  3  5  5  5  5  5  2  4
```

Diese Frage ist ein vereinfachter Einstieg in den ersten Teil von [Advent of Code 2026, Tag 1](https://adventofcode.com/2026/day/1). Dort geht es um Kisten mit ID-Nummern. Die gesuchte Antwort ist das Produkt der drei häufigsten IDs.

Unsere Zahlenfolge ist ein eigenes kleines Beispiel. Du brauchst dafür weder ein Konto noch die Rätseldaten.

## Wie können wir anfangen?

<details markdown="1">
<summary>Hinweis 1</summary>

Wir müssen nicht sofort alle drei gesuchten Zahlen finden. Überlege zuerst: Wie oft kommt eine bestimmte Zahl vor?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Wenn wir für jede verschiedene Zahl wissen, wie oft sie vorkommt, können wir die Häufigkeiten vergleichen.

</details>

## Der Weg durch die Reihe

Wir lösen zunächst das Zählproblem und finden anschließend die drei häufigsten Zahlen. Danach schauen wir uns an, wie Sortieren helfen kann und wie viel Arbeit verschiedene Sortierverfahren benötigen.

Für die Programmbeispiele sind erste Kenntnisse zu Variablen, Bedingungen und Schleifen hilfreich. Die Beispiele gibt es jeweils in Python und Java.

**Nächster Schritt:** [Wie oft kommt eine Zahl vor?]({% post_url 2026-12-15-02-eine-zahl-zaehlen %})
