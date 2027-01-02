---
title: "Software"
description: "Open-source software from Shivvrat Arya, including the NeuPI library for neural probabilistic inference, and ARIA Lab project pages."
layout: gridlay
permalink: /software/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="{{ '/assets/css/bibliography.css' | relative_url }}?v={{ site.time | date: '%s' }}">

<div class="section-card" markdown="0">
<h2>NeuPI: A Library for Neural Probabilistic Inference</h2>
<p>
  <a href="https://aria-research-lab.github.io/projects/neupi/" target="_blank" rel="noopener noreferrer" class="btn btn-website">
    <i class="fas fa-globe"></i>
    <span class="btn-text">Project Page</span>
  </a>
  <a href="https://github.com/Shivvrat/NeuPI" target="_blank" rel="noopener noreferrer" class="btn btn-code">
    <i class="fas fa-code"></i>
    <span class="btn-text">GitHub</span>
  </a>
  <a href="https://neupi.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer" class="btn btn-library">
    <i class="fas fa-book"></i>
    <span class="btn-text">Docs</span>
  </a>
  <a href="https://neupi.readthedocs.io/en/latest/details/paper_details.html" target="_blank" rel="noopener noreferrer" class="btn btn-doi">
    <i class="fas fa-file-alt"></i>
    <span class="btn-text">Papers</span>
  </a>
</p>
<p><strong>Authors:</strong> <em>S. Arya, T. Rahman, V. Gogate</em></p>
<p>
  <a href="https://github.com/Shivvrat/NeuPI" target="_blank" rel="noopener noreferrer"><strong>NeuPI</strong></a> is a PyTorch-based library for solving inference tasks in Probabilistic Models (PMs) using neural network surrogates. It provides a modular, self-supervised framework where the probabilistic model itself supplies the supervisory signal—eliminating the need for labeled training data. By learning to approximate inference directly from model structure, <strong>NeuPI</strong> reduces reasoning time from minutes to microseconds while maintaining high fidelity to exact inference results.
</p>
<p><strong>Key features:</strong></p>
<ul>
  <li><strong>Self-Supervised Training</strong>: Trains neural surrogates using only the PM definition, requiring no labeled data.</li>
  <li><strong>Advanced Inference</strong>: Employs the <strong>ITSELF</strong> (Inference-Time Self-Supervised Learning) engine for test-time adaptation, significantly improving inference accuracy.</li>
  <li><strong>Extensible Design</strong>: Built-in factory system for registering custom components</li>
</ul>
<p><strong>Supported Tasks:</strong> Most Probable Explanation (MPE), Marginal MAP (probabilistic circuits)</p>
<p><strong>Supported Models:</strong> Probabilistic Graphical Models, Probabilistic Circuits, Neural Autoregressive Models</p>
<p>The library implements award-winning methods from top-tier AI/ML conferences providing both fast single-pass inference and advanced test-time adaptation capabilities for scalable probabilistic reasoning.</p>
</div>

<div class="section-card" markdown="0">
<h2>ARIA Lab Project Pages</h2>
<p>Interactives, setup instructions, datasets, and code overviews for our research projects are hosted on <a href="https://aria-research-lab.github.io/projects/" target="_blank" rel="noopener noreferrer">All ARIA Lab Open-Source Projects</a>:</p>
<ul>
  <li><a href="https://aria-research-lab.github.io/projects/l2b/" target="_blank" rel="noopener noreferrer"><strong>Learning to Bound (L2B)</strong></a> — Neural upper bounds for branch-and-bound MPE search, monotone in the evidence by construction and calibrated to hold with high probability (AAAI 2027).</li>
  <li><a href="https://aria-research-lab.github.io/projects/neural-dual-bounds/" target="_blank" rel="noopener noreferrer"><strong>Neural Dual Bounds</strong></a> — Valid-by-construction JGLP warm-starts for MAP and constrained MAP inference (NeurIPS 2026 Spotlight), with interactive bound-validity and benchmark explorers.</li>
  <li><a href="https://aria-research-lab.github.io/projects/l2c/" target="_blank" rel="noopener noreferrer"><strong>Learning to Condition (L2C)</strong></a> — Scalable neural conditioning heuristics for MPE inference in high-treewidth PGMs (NeurIPS 2025).</li>
  <li><a href="https://aria-research-lab.github.io/projects/sine/" target="_blank" rel="noopener noreferrer"><strong>SINE</strong></a> — Structural and parameter-aware neural embeddings and discretization for scalable MPE inference (AISTATS 2025).</li>
  <li><a href="https://aria-research-lab.github.io/projects/itself/" target="_blank" rel="noopener noreferrer"><strong>ITSELF and GUIDE</strong></a> — Neural answers to arbitrary MPE queries, with test-time refinement and teacher-student training (NeurIPS 2024 Spotlight).</li>
  <li><a href="https://aria-research-lab.github.io/projects/ssmp/" target="_blank" rel="noopener noreferrer"><strong>SSMP</strong></a> — Self-supervised neural solver for marginal MAP in probabilistic circuits (AAAI 2024 Oral).</li>
  <li><a href="https://aria-research-lab.github.io/projects/ss-cmpe/" target="_blank" rel="noopener noreferrer"><strong>SS-CMPE</strong></a> — Self-supervised learning for constrained MPE in probabilistic graphical models (AISTATS 2024).</li>
  <li><a href="https://aria-research-lab.github.io/projects/ddn/" target="_blank" rel="noopener noreferrer"><strong>Deep Dependency Networks (DDN)</strong></a> — Advanced local-search and ILP inference schemes for multi-label image and video classification (AISTATS 2024).</li>
  <li><a href="https://aria-research-lab.github.io/projects/CaptainCook4D/" target="_blank" rel="noopener noreferrer"><strong>CaptainCook4D</strong></a> — 94.5-hour egocentric 4D dataset and benchmarks for procedural error understanding (NeurIPS 2024 D&amp;B).</li>
  <li><a href="https://aria-research-lab.github.io/projects/cola-vae/" target="_blank" rel="noopener noreferrer"><strong>CoLa-VAE</strong></a> — Cell-cell communication-aware VAE for single-cell representation learning and expression denoising (bioRxiv 2026).</li>
</ul>
</div>
