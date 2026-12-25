---
title: "Teaching"
description: "Courses taught by Shivvrat Arya at NJIT and The University of Texas at Dallas, with syllabi, course pages, and teaching certificates."
layout: gridlay
permalink: /teaching/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="{{ '/assets/css/teaching-advising.css' | relative_url }}?v={{ site.time | date: '%s' }}">

<div class="academic-records" markdown="1">

<p class="page-lede">Courses, teaching experience, and teaching certificates.</p>

{% comment %}
  Current-semester card: offerings whose class dates (from arya-academic-data via
  _data/academic_teaching.yml) include the build date, padded 3 weeks before the
  first class and 2 weeks after the last (finals). Refreshes on every site build.
{% endcomment %}
{% assign now_s = site.time | date: "%s" | plus: 0 %}
{% assign current_courses = "" | split: "" %}
{% for course in site.data.academic_teaching %}
{% if course.first_class_date and course.first_class_date != "" and course.last_class_date != "" %}
{% assign start_s = course.first_class_date | date: "%s" | plus: 0 | minus: 1814400 %}
{% assign end_s = course.last_class_date | date: "%s" | plus: 0 | plus: 1209600 %}
{% if now_s >= start_s and now_s <= end_s %}{% assign current_courses = current_courses | push: course %}{% endif %}
{% endif %}
{% endfor %}
{% assign teaching_certificates = site.data.certifications | where: "teaching_section", true %}
<nav class="chip-nav" aria-label="Teaching sections" markdown="0">
{%- if current_courses.size > 0 %}<a href="#this-semester">This Semester</a>{% endif %}
{%- if site.data.academic_teaching.size > 0 %}<a href="#teaching-experience">Teaching Experience</a>{% endif %}
{%- if teaching_certificates.size > 0 %}<a href="#teaching-certificates">Certificates</a>{% endif %}
</nav>
{% if current_courses.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="this-semester">This Semester</h2>
<div class="record-grid">
{%- for course in current_courses %}
{%- assign cur_url = course.url | default: "" | strip %}
{%- assign cur_url_lower = cur_url | downcase %}
{%- assign cur_page_url = course.page_url | default: "" | strip %}
{%- assign cur_syllabus_url = course.syllabus_url | default: "" | strip %}
{%- if cur_url != "" %}
{%- if cur_url_lower contains ".pdf" or cur_url_lower contains "/syllabus/" %}
{%- if cur_syllabus_url == "" %}{% assign cur_syllabus_url = cur_url %}{% endif %}
{%- elsif cur_page_url == "" %}
{%- assign cur_page_url = cur_url %}
{%- endif %}
{%- endif %}
{%- capture course_label %}{{ course.course }}{% if course.section != "" %}.{{ course.section }}{% endif %}: {{ course.title }}{% endcapture %}
<article class="record-card record-card--current">
<p class="record-meta"><span class="record-type">{{ course.term }}</span>{% if course.level %}<span class="record-sep">&mdash;</span><span class="record-date">{{ course.level }}</span>{% endif %}<span class="status-pill">Now teaching</span></p>
<h3 class="record-title">{% if cur_page_url != "" %}<a href="{{ cur_page_url | relative_url }}">{{ course_label }}</a>{% elsif cur_syllabus_url != "" %}<a href="{{ cur_syllabus_url | relative_url }}" target="_blank" rel="noopener">{{ course_label }}</a>{% else %}{{ course_label }}{% endif %}</h3>
<dl class="record-facts">
{%- if course.meeting != "" %}<dt>Meets</dt><dd>{{ course.meeting }}{% if course.room != "" %} &middot; {{ course.room }}{% endif %}</dd>{% endif %}
{%- if course.office_hours != "" %}<dt>Office hours</dt><dd>{{ course.office_hours }}</dd>{% endif %}
{%- if course.teaching_assistants.size > 0 %}<dt>Teaching assistant{% if course.teaching_assistants.size > 1 %}s{% endif %}</dt><dd>{% for ta in course.teaching_assistants %}{{ ta.name }}{% unless forloop.last %}; {% endunless %}{% endfor %}</dd>{% endif %}
</dl>
{%- if cur_page_url != "" or cur_syllabus_url != "" %}
<div class="record-actions">
{%- if cur_page_url != "" %}<a class="project-resource-btn" href="{{ cur_page_url | relative_url }}"><i class="fas fa-chalkboard-teacher" aria-hidden="true"></i>Course page</a>{% endif %}
{%- if cur_syllabus_url != "" %}<a class="project-resource-btn" href="{{ cur_syllabus_url | relative_url }}" target="_blank" rel="noopener"><i class="fas fa-file-pdf" aria-hidden="true"></i>Syllabus (PDF)</a>{% endif %}
</div>
{%- endif %}
</article>
{%- endfor %}
</div>
</div>
{% endif %}

<div class="section-card" markdown="0">
<h2 id="teaching-experience">Academic Teaching Experience</h2>
{%- assign teaching_by_institution = site.data.academic_teaching | group_by: "institution" %}
{%- for institution_group in teaching_by_institution %}
{%- assign teaching_by_role = institution_group.items | group_by: "role" %}
{%- for role_group in teaching_by_role %}
<h3 class="record-group-title">{{ institution_group.name }}<span class="record-group-count">{{ role_group.name }}</span></h3>
<div class="record-grid">
{%- for course in role_group.items %}
{%- assign course_url = course.url | default: "" | strip %}
{%- assign course_url_lower = course_url | downcase %}
{%- assign course_number = course.course | default: "" | strip %}
{%- assign course_page_url = course.page_url | default: "" | strip %}
{%- assign course_syllabus_url = course.syllabus_url | default: "" | strip %}
{%- if course_url != "" %}
{%- if course_url_lower contains ".pdf" or course_url_lower contains "/syllabus/" %}
{%- if course_syllabus_url == "" %}{% assign course_syllabus_url = course_url %}{% endif %}
{%- elsif course_page_url == "" %}
{%- assign course_page_url = course_url %}
{%- endif %}
{%- endif %}
<article class="record-card">
<p class="record-meta"><span class="record-type">{{ course.term | replace: " - ", " &ndash; " }}</span>{% if course.level and course.level != "" %}<span class="record-sep">&mdash;</span><span class="record-date">{{ course.level }}</span>{% endif %}</p>
<h4 class="record-title">{% if course_number != "" %}{% if course_url != "" %}<a href="{{ course_url | relative_url }}"{% if course_url == course_syllabus_url %} target="_blank" rel="noopener"{% endif %}>{{ course_number }}</a>{% else %}{{ course_number }}{% endif %} &middot; {% endif %}{{ course.title }}</h4>
{%- if course.department and course.department != "" %}
<p class="record-sub">{{ course.department }}</p>
{%- endif %}
{%- if course_page_url != "" or course_syllabus_url != "" %}
<div class="record-actions">
{%- if course_page_url != "" %}<a class="project-resource-btn" href="{{ course_page_url | relative_url }}"><i class="fas fa-chalkboard-teacher" aria-hidden="true"></i>Course page</a>{% endif %}
{%- if course_syllabus_url != "" %}<a class="project-resource-btn" href="{{ course_syllabus_url | relative_url }}" target="_blank" rel="noopener"><i class="fas fa-file-pdf" aria-hidden="true"></i>Syllabus (PDF)</a>{% endif %}
</div>
{%- endif %}
</article>
{%- endfor %}
</div>
{%- endfor %}
{%- endfor %}

{%- if site.data.academic_teaching.size == 0 %}
<p><em>Teaching information coming soon.</em></p>
{%- endif %}
</div>

{% if teaching_certificates.size > 0 %}
<div class="section-card" markdown="0">
<h2 id="teaching-certificates">Certificates</h2>
<div class="record-grid">
{%- for certificate in teaching_certificates %}
<article class="record-card record-card--award">
<p class="record-meta"><span class="record-type award-meta-icon"><i class="fas fa-certificate" aria-hidden="true"></i></span>{% if certificate.year %}<span class="record-date">{{ certificate.year }}</span>{% endif %}</p>
<h4 class="record-title">{{ certificate.title }}</h4>
{%- if certificate.provider %}
<p class="record-sub">{{ certificate.provider }}</p>
{%- endif %}
{%- if certificate.url %}
<div class="record-actions"><a class="award-badge" href="{{ certificate.url | relative_url }}" target="_blank" rel="noopener"><i class="fas fa-certificate award-icon" aria-hidden="true"></i>View Certificate</a></div>
{%- endif %}
</article>
{%- endfor %}
</div>
<p class="records-more"><a href="{{ '/certifications/' | relative_url }}">All certifications and professional development &rarr;</a></p>
</div>
{% endif %}

</div>

<script src="{{ '/assets/js/section-nav.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
