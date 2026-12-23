# Lernen in kleinen Schritten

Die Webseite liegt unter <https://legymhueck.github.io/>. Dieses Repository und seine Inhalte sind **öffentlich**. Das Repository `unterricht` bleibt davon getrennt und privat.

## Lizenzierung

Die originalen Artikel und schriftlichen Lerninhalte stehen unter CC BY 4.0
(siehe [LICENSE-CONTENT](LICENSE-CONTENT)). Der originale CSS-, JavaScript-
und HTML-Vorlagencode steht unter MIT (siehe [LICENSE-CODE](LICENSE-CODE)).

## Einmalig: Auf NixOS klonen

Öffne ein Terminal. Die folgenden Befehle legen eine eigene Kopie neben deinem Unterrichts-Repository an:

```bash
mkdir -p ~/GitHub
cd ~/GitHub
gh repo clone legymhueck/legymhueck.github.io
cd ~/GitHub/legymhueck.github.io
```

`gh repo clone` holt das Repository von GitHub auf deinen Rechner. Diesen Schritt brauchst du auf jedem Rechner nur einmal.

Wenn der Zielordner bereits existiert, klone nicht noch einmal hinein. Wechsle stattdessen mit `cd ~/GitHub/legymhueck.github.io` dorthin. Falls er kein passendes Repository enthält, prüfe zuerst seinen Inhalt.

Falls GitHub beim Hochladen eine Anmeldung verlangt, prüfe sie mit `gh auth status`. Melde dich bei Bedarf mit `gh auth login` an und folge den angezeigten Schritten.

## Vor jeder Arbeit: Stand aktualisieren

```bash
cd ~/GitHub/legymhueck.github.io
git status
```

Zeigt `git status` noch eigene, nicht gesicherte Änderungen, prüfe diese zuerst. Arbeite nicht einfach darüber hinweg. Wenn der Arbeitsbereich sauber ist, hole den aktuellen Stand:

```bash
git pull
```

Das ist besonders wichtig, wenn du auch auf einem anderen Rechner oder mit einem KI-Assistenten an der Webseite arbeitest. Bei einem Konflikt oder einer Fehlermeldung halte an und lass dir helfen, statt Änderungen zurückzusetzen.

## Einen Beitrag schreiben

Die Beiträge liegen als Markdown-Dateien in `_posts/`. Ihr Dateiname beginnt mit dem Datum: `JJJJ-MM-TT-titel.md`. Jekyll erstellt daraus beim Veröffentlichen eine Webseite.

Dieses Beispiel legt den heutigen Tag und den Namen `meine-erste-idee` fest und öffnet die Datei in Neovim:

```bash
datei="_posts/$(date +%F)-meine-erste-idee.md"
nvim "$datei"
```

Ersetze `meine-erste-idee` vor dem Ausführen durch einen kurzen, neuen Namen mit Kleinbuchstaben und Bindestrichen. Wähle einen Namen, der noch nicht verwendet wird. Die Variable `datei` gilt für dieses Terminalfenster; die späteren Befehle mit `"$datei"` funktionieren dort weiter.

Schreibe zum Beispiel:

```markdown
---
title: "Eine kleine Unterrichtsidee"
categories: [informatik]
---

# Eine kleine Unterrichtsidee

## Das Problem

Hier beschreibe ich eine kleine Aufgabe.

<details markdown="1">
<summary>Hinweis 1</summary>

Hier steht ein Hinweis, der beim Anklicken sichtbar wird.

</details>

## Ein möglicher Lösungsweg

Hier erkläre ich die einzelnen Schritte.
```

Die Angaben zwischen den `---` enthalten den Titel und die Kategorie. Das Datum nimmt Jekyll hier aus dem Dateinamen. Für einen Beitrag zu Englisch oder Religion kannst du statt `informatik` beispielsweise `englisch` oder `religion` eintragen.

Speichere in Neovim mit <kbd>Esc</kbd>, `:w` und <kbd>Enter</kbd>; mit `:wq` speicherst und schließt du die Datei. In deiner Neovim-Konfiguration schaltet <kbd>Leertaste</kbd>, `r`, `p` die Markdown-Darstellung im Editor um. Das ist keine vollständige Browser-Vorschau der Webseite: aufklappbare Hinweise und Jekyll-Links können dort anders aussehen.

Auch bestehende Beiträge lassen sich mit `nvim _posts/DATEINAME.md` öffnen und bearbeiten.

