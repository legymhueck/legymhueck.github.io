---
title: "Wie viel Arbeit machen die Verfahren?"
date: 2026-12-15
categories: [informatik]
series: drei-haeufigste-zahlen
---

# Wie viel Arbeit machen die Verfahren?

**Vorher:** [Bubble Sort]({% post_url 2026-12-15-05-nachbarn-sortieren %}), [Bubble Sort verbessern]({% post_url 2026-12-15-06-bubble-verbessern %}), [Insertion Sort]({% post_url 2026-12-15-07-durch-einfuegen-sortieren %}) und [Selection Sort]({% post_url 2026-12-15-08-durch-auswaehlen-sortieren %}).

## Das Teilproblem

Alle drei Verfahren können im ungünstigsten Fall mit `O(n²)` beschrieben werden. Bedeutet das, sie sind gleich schnell?

<details markdown="1">
<summary>Hinweis 1</summary>

Zähle zunächst nicht Sekunden, sondern Vergleiche zwischen Zahlen. Wie viele Nachbarpaare prüft Bubble Sort bei vier Zahlen in einem Durchgang?

</details>

<details markdown="1">
<summary>Hinweis 2</summary>

Vergleiche eine bereits sortierte Folge mit einer umgekehrt sortierten. Welche Fassung von Bubble Sort kann früh abbrechen?

</details>

<details markdown="1">
<summary>Ein möglicher Lösungsweg</summary>

`n` steht für die Anzahl der Zahlen. `O(n²)` ist hier eine quadratische obere Wachstumsschranke für die Arbeit im ungünstigsten Fall. Bei großen Eingaben wächst die Arbeit höchstens in der Größenordnung von `n²`. Konstante Faktoren und kleinere Anteile fallen in dieser Beschreibung weg.

Das bedeutet nicht, dass die Verfahren genau gleich viele Schritte brauchen.

</details>

## Vergleiche zählen

Die Tabelle zählt nur **Vergleiche zwischen zwei Zahlen** für unsere Fassungen und mindestens zwei Zahlen. „Sortiert“ heißt aufsteigend, „umgekehrt“ absteigend.

| Verfahren | Sortiert | Umgekehrt |
|---|---:|---:|
| Bubble Sort, Grundfassung | `(n - 1)²` | `(n - 1)²` |
| Bubble Sort, hinten kürzen | `n(n - 1) / 2` | `n(n - 1) / 2` |
| Bubble Sort, beide Verbesserungen | `n - 1` | `n(n - 1) / 2` |
| Insertion Sort | `n - 1` | `n(n - 1) / 2` |
| Selection Sort | `n(n - 1) / 2` | `n(n - 1) / 2` |

Beim Bubble Sort mit Kürzen werden zuerst `n - 1` Paare verglichen, dann `n - 2`, am Ende noch eines. Zusammen ergibt das `(n - 1) + (n - 2) + ... + 1 = n(n - 1) / 2`.

Bei 100 bereits sortierten Zahlen sind das in der Grundfassung 9.801 Vergleiche, mit Kürzen 4.950 und mit beiden Verbesserungen nur 99. Dennoch bleibt auch die verbesserte Fassung im ungünstigsten Fall quadratisch.

## Auch Tausche betrachten

Selection Sort benötigt in unserer Fassung höchstens `n - 1` Tausche. Bubble Sort tauscht bei umgekehrter Reihenfolge `n(n - 1) / 2` Mal. Insertion Sort verschiebt statt zu tauschen; bei umgekehrter Reihenfolge sind es ebenfalls `n(n - 1) / 2` Verschiebungen.

Bubble Sort ist oft ungünstig, und die Grundfassung macht besonders viel unnötige Arbeit. Es ist aber nicht bei jeder Eingabe und jeder Messung schlechter: Mit Abbruchprüfung braucht es bei bereits sortierter Eingabe weniger Vergleiche als Selection Sort. Die tatsächliche Laufzeit hängt auch von der Implementierung und den Kosten der einzelnen Schritte ab.

## Selbst prüfen

Ergänze einen Zähler für Zahlenvergleiche und prüfe die Tabellenwerte an vier sortierten und vier umgekehrt sortierten Zahlen.

**Nächster Schritt:** [Wie zählen wir Gruppen sortierter Zahlen?]({% post_url 2026-12-15-10-gruppen-zaehlen %})
