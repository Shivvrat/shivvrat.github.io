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

<div class="section-card awards-section" markdown="0">
<h2>Awards &amp; Honors</h2>
{% assign research_awards = site.data.awards | where: "group", "research" %}
{% assign professional_awards = site.data.awards | where: "group", "professional" %}
{% assign earlier_honors = site.data.awards | where: "group", "earlier_honors" %}
{% include award-list.html awards=research_awards heading="Research Recognition" %}
{% include award-list.html awards=professional_awards heading="Professional Recognition" %}
{% include award-list.html awards=earlier_honors heading="Educational Recognition" %}
</div>
