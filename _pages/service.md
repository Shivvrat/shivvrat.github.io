---
title: "Service"
description: "Professional service of Shivvrat Arya: journal and conference reviewing, university committees, and student leadership."
layout: gridlay
permalink: /service/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}">

{% assign journal_service = site.data.academic_service | where_exp: "item", "item.section contains 'Journal'" %}
{% assign conference_service = site.data.academic_service | where_exp: "item", "item.section contains 'Conference'" %}
{% assign other_professional_service = site.data.academic_service | where_exp: "item", "item.section != 'Journal Reviewer' and item.section != 'Conference Reviewer' and item.section != 'Conference Program Committee'" %}

<div class="section-card">

## Professional Service

{% if journal_service.size > 0 %}
<div class="subsection-card">

### Journals

{% assign journal_roles = journal_service | group_by: "role" %}
<div markdown="0">
{% for role_group in journal_roles %}
<div class="service-role-group">
<p class="service-role-heading">{{ role_group.name }}</p>
<ul class="service-role-list">
{% for item in role_group.items %}
<li>{{ item.display }}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>

</div>
{% endif %}

{% if conference_service.size > 0 %}
<div class="subsection-card">

### Conferences

{% assign conference_roles = conference_service | group_by: "role" %}
<div markdown="0">
{% for role_group in conference_roles %}
<div class="service-role-group">
<p class="service-role-heading">{% if role_group.name == "Program Committee" %}Program Committee Member{% else %}{{ role_group.name }}{% endif %}</p>
<ul class="service-role-list">
{% for item in role_group.items %}
<li>{{ item.display }}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>

</div>
{% endif %}

{% if other_professional_service.size > 0 %}
<div class="subsection-card">

### Additional Professional Service

{% assign other_roles = other_professional_service | group_by: "role" %}
<div markdown="0">
{% for role_group in other_roles %}
<div class="service-role-group">
<p class="service-role-heading">{{ role_group.name }}</p>
<ul class="service-role-list">
{% for item in role_group.items %}
<li>{{ item.display }}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>

</div>
{% endif %}

{% if journal_service.size == 0 and conference_service.size == 0 and other_professional_service.size == 0 %}
<p><em>Professional service information coming soon.</em></p>
{% endif %}

</div>

{% assign student_service = site.data.organizational_responsibilities | where: "scope", "student" %}
{% assign community_service = site.data.organizational_responsibilities | where: "scope", "community" %}
{% assign grouped_organizational = site.data.organizational_responsibilities | where_exp: "item", "item.scope == 'department' or item.scope == 'university'" %}

{% if grouped_organizational.size > 0 %}
<div class="section-card">

## University Service

{% assign institutions = grouped_organizational | group_by: "institution" %}
{% for institution in institutions %}
{% assign institution_items = grouped_organizational | where: "institution", institution.name %}
### {{ institution.name }}

{% assign department_service = institution_items | where: "scope", "department" %}
{% if department_service.size > 0 %}
<div class="subsection-card">

#### Department Service

{% assign dept_roles = department_service | group_by: "role" %}
<div markdown="0">
{% for role_group in dept_roles %}
<div class="service-role-group">
<p class="service-role-heading">{{ role_group.name }}</p>
<ul class="service-role-list">
{% for item in role_group.items %}
<li>{{ item.display }}{% assign summary = item.summary | strip %}{% if summary != "" %}<br><small>{{ summary }}</small>{% endif %}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>

</div>
{% endif %}

{% assign university_service = institution_items | where: "scope", "university" %}
{% if university_service.size > 0 %}
<div class="subsection-card">

#### University Service

{% assign univ_roles = university_service | group_by: "role" %}
<div markdown="0">
{% for role_group in univ_roles %}
<div class="service-role-group">
<p class="service-role-heading">{{ role_group.name }}</p>
<ul class="service-role-list">
{% for item in role_group.items %}
<li>{{ item.display }}{% assign summary = item.summary | strip %}{% if summary != "" %}<br><small>{{ summary }}</small>{% endif %}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>

</div>
{% endif %}

{% endfor %}

</div>
{% endif %}

{% if student_service.size > 0 %}
<div class="section-card">

## Student Leadership and Service

{% assign student_institutions = student_service | group_by: "institution" %}
{% for institution in student_institutions %}
### {{ institution.name }}

<div class="subsection-card">
{% for item in institution.items %}
- <strong>{{ item.role }}:</strong> {{ item.display }}
{% endfor %}
</div>
{% endfor %}

</div>
{% endif %}

{% if community_service.size > 0 %}
<div class="section-card">

## Community Service

<div class="subsection-card">
{% for item in community_service %}
- <strong>{{ item.role }}:</strong> {{ item.display }}{% assign context = item.context | strip %}{% if context != "" %}<br><small>{{ context }}</small>{% endif %}
{% endfor %}
</div>

</div>
{% endif %}
