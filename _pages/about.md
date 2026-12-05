---
title: "About"
layout: about
permalink: /about/
seo_title: "About – Shivvrat Arya"
description: "Biography, research honors, professional recognition, and educational background of Shivvrat Arya, Assistant Professor of Computer Science at NJIT."
---

{% assign pi_profile = site.data.pi[0] %}
<div class="section-card about-bio" markdown="0">
<h2>Biography</h2>
{% if pi_profile.bio_long and pi_profile.bio_long != "" %}
{{ pi_profile.bio_long }}
{% else %}
{{ pi_profile.bio_short }}
{% endif %}
</div>

{% if pi_profile.number_educ >= 1 %}
<div class="section-card" markdown="0">
<h2>Education</h2>
<ol class="edu-timeline">
{%- for i in (1..pi_profile.number_educ) %}
{%- assign education_key = "education" | append: i %}
{%- assign degree_key = education_key | append: "degree" %}
{%- assign institution_key = education_key | append: "institution" %}
{%- assign degree = pi_profile[degree_key] | strip %}
<li class="edu-step">
<span class="edu-dot" aria-hidden="true"></span>
{%- if degree != "" %}
<span class="edu-degree">{{ degree }}</span>
<span class="edu-institution">{{ pi_profile[institution_key] }}</span>
{%- else %}
<span class="edu-degree">{{ pi_profile[education_key] | replace: "-", "&#8211;" }}</span>
{%- endif %}
</li>
{%- endfor %}
</ol>
</div>
{% endif %}

<div class="section-card awards-section" markdown="0">
<h2>Awards &amp; Honors</h2>
{% assign research_awards = site.data.awards | where: "group", "research" %}
{% assign professional_awards = site.data.awards | where: "group", "professional" %}
{% assign earlier_honors = site.data.awards | where: "group", "earlier_honors" %}
{% include award-list.html awards=research_awards heading="Research Recognition" %}
{% include award-list.html awards=professional_awards heading="Professional Recognition" %}
{% include award-list.html awards=earlier_honors heading="Educational Recognition" %}
</div>
