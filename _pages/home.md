---
title: "Shivvrat Arya – Neurosymbolic AI & Probabilistic Reasoning" # also the link-preview title (og:title)
heading: "Shivvrat Arya"
layout: homelay
permalink: /
seo_title: "Shivvrat Arya – Neurosymbolic AI & Probabilistic Reasoning"
description: "Assistant Professor of Computer Science at NJIT and Director of the ARIA Lab."

---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="{{ '/assets/css/bibliography.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="{{ '/assets/css/home.css' | relative_url }}?v={{ site.time | date: '%s' }}">

<p class="home-lead" markdown="0">Structured, interpretable, and efficient AI that integrates learning, reasoning, and optimization.</p>

<!-- <div class="alert alert-info">
🎓 I am currently on the academic job market! 
</div> -->

<!-- <div class="alert alert-info">
🎓 Shivvrat Arya has joined the Department of Computer Science at the Ying Wu College of Computing, New Jersey Institute of Technology (NJIT) as a Tenure-Track Assistant Professor. 
</div> -->



## Biography

<div class="bio-switcher" markdown="0">
{% assign pi_profile = site.data.pi[0] %}
<div class="bio-short" id="home-bio-short">
{% if pi_profile.bio_short and pi_profile.bio_short != "" %}
{{ pi_profile.bio_short }}
{% else %}
<p>Shivvrat Arya is an Assistant Professor of Computer Science at the Ying Wu College of Computing, New Jersey Institute of Technology (NJIT), Director of the <a href="https://aria-research-lab.github.io/" target="_blank" rel="noopener noreferrer">ARIA Lab</a> <img src="/images/aria-symbol.svg" alt="" class="inline-lab-logo">, and a Core Faculty member of the <a href="https://research.njit.edu/ai/" target="_blank" rel="noopener noreferrer">Center for AI Research</a>. His research develops structured, interpretable, and efficient AI methods that integrate learning, reasoning, and optimization, with a focus on probabilistic and neurosymbolic reasoning, neural combinatorial optimization, structured and multimodal intelligence, and AI for scientific discovery.</p>
<p>He received his Ph.D. in Computer Science from The University of Texas at Dallas, where he was advised by <a href="https://personal.utdallas.edu/~vibhav.gogate/">{{ pi_profile.phd_advisor }}</a> and <a href="https://yuxng.github.io/">{{ pi_profile.phd_co_advisor }}</a>. His doctoral research focused on learning-based methods for probabilistic inference and structured reasoning.</p>
{% endif %}
</div>
{% if pi_profile.bio_long and pi_profile.bio_long != "" %}
<div class="bio-long" id="home-bio-long" hidden>
{{ pi_profile.bio_long }}
</div>
{% endif %}
<div class="bio-controls">
{% if pi_profile.bio_long and pi_profile.bio_long != "" %}
<button type="button" class="bio-control-btn bio-toggle" aria-expanded="false" aria-controls="home-bio-long">Show long bio &darr;</button>
{% endif %}
<button type="button" class="bio-control-btn bio-copy"><i class="far fa-copy" aria-hidden="true"></i> Copy bio</button>
</div>
</div>
<script>
document.addEventListener("DOMContentLoaded", function () {
  var wrap = document.querySelector(".bio-switcher");
  if (!wrap) return;
  var shortEl = wrap.querySelector(".bio-short");
  var longEl = wrap.querySelector(".bio-long");
  var toggleBtn = wrap.querySelector(".bio-toggle");
  var copyBtn = wrap.querySelector(".bio-copy");
  if (toggleBtn && shortEl && longEl) {
    toggleBtn.addEventListener("click", function () {
      var showingLong = shortEl.hidden;
      shortEl.hidden = !showingLong;
      longEl.hidden = showingLong;
      var expanded = !showingLong;
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      toggleBtn.innerHTML = expanded ? "Show short bio &uarr;" : "Show long bio &darr;";
    });
  }
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var activeEl = (longEl && !longEl.hidden) ? longEl : shortEl;
      if (!activeEl) return;
      var text = (activeEl.innerText || activeEl.textContent || "").replace(/\s+\n/g, "\n").trim();
      var done = function () {
        var orig = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copied!';
        setTimeout(function () { copyBtn.innerHTML = orig; }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }
});
</script>

<div class="note-callout home-recruiting" markdown="0"><span class="note-callout-title">Recruiting</span>Dr. Arya is recruiting motivated Ph.D. students ({{ site.data.recruiting.start_terms_ampersand }}) as well as undergraduate and master’s students interested in research in AI and machine learning. <a href="{{ site.data.recruiting.phd_application_deadlines_url }}" target="_blank" rel="noopener">NJIT Ph.D. application deadlines</a>: {{ site.data.recruiting.phd_application_deadlines_text }}. For more details, please see the <a href="{{ site.baseurl }}/hiring/">Join the Lab page</a>.</div>

{% include at_a_glance.html %}

## Research Focus  

{%- assign research_page = site.pages | where: "permalink", "/research/" | first %}
<div class="home-focus-grid" markdown="0">
{%- for d in research_page.directions %}
{%- assign card_id = d.pillar | replace: '&', 'and' | slugify %}
<a class="home-focus-card" href="{{ '/research/' | relative_url }}#{{ card_id }}">
<span class="home-focus-icon" aria-hidden="true"><i class="{{ d.icon }}"></i></span>
<span class="home-focus-title">{{ d.pillar }}</span>
<span class="home-focus-question">{{ d.question }}</span>
</a>
{%- endfor %}
</div>

## Recent Papers

<div class="home-recent-papers" markdown="0">
{% bibliography --template bibtemplate_home --max 3 --query !@phdthesis[year!=0] %}
<p class="home-more-link"><a href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">&rarr;</span></a></p>
</div>

## Selected Projects & Highlights

<p class="home-section-note" markdown="0">More projects and current research activity are on the <a href="https://aria-research-lab.github.io/">ARIA Lab website</a> and its <a href="https://aria-research-lab.github.io/projects/">open-source project pages</a>.</p>

<div class="home-project-list" markdown="0">
<article class="record-card home-project">
<div class="home-project-body">
<h3 class="home-project-title">Real-Time Neural Inference Engine — NeuPI</h3>
<p class="home-project-text">An open-source PyTorch library for self-supervised neural probabilistic inference, combining single-pass neural approximators and test-time optimization to accelerate inference from minutes to microseconds.</p>
<p class="home-project-papers"><span class="home-project-label">Publications</span> <a href="https://proceedings.neurips.cc/paper_files/paper/2024/file/3ae2d3297891cad0c56dd12d60ff7dde-Paper-Conference.pdf" target="_blank" rel="noopener noreferrer">ITSELF (NeurIPS 2024)</a> <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 2%)</span> <a href="https://shivvrat.github.io/certificates/tpm_certificate.jpg" target="_blank" rel="noopener noreferrer" class="award-badge"><i class="fa-solid fa-trophy award-icon" aria-hidden="true"></i> Best Paper Award (UAI TPM 2024)</a>, <a href="https://ojs.aaai.org/index.php/AAAI/article/view/28966" target="_blank" rel="noopener noreferrer">SSMP (AAAI 2024)</a> <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral (Top 3%)</span>, <a href="https://proceedings.mlr.press/v238/arya24b.html" target="_blank" rel="noopener noreferrer">SS-CMPE (AISTATS 2024)</a>, <a href="https://proceedings.mlr.press/v258/arya25a.html" target="_blank" rel="noopener noreferrer">SINE (AISTATS 2025)</a></p>
<span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/neupi/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Shivvrat/NeuPI" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a><a href="https://neupi.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-book" aria-hidden="true"></i> Documentation</a></span>
</div>
</article>
<article class="record-card home-project">
<div class="home-project-body">
<h3 class="home-project-title">Neural-Augmented Classical Solvers</h3>
<p class="home-project-text">Integrating learned heuristics, valid-by-construction dual bounds, and search policies into classical probabilistic inference algorithms to accelerate convergence and reduce search complexity.</p>
<p class="home-project-papers"><span class="home-project-label">Publications</span> <a href="https://arxiv.org/abs/2610.39305" target="_blank" rel="noopener noreferrer">Learning to Bound / L2B (AAAI 2027)</a>, <a href="https://openreview.net/forum?id=fdwZvjybdN" target="_blank" rel="noopener noreferrer">Neural Dual Bounds (NeurIPS 2026)</a> <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 1%)</span>, <a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/af80ce1011eb35fe1023c320158c2ad9-Paper-Conference.pdf" target="_blank" rel="noopener noreferrer">Learning to Condition / L2C (NeurIPS 2025)</a></p>
<p class="home-project-papers"><span class="home-project-label">Ongoing work</span> <a href="https://arxiv.org/abs/2602.01475" target="_blank" rel="noopener noreferrer">BEACON (arXiv 2026)</a>, a neural method that guides local search when many MPE queries are answered on the same graphical model.</p>
<span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/l2b/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (L2B)</a><a href="https://aria-research-lab.github.io/projects/neural-dual-bounds/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (Neural Dual Bounds)</a><a href="https://aria-research-lab.github.io/projects/l2c/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (L2C)</a><a href="https://github.com/brijml/L2C" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code (L2C)</a></span>
</div>
</article>
<article class="record-card home-project">
<div class="home-project-body">
<h3 class="home-project-title">Deep RL for Network Diffusion & Optimization</h3>
<p class="home-project-text">Reinforcement learning policies that amortize combinatorial search over complex networks for influence and fixation maximization—achieving multiple orders of magnitude faster inference than simulation-based methods.</p>
<p class="home-project-papers"><span class="home-project-label">Publications</span> <a href="https://dl.acm.org/doi/10.1145/3746252.3761006" target="_blank" rel="noopener noreferrer">RELINK (CIKM 2025)</a> <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral</span>, <a href="https://doi.org/10.1145/3799682.3840796" target="_blank" rel="noopener noreferrer">LEAP (CIKM 2026)</a></p>
</div>
</article>
<article class="record-card home-project">
<div class="home-project-body">
<h3 class="home-project-title">Procedural Activity Understanding & Task Guidance — CaptainCook4D</h3>
<p class="home-project-text">A 94.5-hour egocentric 4D dataset and benchmark for procedural activity understanding, error recognition, and procedure learning, complementing broader work on explainable activity recognition, AR task guidance, and vision-language models.</p>
<p class="home-project-papers"><span class="home-project-label">Publications</span> <a href="https://doi.org/10.52202/079017-4307" target="_blank" rel="noopener noreferrer">CaptainCook4D (NeurIPS 2024 Datasets & Benchmarks)</a>, <a href="https://doi.org/10.1109/VRW62533.2024.00283" target="_blank" rel="noopener noreferrer">Predictive Task Guidance (IEEE VR Workshops 2024)</a>, <a href="https://doi.org/10.1145/3626961" target="_blank" rel="noopener noreferrer">Explainable Activity Recognition (ACM TiiS 2023)</a>, <a href="https://doi.org/10.1145/3816700" target="_blank" rel="noopener noreferrer">Human-in-the-Loop Feedback (ACM TiiS 2026)</a></p>
<span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/CaptainCook4D/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-folder-open" aria-hidden="true"></i> Lab Page</a><a href="https://captaincook4d.github.io/captain-cook/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/CaptainCook4D/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>
</div>
</article>
<article class="record-card home-project">
<div class="home-project-body">
<h3 class="home-project-title">Communication-Aware Single-Cell Genomics</h3>
<p class="home-project-text">A knowledge-guided variational autoencoder (CoLa-VAE) incorporating cell-cell communication networks to improve single-cell gene expression denoising, communication analysis, and spatial transcriptomic deconvolution.</p>
<p class="home-project-papers"><span class="home-project-label">Preprint</span> <a href="https://doi.org/10.64898/2026.03.28.715052" target="_blank" rel="noopener noreferrer">CoLa-VAE (bioRxiv 2026)</a></p>
<span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/cola-vae/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Yeqing95/CoLa-VAE" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>
</div>
</article>
</div>

For earlier externally funded research contributions, including work supported through DARPA, NSF, and AFOSR projects, see [Funded Projects](/grants/).

<!-- ---

## Education  

- **Ph.D., Computer Science** – {{ site.data.pi[0].education3institution }}  
- **M.S., Computer Science** – {{ site.data.pi[0].education2institution }}  
- **B.Tech., Computer Science and Engineering** – IIIT Vadodara   -->
