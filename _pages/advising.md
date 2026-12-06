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
{% assign doctoral_committee_count = adv.dissertation_committee.size | plus: adv.qualifying_exam_committee.size %}
{% assign ms_committee_count = adv.thesis_committee.size %}
<nav class="chip-nav" aria-label="Advising sections" markdown="0">
{%- if adv.current_advisees.size > 0 %}<a href="#student-research-mentoring">Student Research Mentoring <span class="chip-count">{{ adv.current_advisees.size }}</span></a>{% endif %}
{%- if adv.graduated_advisees.size > 0 %}<a href="#former-advisees">Former Advisees <span class="chip-count">{{ adv.graduated_advisees.size }}</span></a>{% endif %}
{%- if doctoral_committee_count > 0 %}<a href="#doctoral-committees">Doctoral Committees <span class="chip-count">{{ doctoral_committee_count }}</span></a>{% endif %}
{%- if ms_committee_count > 0 %}<a href="#ms-committees">MS Committees <span class="chip-count">{{ ms_committee_count }}</span></a>{% endif %}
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

{% if doctoral_committee_count > 0 %}
<div class="section-card" markdown="0">
<h2 id="doctoral-committees">Doctoral Committees</h2>
{% if adv.dissertation_committee.size > 0 %}
<h3 class="record-group-title" id="dissertation-committees">Dissertation Committees<span class="record-group-count">{{ adv.dissertation_committee.size }}</span></h3>
{%- assign diss_defenses = adv.dissertation_committee | where: "committee_type", "dissertation_defense" -%}
{%- assign diss_defenses_completed = diss_defenses | where_exp: "item", "item.status == 'completed' or item.status == 'graduated'" -%}
{%- assign diss_defenses_current = diss_defenses | where_exp: "item", "item.status != 'completed' and item.status != 'graduated'" -%}
{%- assign diss_proposals = adv.dissertation_committee | where: "committee_type", "dissertation_proposal" -%}
{%- assign diss_proposals_current = diss_proposals | where_exp: "item", "item.status != 'completed' and item.status != 'graduated'" -%}
{%- assign diss_proposals_completed = diss_proposals | where_exp: "item", "item.status == 'completed' or item.status == 'graduated'" -%}
{%- assign diss_other = adv.dissertation_committee | where_exp: "item", "item.committee_type != 'dissertation_defense' and item.committee_type != 'dissertation_proposal'" -%}
{%- if diss_defenses_completed.size > 0 %}
<h4 class="record-subgroup-title" id="dissertation-defenses">Dissertation Defense &mdash; Completed<span class="record-group-count">{{ diss_defenses_completed.size }}</span></h4>
{% include committee-cards.html items=diss_defenses_completed label="Ph.D. Dissertation Defense" when="date" heading="h5" %}
{%- endif %}
{%- if diss_defenses_current.size > 0 %}
<h4 class="record-subgroup-title">Dissertation Defense &mdash; Current<span class="record-group-count">{{ diss_defenses_current.size }}</span></h4>
{% include committee-cards.html items=diss_defenses_current label="Ph.D. Dissertation Defense" when="date" heading="h5" %}
{%- endif %}
{%- if diss_proposals_current.size > 0 %}
<h4 class="record-subgroup-title" id="dissertation-proposals">Dissertation Proposal{% if diss_proposals_completed.size > 0 %} &mdash; Current{% endif %}<span class="record-group-count">{{ diss_proposals_current.size }}</span></h4>
{% include committee-cards.html items=diss_proposals_current label="Ph.D. Dissertation Proposal" when="date" heading="h5" %}
{%- endif %}
{%- if diss_proposals_completed.size > 0 %}
<h4 class="record-subgroup-title">Dissertation Proposal &mdash; Completed<span class="record-group-count">{{ diss_proposals_completed.size }}</span></h4>
{% include committee-cards.html items=diss_proposals_completed label="Ph.D. Dissertation Proposal" when="date" heading="h5" %}
{%- endif %}
{%- if diss_other.size > 0 %}
{% include committee-cards.html items=diss_other label="Ph.D. Dissertation" when="date" heading="h4" %}
{%- endif %}
{% endif %}
{% if adv.qualifying_exam_committee.size > 0 %}
<h3 class="record-group-title{% if adv.dissertation_committee.size > 0 %} committee-group-divider{% endif %}" id="qualifying-examination-committees">Qualifying Examination Committees<span class="record-group-count">{{ adv.qualifying_exam_committee.size }}</span></h3>
{% include committee-cards.html items=adv.qualifying_exam_committee label="Qualifying Exam" when="date" heading="h4" %}
{% endif %}
</div>
{% endif %}

{% if ms_committee_count > 0 %}
<div class="section-card" markdown="0">
<h2 id="ms-committees">MS Committees</h2>
<h3 class="record-group-title" id="thesis-committees">Thesis Committees<span class="record-group-count">{{ adv.thesis_committee.size }}</span></h3>
{%- assign completed_thesis = adv.thesis_committee | where_exp: "item", "item.status == 'completed' or item.status == 'graduated'" -%}
{%- assign current_thesis = adv.thesis_committee | where_exp: "item", "item.status != 'completed' and item.status != 'graduated'" -%}
{%- if completed_thesis.size > 0 %}
<h4 class="record-subgroup-title">Completed<span class="record-group-count">{{ completed_thesis.size }}</span></h4>
{% include committee-cards.html items=completed_thesis label="M.S. Thesis Defense" when="date" heading="h5" %}
{%- endif %}
{%- if current_thesis.size > 0 %}
<h4 class="record-subgroup-title">Current<span class="record-group-count">{{ current_thesis.size }}</span></h4>
{% include committee-cards.html items=current_thesis label="M.S. Thesis" when="date" heading="h5" %}
{%- endif %}
</div>
{% endif %}

{% if adv.current_advisees.size == 0 and adv.graduated_advisees.size == 0 and doctoral_committee_count == 0 and ms_committee_count == 0 %}
<div class="section-card">
<p><em>Advising information coming soon.</em></p>
</div>
{% endif %}

</div>