### Den Beitrag auf der Startseite verlinken

Schau in `index.md`, ob bereits eine automatische Übersicht **Weitere Beiträge** eingerichtet ist. Falls ja, erscheinen neue Beiträge dort nach dem Seitenbau automatisch. Falls nicht, ergänze am Ende von `index.md` einen Link, zum Beispiel:

```markdown
## Weitere Beiträge

- [Eine kleine Unterrichtsidee]({% post_url 2026-12-15-meine-erste-idee %})
```

Ersetze `2026-12-15-meine-erste-idee` durch den tatsächlichen Dateinamen deines Beitrags **ohne** `.md`. Die Startseite und den Beitrag kannst du gemeinsam veröffentlichen.

### Entwürfe und Freigabe

Das Repository auf GitHub ist öffentlich: Alles, was du dorthin hochlädst, kann öffentlich gelesen werden -- auch auf anderen Branches oder in Entwurfsordnern. Bewahre unveröffentlichte oder vertrauliche Entwürfe außerhalb dieses Repositorys auf und übernimm nur freigegebene Inhalte. Prüfe vor dem Veröffentlichen insbesondere personenbezogene Daten und Nutzungsrechte.

## Veröffentlichen

Nach dem Schreiben und Schließen von Neovim im selben Terminal:

```bash
git status
git diff -- "$datei"
git diff -- index.md
```

`git status` zeigt neue und geänderte Dateien. `git diff` zeigt Änderungen an bereits von Git erfassten Dateien; eine neue, noch nicht erfasste Datei zeigt es dabei **nicht**. Lies eine neue Datei daher vor dem Vormerken noch einmal in Neovim oder mit `cat "$datei"`.

Wenn der Beitrag freigegeben ist:

```bash
git add -- "$datei" index.md
git diff --cached
git commit -m "Neuen Beitrag hinzufügen"
git push
```

`git add` merkt den Beitrag und Änderungen an der Startseite für den Commit vor. `git diff --cached` zeigt alle vorgemerkten Änderungen, auch eine neu hinzugefügte Datei; drücke `q`, falls eine seitenweise Anzeige geöffnet wird. Der Commit speichert den Stand lokal; erst `git push` lädt ihn zu GitHub hoch.

Die Variable `datei` ist weg, wenn du das Terminal geschlossen hast. Ersetze in diesem Fall `"$datei"` durch den tatsächlichen Pfad, zum Beispiel `_posts/2026-12-15-meine-erste-idee.md`. Prüfe vor dem Commit mit `git status`, ob nicht versehentlich weitere Dateien vorgemerkt sind.

Wenn du lieber lazygit verwendest: In Neovim öffnet <kbd>Leertaste</kbd>, `g`, `g` lazygit. Dort kannst du die gewünschte Datei mit <kbd>Leertaste</kbd> vormerken, mit `c` committen und mit `P` pushen. Kontrolliere auch hier vorher die Änderungen.

## Ist der Beitrag online?

GitHub Pages baut die Seite nach dem Push automatisch; das kann einige Minuten dauern. Öffne <https://legymhueck.github.io/> und lade die Seite bei Bedarf neu. Neue Beiträge erscheinen über den Link auf der Startseite.

Verwende am besten das heutige Datum oder ein Datum in der Vergangenheit. Ein Beitrag mit zukünftigem Datum wird beim Seitenbau zunächst ausgelassen. Wenn das Datum erreicht ist, erscheint er erst nach einem **erneuten Seitenbau**, zum Beispiel nach einem späteren Push; die bloß verstrichene Zeit startet keinen Build.

Auf GitHub kannst du im Repository unter **Actions** sehen, ob der Seitenbau noch läuft oder fehlgeschlagen ist. Ein fehlgeschlagener Push oder Build sollte zuerst geklärt werden; gehe nicht davon aus, dass der Beitrag schon online ist.

Die bestehende Reihe „Drei häufigste Zahlen“ hat zusätzlich die Angabe `series: drei-haeufigste-zahlen` und wird in ihrer eigenen Übersicht angezeigt. Die Weiterlese-Links verwenden Jekylls `post_url`: Sie funktionieren auf der gebauten Webseite, nicht als normale Dateilinks in der Markdown-Dateiansicht.

## Darstellung

Die Webseite übernimmt zunächst die Hell-Dunkel-Einstellung des Geräts. Über den Knopf oben lässt sie sich umschalten; die Auswahl wird im Browser gespeichert.
