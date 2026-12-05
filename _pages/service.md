---
title: "Service"
description: "Professional service of Shivvrat Arya: journal and conference reviewing, university committees, and student leadership."
layout: gridlay
permalink: /service/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}">

{%- comment -%} Group by venue type: the section name or a conference/journal tag decides. {%- endcomment -%}
{% assign journal_service = "" | split: "" %}
{% assign conference_service = "" | split: "" %}
{% assign other_professional_service = "" | split: "" %}
{%- for item in site.data.academic_service %}
{%- if item.section contains 'Journal' or item.tags contains 'journal' %}{% assign journal_service = journal_service | push: item %}
{%- elsif item.section contains 'Conference' or item.section == 'Area Chair' or item.tags contains 'conference' %}{% assign conference_service = conference_service | push: item %}
{%- else %}{% assign other_professional_service = other_professional_service | push: item %}{% endif %}
{%- endfor %}
{% assign student_service = site.data.organizational_responsibilities | where: "scope", "student" %}
{% assign community_service = site.data.organizational_responsibilities | where: "scope", "community" %}
{% assign grouped_organizational = site.data.organizational_responsibilities | where_exp: "item", "item.scope == 'department' or item.scope == 'university'" %}

<div class="stat-strip" markdown="0">
{%- if journal_service.size > 0 %}
<a class="stat-tile" href="#journal-service"><span class="stat-value">{{ journal_service.size }}</span><span class="stat-label">Journals</span></a>
{%- endif %}
{%- if conference_service.size > 0 %}
<a class="stat-tile" href="#conference-service"><span class="stat-value">{{ conference_service.size }}</span><span class="stat-label">Conference roles</span></a>
{%- endif %}
{%- if grouped_organizational.size > 0 %}
<a class="stat-tile" href="#university-service"><span class="stat-value">{{ grouped_organizational.size }}</span><span class="stat-label">University committees</span></a>
{%- endif %}
{%- assign leadership_count = student_service.size | plus: community_service.size %}
{%- if leadership_count > 0 %}
<a class="stat-tile" href="#student-leadership"><span class="stat-value">{{ leadership_count }}</span><span class="stat-label">Student leadership</span></a>
{%- endif %}
</div>

<div class="section-card" markdown="0">
<h2 id="professional-service">Professional Service</h2>
{% if journal_service.size > 0 or conference_service.size > 0 or other_professional_service.size > 0 %}
{%- if conference_service.size > 0 %}
<h3 class="record-group-title" id="conference-service">Conferences</h3>
<div class="record-grid record-grid--masonry">
{%- assign conference_roles = conference_service | group_by: "section" %}
{%- for role_group in conference_roles %}
<article class="record-card">
<h4 class="record-title">{% if role_group.name == "Conference Program Committee" %}Program Committee Member{% else %}{{ role_group.name }}{% endif %}</h4>
<ul class="record-list">
{%- for item in role_group.items %}
<li><span>{{ item.display }}</span></li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
</div>
{%- endif %}
{%- if journal_service.size > 0 %}
<h3 class="record-group-title" id="journal-service">Journals</h3>
<div class="record-grid record-grid--masonry">
{%- assign journal_roles = journal_service | group_by: "section" %}
{%- for role_group in journal_roles %}
<article class="record-card">
<h4 class="record-title">{{ role_group.name }}</h4>
<ul class="record-list">
{%- for item in role_group.items %}
<li><span>{{ item.display }}</span></li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
</div>
{%- endif %}
{%- if other_professional_service.size > 0 %}
<h3 class="record-group-title" id="additional-professional-service">Additional Professional Service</h3>
<div class="record-grid record-grid--masonry">
{%- assign other_roles = other_professional_service | group_by: "role" %}
{%- for role_group in other_roles %}
<article class="record-card">
<h4 class="record-title">{{ role_group.name }}</h4>
<ul class="record-list">
{%- for item in role_group.items %}
<li><span>{{ item.display }}</span></li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
</div>
{%- endif %}
{% else %}
<p><em>Professional service information coming soon.</em></p>
{% endif %}
</div>

{% if grouped_organizational.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="university-service">University Service</h2>
<div class="record-grid">
{%- assign institutions = grouped_organizational | group_by: "institution" %}
{%- for institution in institutions %}
{%- assign institution_items = grouped_organizational | where: "institution", institution.name %}
{%- assign service_scopes = "department|university" | split: "|" %}
{%- for scope in service_scopes %}
{%- assign scope_items = institution_items | where: "scope", scope %}
{%- if scope_items.size > 0 %}
{%- assign scope_roles = scope_items | group_by: "role" %}
{%- for role_group in scope_roles %}
<article class="record-card">
<p class="record-meta"><span class="record-type">{% if scope == "department" %}Department Service{% else %}University Service{% endif %}</span><span class="record-sep">&mdash;</span><span class="record-date">{{ role_group.items.size }} {% if role_group.items.size == 1 %}committee{% else %}committees{% endif %}</span></p>
<h3 class="record-title">{{ institution.name }}</h3>
<p class="record-sub">{{ role_group.name }}</p>
<ul class="record-list">
{%- for item in role_group.items %}
{%- assign activity = item.activity | strip %}
{%- assign period = item.display | remove_first: activity | strip | remove: "(" | remove: ")" | replace: "-", "&ndash;" %}
{%- assign summary = item.summary | strip %}
<li><span>{% if activity != "" %}{{ activity }}{% else %}{{ item.display }}{% endif %}{% if summary != "" %}<span class="record-note">{{ summary }}</span>{% endif %}</span>{% if activity != "" and period != "" %}<span class="record-when">{{ period }}</span>{% endif %}</li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
{%- endif %}
{%- endfor %}
{%- endfor %}
</div>
</div>
{% endif %}

{% if student_service.size > 0 or community_service.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="student-leadership">Student Leadership and Service</h2>
<div class="record-grid">
{%- assign student_institutions = student_service | group_by: "institution" %}
{%- for institution in student_institutions %}
<article class="record-card">
<p class="record-meta"><span class="record-type">Student Leadership</span></p>
<h3 class="record-title">{{ institution.name }}</h3>
<ul class="record-list">
{%- for item in institution.items %}
<li><span><strong>{{ item.role }}</strong> &middot; {{ item.display }}</span></li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
{%- if community_service.size > 0 %}
<article class="record-card">
<p class="record-meta"><span class="record-type">Community Service</span></p>
<h3 class="record-title">Community</h3>
<ul class="record-list">
{%- for item in community_service %}
{%- assign context = item.context | strip %}
<li><span><strong>{{ item.role }}</strong> &middot; {{ item.display }}{% if context != "" %}<span class="record-note">{{ context }}</span>{% endif %}</span></li>
{%- endfor %}
</ul>
</article>
{%- endif %}
</div>
</div>
{% endif %}
