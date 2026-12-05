---
title: "Advising"
layout: gridlay
permalink: /advising/
seo_title: "Advising & Student Mentoring – Shivvrat Arya"
description: "Student research mentoring, master's and undergraduate project advisement, and doctoral/thesis committee service by Shivvrat Arya at NJIT."
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/teaching-advising.css' | relative_url }}">

<div class="academic-records" markdown="1">

<p class="page-lede">Student research mentoring and dissertation, qualifying examination, and thesis committee service.</p>

{% assign adv = site.data.advising %}
<nav class="chip-nav" aria-label="Advising sections" markdown="0">
{%- if adv.current_advisees.size > 0 %}<a href="#student-research-mentoring">Student Research Mentoring <span class="chip-count">{{ adv.current_advisees.size }}</span></a>{% endif %}
{%- if adv.graduated_advisees.size > 0 %}<a href="#former-advisees">Former Advisees <span class="chip-count">{{ adv.graduated_advisees.size }}</span></a>{% endif %}
{%- if adv.dissertation_committee.size > 0 %}<a href="#dissertation-committees">Dissertation Committees <span class="chip-count">{{ adv.dissertation_committee.size }}</span></a>{% endif %}
{%- if adv.qualifying_exam_committee.size > 0 %}<a href="#qualifying-examination-committees">Qualifying Examination Committees <span class="chip-count">{{ adv.qualifying_exam_committee.size }}</span></a>{% endif %}
{%- if adv.thesis_committee.size > 0 %}<a href="#thesis-committees">Thesis Committees <span class="chip-count">{{ adv.thesis_committee.size }}</span></a>{% endif %}
</nav>

{% assign advising_levels = "PhD|MS|BS" | split: "|" %}
{% if adv.current_advisees.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="student-research-mentoring">Student Research Mentoring</h2>
{%- for level in advising_levels %}
{%- assign level_advisees = adv.current_advisees | where: "level", level %}
{%- if level_advisees.size > 0 %}
<h3 class="record-group-title">{{ level }} Students<span class="record-group-count">{{ level_advisees.size }}</span></h3>
<div class="record-grid">
{%- assign project_groups = level_advisees | group_by: "title" %}
{%- for project in project_groups %}
<article class="record-card">
<p class="record-meta"><span class="record-type">{{ level }} Research Project</span><span class="record-sep">&mdash;</span><span class="record-date">{{ project.items.size }} {% if project.items.size == 1 %}student{% else %}students{% endif %}</span></p>
<h4 class="record-title">{% if project.name and project.name != "" %}{{ project.name }}{% else %}Research project{% endif %}</h4>
<ul class="record-list">
{%- for student in project.items %}
<li><span><strong>{% if student.website %}<a href="{{ student.website }}" target="_blank" rel="noopener">{{ student.name }}</a>{% else %}{{ student.name }}{% endif %}</strong>{% if student.courses and student.courses.size > 0 %}<span class="record-note">{{ student.courses | join: "; " }}</span>{% endif %}</span><span class="record-when">{{ student.university | default: "NJIT" }}</span></li>
{%- endfor %}
</ul>
</article>
{%- endfor %}
</div>
{%- endif %}
{%- endfor %}
</div>
{% endif %}

{% if adv.graduated_advisees.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="former-advisees">Former Advisees</h2>
{%- for level in advising_levels %}
{%- assign level_advisees = adv.graduated_advisees | where: "level", level %}
{%- if level_advisees.size > 0 %}
<h3 class="record-group-title">{{ level }} Students<span class="record-group-count">{{ level_advisees.size }}</span></h3>
<div class="record-grid">
{%- for student in level_advisees %}
<article class="record-card">
<p class="record-meta"><span class="record-type">{{ student.role }}</span><span class="record-sep">&mdash;</span><span class="record-date">{{ student.university | default: "NJIT" }}</span>{% if student.graduation_year %}<span class="record-pill">{{ student.graduation_year }}</span>{% endif %}</p>
<h4 class="record-title">{% if student.website %}<a href="{{ student.website }}" target="_blank" rel="noopener">{{ student.name }}</a>{% else %}{{ student.name }}{% endif %}</h4>
<dl class="record-facts">
{%- if student.thesis_title %}<dt>Thesis</dt><dd>{{ student.thesis_title }}</dd>{% endif %}
{%- if student.current_position %}<dt>Position</dt><dd>{{ student.current_position }}</dd>{% elsif student.first_position %}<dt>Position</dt><dd>{{ student.first_position }}</dd>{% endif %}
</dl>
</article>
{%- endfor %}
</div>
{%- endif %}
{%- endfor %}
</div>
{% endif %}

{% if adv.dissertation_committee.size > 0 %}
{% assign current_diss = adv.dissertation_committee | where: "status", "current" %}
{% assign graduated_diss = adv.dissertation_committee | where: "status", "graduated" %}
<div class="section-card" markdown="0">
<h2 id="dissertation-committees">Dissertation Committees</h2>
{%- if current_diss.size > 0 %}
<h3 class="record-group-title">Current<span class="record-group-count">{{ current_diss.size }}</span></h3>
{% include committee-cards.html items=current_diss label="Ph.D. Dissertation" %}
{%- endif %}
{%- if graduated_diss.size > 0 %}
<h3 class="record-group-title">Completed<span class="record-group-count">{{ graduated_diss.size }}</span></h3>
{% include committee-cards.html items=graduated_diss label="Ph.D. Dissertation" when="year" %}
{%- endif %}
</div>
{% endif %}

{% if adv.qualifying_exam_committee.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="qualifying-examination-committees">Qualifying Examination Committees</h2>
{% include committee-cards.html items=adv.qualifying_exam_committee label="Qualifying Exam" when="date" %}
</div>
{% endif %}

{% if adv.thesis_committee.size > 0 %}
{% assign current_thesis = adv.thesis_committee | where: "status", "current" %}
{% assign graduated_thesis = adv.thesis_committee | where: "status", "graduated" %}
<div class="section-card" markdown="0">
<h2 id="thesis-committees">Thesis Committees</h2>
{%- if current_thesis.size > 0 %}
<h3 class="record-group-title">Current<span class="record-group-count">{{ current_thesis.size }}</span></h3>
{% include committee-cards.html items=current_thesis label="Thesis" %}
{%- endif %}
{%- if graduated_thesis.size > 0 %}
<h3 class="record-group-title">Completed<span class="record-group-count">{{ graduated_thesis.size }}</span></h3>
{% include committee-cards.html items=graduated_thesis label="Thesis" when="year" %}
{%- endif %}
</div>
{% endif %}

{% if adv.current_advisees.size == 0 and adv.graduated_advisees.size == 0 and adv.dissertation_committee.size == 0 and adv.qualifying_exam_committee.size == 0 and adv.thesis_committee.size == 0 %}
<div class="section-card">
<p><em>Advising information coming soon.</em></p>
</div>
{% endif %}

</div>
