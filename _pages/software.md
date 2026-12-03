---
title: "Software"
description: "Open-source software from Shivvrat Arya, including the NeuPI library for neural probabilistic inference, and ARIA Lab project pages."
layout: gridlay
permalink: /software/
---

<link rel="stylesheet" href="{{ '/assets/css/responsive.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/bibliography.css' | relative_url }}">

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
<p>Interactive demos, setup instructions, datasets, and code overviews for our research projects are hosted on <a href="https://aria-research-lab.github.io/projects/" target="_blank" rel="noopener noreferrer">All ARIA Lab Open-Source Projects</a>:</p>
<ul>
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

<!-- <div class="jumbotron">
<div class="row align-items-end">
<div class="col-md-9 col-sm-12">
<h4><b>QBMMlib: Moment Methods for Fully-coupled Flows</b></h4>
<a href="https://github.com/sbryngelson/QBMMlib" target="_blank"><button class="btn btn-primary btn-sm">GIT: QBMMLIB</button></a>
<a href="https://github.com/sbryngelson/PyQBMMlib" target="_blank"><button class="btn btn-primary btn-sm">GIT: PyQBMMLIB</button></a>
<a href="{{ site.baseurl }}/papers/bryngelson-SoftX-20.pdf" target="_blank"><button class="btn btn-danger btn-sm">PAPER</button></a> 

<b>Author:</b>
<i>S. H. Bryngelson</i>

<b>QBMMlib</b> is an <a href="https://github.com/sbryngelson/QBMMlib" target="_blank">open source Mathematica package</a> for solving populating balance equations with quadrature-based moment methods (QBMMs).
QBMMs are used for fully-coupled disperse flow and combustion problems.
However, formulating and closing the corresponding governing equations can be complex.
QBMMlib makes using these methods simple and accessible:
- Symbolic and automatic formulation of moment transport equations for a population balance equation and dynamical system
- Moment inversion trades moment sets for quadrature points
    - Algorithms: QMOM, HyQMOM, CQMOM, and more
- Quadratures closes the moment transport and governing flow equations 
- Embedded Runge--Kutta algorithms for _realizable_ time integration

The algorithm initialization and solution can span _just 13 lines of code_.
Example notebooks demonstrate QBMMlib on bubble dynamics problems.

<b><a href="https://github.com/sbryngelson/PyQBMMlib" target="_blank">PyQBMMlib:</a></b> With Esteban Cisneros I developed a Python version of QBMMlib that leverages JIT compiling for significantly improved performance.

</div>
<div class="col-md-3 col-sm-12">
  <iframe src="https://player.vimeo.com/video/456290405?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="132px" frameborder="0" allow="autoplay"></iframe>
</div>
</div>
</div> -->


