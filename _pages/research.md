---
title: "Research"
description: "Research of Shivvrat Arya: neuro-symbolic reasoning and probabilistic inference, neural combinatorial optimization, structured and multimodal intelligence, and AI for scientific discovery."
layout: research_lay
permalink: /research/
# One card per research direction, rendered by _includes/research_direction_cards.html.
# The home page (_pages/home.md, Research Focus) also shows each direction's pillar, icon, and question.
#   question, approach: summarize every publications.bib paper whose tags map to this pillar (tags.yaml), not only the key works.
# Keep this page a short agenda: details, figures, demos, and full paper lists live on the ARIA Lab direction pages (`lab`).
#   pillar:  research pillar name from _data/publication_tags.yml (drives the topic pills)
#   work:    2-4 key works; link the ARIA Lab project page when one exists, else the publisher or arXiv page.
#            Name each as "<short name> (<venue> <year>)". `awards`: [label, Font Awesome icon, optional link].
#   tools:   optional open-source software or datasets
directions:
  - pillar: Neuro-Symbolic Reasoning and Probabilistic Inference
    icon: fa-solid fa-diagram-project
    question: How can neural learning and symbolic, probabilistic reasoning strengthen each other?
    approach: Self-supervised neural solvers and samplers that answer most-likely-explanation queries directly, including under constraints or with hidden variables; learned proposals, bounds, conditioning, and local-search guidance that help classical solvers find tighter bounds and better solutions; and multi-label classifiers, including deep networks paired with probabilistic models that make image and video predictions more accurate and explainable.
    lab: https://aria-research-lab.github.io/research/neurosymbolic-inference/
    work:
      - name: Neural Dual Bounds (NeurIPS 2026)
        url: https://aria-research-lab.github.io/projects/neural-dual-bounds/
        awards:
          - [Spotlight (Top 1%), fa-solid fa-star]
      - name: L2C (NeurIPS 2025)
        url: https://aria-research-lab.github.io/projects/l2c/
      - name: ITSELF (NeurIPS 2024)
        url: https://aria-research-lab.github.io/projects/itself/
        awards:
          - [Spotlight (Top 2%), fa-solid fa-star]
          - [Best Paper Award (UAI TPM 2024), fa-solid fa-trophy, https://shivvrat.github.io/certificates/tpm_certificate.jpg]
      - name: DDN (AISTATS 2024)
        url: https://aria-research-lab.github.io/projects/ddn/
    tools:
      - [NeuPI library, https://aria-research-lab.github.io/projects/neupi/, fa-solid fa-cube]
  - pillar: Neural Combinatorial Optimization
    icon: fa-solid fa-route
    question: How can machines learn to solve hard optimization problems on graphs quickly?
    approach: Deep reinforcement learning policies for diffusion on networks that choose which connections to activate so information spreads under budget and privacy limits, and which nodes to make active so a competing trait takes over the population, far faster than simulation-based greedy search.
    lab: https://aria-research-lab.github.io/research/neural-combinatorial-optimization/
    work:
      - name: LEAP (CIKM 2026)
        url: https://doi.org/10.1145/3799682.3840796
      - name: RELINK (CIKM 2025)
        url: https://doi.org/10.1145/3746252.3761006
        awards:
          - [Oral, fa-solid fa-bullhorn]
  - pillar: Structured and Multimodal Intelligence
    icon: fa-solid fa-video
    question: How can AI follow multi-step human activities, catch errors, explain its decisions, and learn from human feedback?
    approach: Egocentric video datasets and benchmarks of correct and erroneous procedures; video models that pair deep networks with probabilistic models to recognize co-occurring activities and explain their predictions; augmented-reality guidance that tracks task steps and flags mistakes; and studies of which kinds of human feedback best correct vision-language models.
    lab: https://aria-research-lab.github.io/research/structured-multimodal-intelligence/
    work:
      - name: CaptainCook4D (NeurIPS 2024)
        url: https://aria-research-lab.github.io/projects/CaptainCook4D/
      - name: Human-in-the-loop feedback (ACM TiiS 2026)
        url: https://doi.org/10.1145/3816700
      - name: Predictive task guidance in AR (IEEE VRW 2024)
        url: https://doi.org/10.1109/VRW62533.2024.00283
      - name: Explainable activity recognition (ACM TiiS 2023)
        url: https://doi.org/10.1145/3626961
    tools:
      - [CaptainCook4D dataset, https://captaincook4d.github.io/captain-cook/, fa-solid fa-database]
  - pillar: AI for Scientific Discovery
    icon: fa-solid fa-dna
    question: How can scientific knowledge be built into machine learning models?
    approach: Generative models that use cell-cell communication as prior knowledge to denoise single-cell gene expression and to support communication analysis and spatial transcriptomic deconvolution.
    lab: https://aria-research-lab.github.io/research/ai-for-scientific-discovery/
    work:
      - name: CoLa-VAE (bioRxiv 2026)
        url: https://aria-research-lab.github.io/projects/cola-vae/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}?v={{ site.time | date: '%s' }}">

<div class="ra-intro" markdown="0">
<p class="ra-lede">How can we build AI systems that <strong>reason reliably under uncertainty</strong>, respect <strong>hard constraints</strong>, and <strong>scale</strong> to large structured problems?</p>
<p>Deep learning is flexible but struggles with logical consistency, combinatorial search, and principled uncertainty; symbolic and probabilistic algorithms give guarantees but scale poorly. My work combines the two: neural networks working with probabilistic models, symbolic structure, and classical optimization. It follows four directions.</p>
</div>

{% include research_direction_cards.html %}

<div class="ra-lab" markdown="0">
<div class="ra-lab-text">
<h2 class="ra-lab-title">More at the ARIA Lab</h2>
<p>This work is carried out in the <strong>Algorithms and Architectures for Reasoning and Intelligent Automation (ARIA) Lab</strong> at NJIT, which I direct. The lab website keeps the details in one place: every paper by direction, figures, interactive demos, code, and project pages.</p>
</div>
<div class="ra-lab-actions">
<a href="https://aria-research-lab.github.io/research/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-flask" aria-hidden="true"></i> Lab Research</a>
<a href="https://aria-research-lab.github.io/projects/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-folder-open" aria-hidden="true"></i> Projects &amp; Software</a>
<a href="{{ '/publications/' | relative_url }}" class="project-resource-btn"><i class="fa-solid fa-book-open" aria-hidden="true"></i> All Publications</a>
</div>
</div>
