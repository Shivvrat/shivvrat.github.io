---
title: "Talks"
layout: gridlay
permalink: /talks/
description: "Invited talks, tutorials, and conference presentations by Shivvrat Arya."
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="{{ '/assets/css/bibliography.css' | relative_url }}?v={{ site.time | date: '%s' }}">

{% assign invited_talks = site.data.academic_talks | where: "category", "invited" %}
{% assign award_talks = site.data.academic_talks | where: "category", "award" %}

<div class="section-card" markdown="0">
<h2>Invited Talks</h2>
{% if invited_talks.size > 0 %}
{% assign invited_groups = invited_talks | group_by: "group_key" %}
<div class="talk-cards-grid">
{% for grp in invited_groups %}
{% assign primary = grp.items.first %}
{% assign thumb_src = primary.thumbnail | default: "" %}
{% if thumb_src == "" and primary.youtube_id and primary.youtube_id != "" %}
{% assign thumb_src = "https://img.youtube.com/vi/" | append: primary.youtube_id | append: "/hqdefault.jpg" %}
{% endif %}
<div class="talk-card{% if primary.award and primary.award != '' %} talk-card--award{% endif %}">
<div class="talk-card-body">
<p class="talk-card-meta">
<span class="talk-card-type">{{ primary.type_label | default: "Invited Talk" }}</span>
{% if grp.items.size == 1 %}
<span class="talk-card-sep">&mdash;</span>
<span class="talk-card-date">{{ primary.date_display | default: primary.date }}</span>
{% else %}
<span class="talk-card-sep">&mdash;</span>
<span class="talk-card-date">{{ grp.items.size }} deliveries</span>
{% endif %}
{% if primary.format and primary.format != '' %}<span class="talk-format-pill">{{ primary.format }}</span>{% endif %}
</p>
<h3 class="talk-card-title">{{ primary.title }}</h3>
{% if grp.items.size == 1 %}
<p class="talk-card-venue">
{% if primary.venue_url and primary.venue_url != '' %}
<a href="{{ primary.venue_url }}" target="_blank" rel="noopener noreferrer">{{ primary.venue }}</a>
{% else %}
{{ primary.venue }}
{% endif %}
{% if primary.location and primary.location != '' %} &middot; {{ primary.location }}{% endif %}
</p>
{% else %}
<ul class="talk-deliveries-list">
{% for item in grp.items %}
<li><strong>{{ item.date_display | default: item.date }}</strong> &mdash; {% if item.venue_url and item.venue_url != '' %}<a href="{{ item.venue_url }}" target="_blank" rel="noopener noreferrer">{{ item.venue }}</a>{% else %}{{ item.venue }}{% endif %}{% if item.location and item.location != '' %} ({{ item.location }}){% endif %}</li>
{% endfor %}
</ul>
{% endif %}
{% if primary.award and primary.award != '' %}
<p class="talk-card-award"><span class="award-badge"><i class="fa-solid fa-award award-icon" aria-hidden="true"></i> {{ primary.award }}</span></p>
{% endif %}
{% assign has_talk_links = false %}
{% if primary.slides and primary.slides != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.video and primary.video != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.paper and primary.paper != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.code and primary.code != '' %}{% assign has_talk_links = true %}{% endif %}
{% if has_talk_links %}
<div class="talk-card-links">
{% if primary.slides and primary.slides != '' %}<a href="{{ primary.slides }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-chalkboard" aria-hidden="true"></i> Slides</a>{% endif %}
{% if primary.video and primary.video != '' %}<a href="{{ primary.video }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-video" aria-hidden="true"></i> Video</a>{% endif %}
{% if primary.paper and primary.paper != '' %}<a href="{{ primary.paper }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>{% endif %}
{% if primary.code and primary.code != '' %}<a href="{{ primary.code }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>{% endif %}
</div>
{% endif %}
{% if primary.abstract and primary.abstract != '' %}
<details class="talk-abstract-details">
<summary>Abstract</summary>
<p class="talk-abstract-text">{{ primary.abstract }}</p>
</details>
{% endif %}
</div>
{% if thumb_src != "" %}
<img src="{{ thumb_src }}" alt="{{ primary.title | escape }}" class="talk-card-thumb" loading="lazy">
{% endif %}
</div>
{% endfor %}
</div>
{% else %}
<p><em>Invited talks will appear here soon.</em></p>
{% endif %}
</div>

