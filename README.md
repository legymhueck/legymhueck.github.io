# Lernen in kleinen Schritten

Die öffentliche Webseite liegt unter <https://legymhueck.github.io/>. Das Unterrichts-Repository bleibt davon getrennt und privat.

## Beiträge bearbeiten

Die Texte stehen als Markdown-Dateien in `_posts/`. Sie können zum Beispiel mit Neovim oder im GitHub-Browser bearbeitet werden.

1. Vor dem Arbeiten die eigene Kopie aktualisieren: `git pull`.
2. Einen Beitrag in `_posts/` bearbeiten und speichern.
3. Die Änderungen prüfen, committen und mit `git push` hochladen.
4. GitHub Pages baut die Webseite automatisch. Nach kurzer Zeit die Seite im Browser prüfen.

Änderungen auf dem Branch `main` sind **öffentlich**, sobald GitHub Pages sie gebaut hat. Entwürfe deshalb nicht dorthin hochladen, bevor sie veröffentlicht werden sollen. Ins öffentliche Repository gehören nur Inhalte und Medien, die veröffentlicht werden dürfen.

Die Webseite übernimmt zunächst die Hell-Dunkel-Einstellung des Geräts. Über den Knopf oben lässt sie sich umschalten; die Auswahl wird im Browser gespeichert.

Neue Beiträge benötigen einen Dateinamen der Form `JJJJ-MM-TT-titel.md` und am Anfang mindestens:

```yaml
---
title: "Titel des Beitrags"
date: JJJJ-MM-TT
categories: [informatik]
---
```

Links zwischen Beiträgen können mit Jekylls `post_url` gesetzt werden. Sie funktionieren nach dem Bauen auf der Webseite; in der Markdown-Dateiansicht werden sie nicht als normale Dateilinks aufgelöst.
