---
title: "Shivvrat Arya – Neurosymbolic AI & Probabilistic Reasoning" # also the link-preview title (og:title)
heading: "Shivvrat Arya"
layout: homelay
permalink: /
seo_title: "Shivvrat Arya – Neurosymbolic AI & Probabilistic Reasoning"
description: "Assistant Professor of Computer Science at NJIT and Director of the ARIA Lab."

---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}">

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

<div class="alert" style="background-color: #FEF3E2; border: 1px solid #F5DEB3; border-radius: 12px; color: #333; padding: 4px 6px; margin-bottom: 12px;">
📢 Dr. Arya is recruiting motivated Ph.D. students ({{ site.data.recruiting.start_terms_ampersand }}) as well as undergraduate and master’s students interested in research in AI and machine learning. <a href="{{ site.data.recruiting.phd_application_deadlines_url }}" target="_blank" rel="noopener">NJIT Ph.D. application deadlines</a>: {{ site.data.recruiting.phd_application_deadlines_text }}. For more details, please see the <a href="{{ site.baseurl }}/hiring" target="_blank">Join the Lab page</a>.
</div>

<div class="alert" style="background-color: #FEF3E2; border: 1px solid #F5DEB3; border-radius: 12px; color: #333; padding: 4px 6px; margin-bottom: 12px;">
For current projects and research activity, visit the <a href="https://aria-research-lab.github.io/">ARIA Lab website</a> and <a href="https://aria-research-lab.github.io/projects/">open-source project pages</a>.
</div>
---

## Research Focus  

<ul class="research-focus-list">
<li><a href="{{ '/research/#neuro-symbolic-reasoning-and-probabilistic-inference' | relative_url }}">Neuro-Symbolic and Probabilistic Reasoning:</a> Integrating deep learning with probabilistic graphical models, circuits, and classical solvers to enable scalable, real-time inference under uncertainty and constraints.</li>
<li><a href="{{ '/research/#neural-combinatorial-optimization' | relative_url }}">Neural Combinatorial Optimization:</a> Developing deep reinforcement learning and graph representation learning methods to learn adaptive, structure-aware decision policies for complex combinatorial and network optimization problems.</li>
<li><a href="{{ '/research/#structured-and-multimodal-intelligence' | relative_url }}">Structured and Multimodal Intelligence:</a> Bridging high-dimensional perception with procedural workflows, temporal reasoning, and human-in-the-loop guidance for procedural video understanding and trustworthy multimodal systems.</li>
<li><a href="{{ '/research/#ai-for-scientific-discovery' | relative_url }}">AI for Scientific Discovery:</a> Incorporating domain priors, biological networks, and mechanistic constraints into deep generative models for structured scientific discovery, with an emphasis on single-cell genomics and computational biology.</li>
</ul>

---

## Selected Projects & Highlights

- **Real-Time Neural Inference Engine — NeuPI**<br>
  An open-source PyTorch library for self-supervised neural probabilistic inference, combining single-pass neural approximators and test-time optimization to accelerate inference from minutes to microseconds.<br>
  **Publications:** [ITSELF (NeurIPS 2024)](https://proceedings.neurips.cc/paper_files/paper/2024/file/3ae2d3297891cad0c56dd12d60ff7dde-Paper-Conference.pdf) <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 2%)</span> <a href="https://shivvrat.github.io/certificates/tpm_certificate.jpg" target="_blank" rel="noopener noreferrer" class="award-badge"><i class="fa-solid fa-trophy award-icon" aria-hidden="true"></i> Best Paper Award (UAI TPM 2024)</a>, [SSMP (AAAI 2024)](https://ojs.aaai.org/index.php/AAAI/article/view/28966) <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral (Top 3%)</span>, [SS-CMPE (AISTATS 2024)](https://proceedings.mlr.press/v238/arya24b.html), [SINE (AISTATS 2025)](https://proceedings.mlr.press/v258/arya25a.html)
  <span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/neupi/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Shivvrat/NeuPI" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a><a href="https://neupi.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-book" aria-hidden="true"></i> Documentation</a></span>

- **Neural-Augmented Classical Solvers**<br>
  Integrating learned heuristics, valid-by-construction dual bounds, and search policies into classical probabilistic inference algorithms to accelerate convergence and reduce search complexity.<br>
  **Publications:** [Learning to Bound / L2B (AAAI 2027)](https://arxiv.org/abs/2610.39305), [Neural Dual Bounds (NeurIPS 2026)](https://openreview.net/forum?id=fdwZvjybdN) <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 1%)</span>, [Learning to Condition / L2C (NeurIPS 2025)](https://proceedings.neurips.cc/paper_files/paper/2025/file/af80ce1011eb35fe1023c320158c2ad9-Paper-Conference.pdf)
  <span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/neural-dual-bounds/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (Neural Dual Bounds)</a><a href="https://aria-research-lab.github.io/projects/l2c/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (L2C)</a><a href="https://github.com/brijml/L2C" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code (L2C)</a></span>
  <br>**Ongoing work:** [BEACON (arXiv 2026)](https://arxiv.org/abs/2602.01475), a neural method that guides local search when many MPE queries are answered on the same graphical model.

- **Deep RL for Network Diffusion & Optimization**<br>
  Reinforcement learning policies that amortize combinatorial search over complex networks for influence and fixation maximization—achieving multiple orders of magnitude faster inference than simulation-based methods.<br>
  **Publications:** [RELINK (CIKM 2025)](https://dl.acm.org/doi/10.1145/3746252.3761006) <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral</span>, [LEAP (CIKM 2026)](https://doi.org/10.1145/3799682.3840796)

- **Procedural Activity Understanding & Task Guidance — CaptainCook4D**<br>
  A 94.5-hour egocentric 4D dataset and benchmark for procedural activity understanding, error recognition, and procedure learning, complementing broader work on explainable activity recognition, AR task guidance, and vision-language models.<br>
  **Publications:** [CaptainCook4D (NeurIPS 2024 Datasets & Benchmarks)](https://doi.org/10.52202/079017-4307), [Predictive Task Guidance (IEEE VR Workshops 2024)](https://doi.org/10.1109/VRW62533.2024.00283), [Explainable Activity Recognition (ACM TiiS 2023)](https://doi.org/10.1145/3626961), [Human-in-the-Loop Feedback (ACM TiiS 2026)](https://doi.org/10.1145/3816700)
  <span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/CaptainCook4D/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-folder-open" aria-hidden="true"></i> Lab Page</a><a href="https://captaincook4d.github.io/captain-cook/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/CaptainCook4D/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>

- **Communication-Aware Single-Cell Genomics**<br>
  A knowledge-guided variational autoencoder (CoLa-VAE) incorporating cell-cell communication networks to improve single-cell gene expression denoising, communication analysis, and spatial transcriptomic deconvolution.<br>
  **Preprint:** [CoLa-VAE (bioRxiv 2026)](https://doi.org/10.64898/2026.03.28.715052)
  <span class="project-resource-links"><a href="https://aria-research-lab.github.io/projects/cola-vae/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Yeqing95/CoLa-VAE" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>

---

For earlier externally funded research contributions, including work supported through DARPA, NSF, and AFOSR projects, see [Funded Projects](/grants/).

<!-- ---

## Education  

- **Ph.D., Computer Science** – {{ site.data.pi[0].education3institution }}  
- **M.S., Computer Science** – {{ site.data.pi[0].education2institution }}  
- **B.Tech., Computer Science and Engineering** – IIIT Vadodara   -->
