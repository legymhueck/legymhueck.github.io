---
layout: default
title: Startseite
---

# Lernen in kleinen Schritten

Hier geht es um kleine Probleme, hilfreiche Hinweise und verständliche Lösungswege. Die Beispiele gibt es in Python und Java.

## Informatik: Drei häufigste Zahlen

Wie finden wir die drei Zahlen, die in einer Folge am häufigsten vorkommen? Wir zerlegen das Problem in überschaubare Schritte und lernen dabei Sortierverfahren und ihre Laufzeiten kennen.

**[Mit dem ersten Schritt beginnen]({% post_url 2026-12-15-01-drei-haeufigste-zahlen %})**

### Alle Schritte

{% assign posts = site.posts | where: 'series', 'drei-haeufigste-zahlen' | sort: 'path' %}
{% for post in posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

{% assign weitere_beitraege = site.posts | where_exp: 'post', "post.series != 'drei-haeufigste-zahlen'" %}
{% if weitere_beitraege.size > 0 %}
## Weitere Beiträge

{% for post in weitere_beitraege %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
{% endif %}