<div class="section-card" markdown="0">
<h2>Conference &amp; Award Presentations</h2>
{% if award_talks.size > 0 %}
{% assign award_groups = award_talks | group_by: "group_key" %}
<div class="talk-cards-grid">
{% for grp in award_groups %}
{% assign primary = grp.items.first %}
{% assign thumb_src = primary.thumbnail | default: "" %}
{% if thumb_src == "" and primary.youtube_id and primary.youtube_id != "" %}
{% assign thumb_src = "https://img.youtube.com/vi/" | append: primary.youtube_id | append: "/hqdefault.jpg" %}
{% endif %}
<div class="talk-card{% if primary.award and primary.award != '' %} talk-card--award{% endif %}">
<div class="talk-card-body">
<p class="talk-card-meta">
<span class="talk-card-type">{{ primary.type_label | default: "Presentation" }}</span>
{% if grp.items.size == 1 %}
<span class="talk-card-sep">&mdash;</span>
<span class="talk-card-date">{{ primary.date_display | default: primary.date }}</span>
{% else %}
<span class="talk-card-sep">&mdash;</span>
<span class="talk-card-date">{{ grp.items.size }} deliveries</span>
{% endif %}
{% if primary.format and primary.format != '' %}<span class="talk-format-pill">{{ primary.format }}</span>{% endif %}
</p>
<h3 class="talk-card-title">{{ primary.title }}</h3>
{% if grp.items.size == 1 %}
<p class="talk-card-venue">
{% if primary.venue_url and primary.venue_url != '' %}
<a href="{{ primary.venue_url }}" target="_blank" rel="noopener noreferrer">{{ primary.venue }}</a>
{% else %}
{{ primary.venue }}
{% endif %}
{% if primary.location and primary.location != '' %} &middot; {{ primary.location }}{% endif %}
</p>
{% else %}
<ul class="talk-deliveries-list">
{% for item in grp.items %}
<li><strong>{{ item.date_display | default: item.date }}</strong> &mdash; {% if item.venue_url and item.venue_url != '' %}<a href="{{ item.venue_url }}" target="_blank" rel="noopener noreferrer">{{ item.venue }}</a>{% else %}{{ item.venue }}{% endif %}{% if item.location and item.location != '' %} ({{ item.location }}){% endif %}</li>
{% endfor %}
</ul>
{% endif %}
{% if primary.award and primary.award != '' %}
<p class="talk-card-award"><span class="award-badge"><i class="fa-solid fa-award award-icon" aria-hidden="true"></i> {{ primary.award }}</span></p>
{% endif %}
{% assign has_talk_links = false %}
{% if primary.slides and primary.slides != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.video and primary.video != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.paper and primary.paper != '' %}{% assign has_talk_links = true %}{% endif %}
{% if primary.code and primary.code != '' %}{% assign has_talk_links = true %}{% endif %}
{% if has_talk_links %}
<div class="talk-card-links">
{% if primary.slides and primary.slides != '' %}<a href="{{ primary.slides }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-chalkboard" aria-hidden="true"></i> Slides</a>{% endif %}
{% if primary.video and primary.video != '' %}<a href="{{ primary.video }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-video" aria-hidden="true"></i> Video</a>{% endif %}
{% if primary.paper and primary.paper != '' %}<a href="{{ primary.paper }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>{% endif %}
{% if primary.code and primary.code != '' %}<a href="{{ primary.code }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>{% endif %}
</div>
{% endif %}
{% if primary.abstract and primary.abstract != '' %}
<details class="talk-abstract-details">
<summary>Abstract</summary>
<p class="talk-abstract-text">{{ primary.abstract }}</p>
</details>
{% endif %}
</div>
{% if thumb_src != "" %}
<img src="{{ thumb_src }}" alt="{{ primary.title | escape }}" class="talk-card-thumb" loading="lazy">
{% endif %}
</div>
{% endfor %}
</div>
{% else %}
<p><em>Conference presentations will appear here soon.</em></p>
{% endif %}
</div>

{% comment %} R01 (2026-12-31): papers whose publications.bib entry has a `video` field (a recorded conference talk); hidden when none does. {% endcomment %}
{% capture paper_talks %}{% bibliography --template bib_talk_video --query @*[video] %}{% endcapture %}
{% if paper_talks contains "talk-card" %}
<div class="section-card paper-talks" markdown="0">
<h2>Recorded Paper Talks</h2>
<p>Conference talks recorded for our papers. Each title opens the paper's page.</p>
{{ paper_talks }}
</div>
{% endif %}