<!-- [//]: # ()
[//]: # (<div class="jumbotron">)

[//]: # (<div class="row align-items-end">)

[//]: # (<div class="col-md-9 col-sm-12">)

[//]: # (<a href="https://mfc-caltech.github.io" target="_blank">)

[//]: # (<img src="{{ site.baseurl }}/images/software/mfc-logo2.png" width="50%" />)

[//]: # (</a>)

[//]: # (<h4><b>High-fidelity Multiphase Flow Simulation</b></h4>)

[//]: # (<a href="https://mfc-caltech.github.io" target="_blank"><button class="btn btn-success btn-sm">WEBSITE</button></a>)

[//]: # (<a href="https://github.com/ComputationalFlowPhysics/MFC-Caltech" target="_blank"><button class="btn btn-primary btn-sm">GITHUB</button></a>)

[//]: # (<a href="{{ site.baseurl }}/papers/bryngelson-CPC-19.pdf" target="_blank"><button class="btn btn-danger btn-sm">PAPER</button></a> )

[//]: # ()
[//]: # (<b>Authors:</b>)

[//]: # (<i>S. H. Bryngelson, V. Coralic, K. Schmidmayer, J. S. Spratt, M. Rodriguez, B. Stevens, A. Charalampopoulos, S. Cao, J. Meng, K. Maeda</i>)

[//]: # ()
[//]: # (MFC is an open source parallel simulation software for multi-component, multi-phase, and bubbly flows. )

[//]: # (Its efficient simulation algorithm is capable of solving flows like droplet atomization, bubble cavitation, and their interactions with strong shocks.)

[//]: # (The simulation method consists of:)

[//]: # (- 5- and 6-equation diffuse-interface models)

[//]: # (- High-order-accurate WENO interface-capturing methods)

[//]: # (- HLL-type Riemann solvers)

[//]: # (- Sub-grid bubble models)

[//]: # (- TVD time-integration schemes )

[//]: # ()
[//]: # (MFC is actively developed and gaining capabilities for QMOM-based solutions to sub-grid flows and neural-network enhanced interface capturing.)

[//]: # (</div>)

[//]: # (<div class="col-md-3 col-sm-12">)

[//]: # (  <iframe src="https://player.vimeo.com/video/455887952?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="126px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (  <iframe src="https://player.vimeo.com/video/455888264?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="126px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # ()
[//]: # (<div class="jumbotron">)

[//]: # (<div class="row align-items-end">)

[//]: # (<div class="col-md-9 col-sm-12">)

[//]: # (<a href="https://code-mphi.github.io/ECOGEN/" target="_blank">)

[//]: # (<img src="{{ site.baseurl }}/images/software/ecogen.png" width="60%" />)

[//]: # (</a>)

[//]: # (<h4><b>Multiphase and Capillary Flow Solver</b></h4>)

[//]: # (<a href="https://code-mphi.github.io/ECOGEN/" target="_blank"><button class="btn btn-success btn-sm">WEBSITE</button></a>)

[//]: # (<a href="https://github.com/code-mphi/ECOGEN" target="_blank"><button class="btn btn-primary btn-sm">GITHUB</button></a>)

[//]: # (<a href="http://dx.doi.org/10.1016/j.cpc.2019.107093" target="_blank"><button class="btn btn-danger btn-sm">PAPER</button></a> )

[//]: # ()
[//]: # (<b>Authors:</b>)

[//]: # (<i>K. Schmidmayer, E. Daniel, S. Le Martelot, S. H. Bryngelson, F. Petitpas</i>)

[//]: # ()
[//]: # (ECOGEN is an open source fluid flow simulation tool.)

[//]: # (Interface- and shock-capturing methods handle single-phase gas dynamics and multi-phase and multi-physics flows.)

[//]: # (Unstructured grids and adaptive mesh refinement &#40;AMR&#41; enable resolution of otherwise inaccessible spatiotemporal scales.)

[//]: # (Multiphase ECOGEN simulations regularly scale up to thousands of cores.)

[//]: # (The code base is object-oriented and modular, assisting future development.)

[//]: # (</div>)

[//]: # (<div class="col-md-3 col-sm-12">)

[//]: # (  <iframe src="https://player.vimeo.com/video/456283026?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="180px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (  <iframe src="https://player.vimeo.com/video/455889269?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="70px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # ()
[//]: # (<div class="jumbotron">)

[//]: # (<div class="row align-items-end">)

[//]: # (<div class="col-md-9 col-sm-12">)

[//]: # (<a href="https://xpacc-dev.bitbucket.io/PlasCom2/" target="_blank">)

[//]: # (<img src="{{ site.baseurl }}/images/software/xpacc.png" width="50%" />)

[//]: # (</a>)

[//]: # (<h4><b>PlasCom2: Multi-physics Turbulent Flows</b></h4>)

[//]: # (<a href="https://xpacc-dev.bitbucket.io/PlasCom2/" target="_blank"><button class="btn btn-success btn-sm">WEBSITE</button></a>)

[//]: # ()
[//]: # (<b>Authors:</b>)

[//]: # (<i>M. Campbell, E. Cisneros, S. H. Bryngelson, D. Buchta, M. Anderson, M. Diener, M. Smith</i>)

[//]: # ()
[//]: # (PlasCom2 is a variable-order, single- and multi-block &#40;overset&#41;, compressible Navier--Stokes solver. )

[//]: # (It supports curvilinear domains discretized by multiple, overlapping block-structured grids.)

[//]: # (Hybrid MPI+X and OpenMP handle parallel communication and GPGPU offloading.)

[//]: # (PlasCom2 utilizes home-grown libraries to manage these interactions:)

[//]: # (* **Pick-Pocket**: Dynamic discovery of data movement optimizes data motion)

[//]: # (* **Hydra**: Offloads OpenMP threads to GPGPUs, manages data movement)

[//]: # (* **TanGram**: Manages architecture-neutral computational kernels )

[//]: # (* **Leap**: Multi-rate time integration to mitigate grid/timestep limitations)

[//]: # ()
[//]: # (PlasCom2 routinely scales to all available processing units on the largest machines in the United States, including modern Sierra-like architectures.)

[//]: # (</div>)

[//]: # (<div class="col-md-3 col-sm-12">)

[//]: # (  <div style="background-color:black;">)

[//]: # (  <iframe src="https://player.vimeo.com/video/455887825?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="140px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (  <iframe src="https://player.vimeo.com/video/456436051?autoplay=1&loop=1&autopause=0&muted=1&quality=240p&background=1" height="130px" frameborder="0" allow="autoplay"></iframe>)

[//]: # (  </div>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # ()
[//]: # ( )
[//]: # (<div class="jumbotron">)

[//]: # (<div class="row align-items-end">)

[//]: # (<div class="col-md-9 col-sm-12">)

[//]: # (<img src="{{ site.baseurl }}/images/software/rbc3d.png" width="50%" />)

[//]: # (<h4><b>Spectral Boundary Integral Solver for Cell-scale Flows</b></h4>)

[//]: # ()
[//]: # (<b>Authors:</b>)

[//]: # (<i>S. H. Bryngelson, H. Zhao, A. Isfahani, J. B. Freund</i>)

[//]: # ()
[//]: # (RBC3D is a flow solver for soft capsules and cells.)

[//]: # (It solves the boundary integral form of the Stokes equations via an algorithm tailored for cell-scale simulations:)

[//]: # (* Spectrally-accurate spherical harmonics represent the deforming surfaces)

[//]: # (* Modified Green's function approximation used for near-range interactions)

[//]: # (* Electrostatic-like repulsion prevents cells from intersecting)

[//]: # (* Weak-formulation of no-slip boundary conditions &#40;e.g., vessel walls&#41;)

[//]: # ()
[//]: # (These features ensure that simulations are robust.)

[//]: # (Parallel communication &#40;MPI&#41; enables large simulations, such as model vascular networks.)

[//]: # (</div>)

[//]: # (<div class="col-md-3 col-sm-12">)

[//]: # (  <img src="{{ site.baseurl }}/images/respic/network.jpeg" width="175px "/>)

[//]: # (</div>)

[//]: # (</div>)

[//]: # (</div>) -->
