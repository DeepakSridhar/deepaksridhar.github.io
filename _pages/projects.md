---
layout: page
title: Projects
permalink: /projects/
description: Research projects and publications across multimodal foundation models, diffusion adaptation, video reasoning, and efficient vision.
nav: true
nav_order: 2
---

<style>
  .proj-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 1.25rem;
  }
  @media (max-width: 768px) {
    .proj-grid {
      grid-template-columns: 1fr;
    }
  }
  .proj-card {
    display: flex;
    flex-direction: column;
    background: var(--global-card-bg-color, #ffffff);
    border: 1px solid var(--global-divider-color, #e5e7eb);
    border-radius: 10px;
    overflow: hidden;
    transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
  }
  .proj-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
    border-color: var(--global-theme-color, #2698ba);
  }
  .proj-thumb {
    width: 100%;
    aspect-ratio: 16 / 9;
    background: #ffffff;
    border-bottom: 1px solid var(--global-divider-color, #e5e7eb);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 0.4rem;
  }
  .proj-thumb img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .proj-body {
    padding: 1.1rem 1.2rem 1.15rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .proj-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.55rem;
    flex-wrap: wrap;
  }
  .proj-venue {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 0.18rem 0.55rem;
    border-radius: 999px;
    background: var(--global-theme-color, #2698ba);
    color: #ffffff;
  }
  .proj-tag {
    font-size: 0.74rem;
    color: var(--global-text-color-light, #6b7280);
    font-weight: 500;
  }
  .proj-title {
    font-size: 1.08rem;
    font-weight: 600;
    line-height: 1.3;
    margin: 0 0 0.5rem;
    color: var(--global-text-color, #111827);
  }
  .proj-desc {
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--global-text-color-light, #4b5563);
    margin: 0 0 1rem;
    flex: 1;
  }
  .proj-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: auto;
    padding-top: 0.75rem;
    border-top: 1px solid var(--global-divider-color, #e5e7eb);
  }
  .proj-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.3rem 0.7rem;
    border-radius: 6px;
    border: 1px solid var(--global-divider-color, #d1d5db);
    color: var(--global-text-color, #1f2937);
    text-decoration: none !important;
    transition: all 0.14s ease;
  }
  .proj-btn:hover {
    border-color: var(--global-theme-color, #2698ba);
    color: var(--global-theme-color, #2698ba);
  }
  .proj-btn.primary {
    background: var(--global-theme-color, #2698ba);
    border-color: var(--global-theme-color, #2698ba);
    color: #ffffff !important;
  }
  .proj-btn.primary:hover {
    opacity: 0.9;
  }
  .proj-section-label {
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--global-text-color-light, #6b7280);
    border-bottom: 1px solid var(--global-divider-color, #e5e7eb);
    padding-bottom: 0.45rem;
    margin: 2rem 0 0.5rem;
  }
  .proj-wide {
    grid-column: 1 / -1;
  }
</style>

<div class="proj-section-label" style="margin-top: 0.5rem;">Foundation Model Adaptation &amp; Personalization</div>
<div class="proj-grid">

  <!-- 1. PerSeg (ICLR 2027) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://deepaksridhar.github.io/perseg.github.io/" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/perseg-framework.png' | relative_url }}" alt="PerSeg framework diagram" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">ICLR 2027</span>
        <span class="proj-tag">Qualcomm AI Research · Internship</span>
      </div>
      <h3 class="proj-title">PerSeg: Learning Discriminative Prompts for Mask-free Personalized Segmentation</h3>
      <p class="proj-desc">Predicts identity-discriminative prompts for frozen SAM3 from a single unmasked RGB reference image via negative-aware prompt tuning, amortized offsets, and video adaptation.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://deepaksridhar.github.io/perseg.github.io/" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Project Page</a>
        <a class="proj-btn" href="https://openreview.net/pdf?id=kXfSP8LLOs" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://openreview.net/forum?id=kXfSP8LLOs" target="_blank" rel="noopener noreferrer"><i class="fas fa-external-link-alt"></i> OpenReview</a>
      </div>
    </div>
  </article>

  <!-- 2. Diffusion Meta-Prompting (NeurIPS 2026) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://deepaksridhar.github.io/dmp.github.io/" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/dmp-teaser.png' | relative_url }}" alt="Diffusion Meta-Prompting overview" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">NeurIPS 2026</span>
        <span class="proj-tag">Qualcomm Innovation Fellowship</span>
      </div>
      <h3 class="proj-title">Diffusion Meta-Prompting and Steering (DMP)</h3>
      <p class="proj-desc">Models the distribution of learned prompts using diffusion with test-time latent steering to synthesize generalizable task prompts from natural language with &gt;90% storage reduction.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://deepaksridhar.github.io/dmp.github.io/" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Project Page</a>
        <a class="proj-btn" href="https://deepaksridhar.github.io/dmp.github.io/DMP_NeurIPS_2026.pdf" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://github.com/DeepakSridhar/dmp" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> Code</a>
        <a class="proj-btn" href="https://youtu.be/RVJwp0u2fic" target="_blank" rel="noopener noreferrer"><i class="fab fa-youtube"></i> Video</a>
      </div>
    </div>
  </article>

  <!-- 3. MED-DSLC (ECCV 2026) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://arxiv.org/abs/2607.10985" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/med-dslc.png' | relative_url }}" alt="MED-DSLC architecture" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">ECCV 2026</span>
        <span class="proj-tag">Multi-Domain Classification</span>
      </div>
      <h3 class="proj-title">MED-DSLC: Multi-Expert-Domain Classification via Domain Supervision &amp; Logit Calibration</h3>
      <p class="proj-desc">Multi-expert domain supervision and logit calibration framework enabling accurate, well-calibrated classification across heterogeneous visual domains.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://arxiv.org/pdf/2607.10985" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://arxiv.org/abs/2607.10985" target="_blank" rel="noopener noreferrer"><i class="ai ai-arxiv"></i> arXiv</a>
      </div>
    </div>
  </article>

  <!-- 4. Video Reasoning Without Training (CVPR Findings 2026) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://deepaksridhar.github.io/vreason.github.io/" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/vreason-arch.jpg' | relative_url }}" alt="Video Reasoning Without Training architecture" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">CVPR Findings 2026</span>
        <span class="proj-tag">Qualcomm AI Research · Internship</span>
      </div>
      <h3 class="proj-title">Video Reasoning Without Training (VReason)</h3>
      <p class="proj-desc">Efficient training-free reasoning framework unlocking strong temporal understanding and multi-step inference from pretrained multimodal video foundation models.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://deepaksridhar.github.io/vreason.github.io/" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Project Page</a>
        <a class="proj-btn" href="https://arxiv.org/pdf/2510.17045" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://arxiv.org/abs/2510.17045" target="_blank" rel="noopener noreferrer"><i class="ai ai-arxiv"></i> arXiv</a>
      </div>
    </div>
  </article>

  <!-- 5. Factor Graph Diffusion Models (NeurIPS 2024) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://deepaksridhar.github.io/factorgraphdiffusion.github.io/" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/fgdm-teaser.jpg' | relative_url }}" alt="Factor Graph Diffusion Models teaser" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">NeurIPS 2024</span>
        <span class="proj-tag">Multimodal Diffusion</span>
      </div>
      <h3 class="proj-title">Factor Graph Diffusion Models (FG-DM)</h3>
      <p class="proj-desc">Modular diffusion framework modeling joint distributions of images and conditioning modalities (segmentation, depth, normal, sketch) for high prompt compliance and controllable synthesis.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://deepaksridhar.github.io/factorgraphdiffusion.github.io/" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Project Page</a>
      </div>
    </div>
  </article>

  <!-- 6. Prompt Sliders (ECCV Workshop 2024) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://deepaksridhar.github.io/promptsliders.github.io/" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/prompt-sliders-teaser.png' | relative_url }}" alt="Prompt Sliders teaser" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">ECCV Workshop 2024</span>
        <span class="proj-tag">Controllable Editing</span>
      </div>
      <h3 class="proj-title">Prompt Sliders for Fine-Grained Control, Editing &amp; Erasing</h3>
      <p class="proj-desc">Lightweight prompt-space sliders enabling continuous, fine-grained attribute control, targeted image editing, and concept erasing in pretrained diffusion models.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://deepaksridhar.github.io/promptsliders.github.io/" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Project Page</a>
        <a class="proj-btn" href="https://arxiv.org/pdf/2409.16535" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
      </div>
    </div>
  </article>

</div>

<div class="proj-section-label">Efficient Architectures, Video &amp; Prior Research</div>
<div class="proj-grid">

  <!-- 7. SCHEME (arXiv 2023) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://arxiv.org/abs/2312.00412" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/arch.png' | relative_url }}" alt="SCHEME channel mixer architecture" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">arXiv 2023</span>
        <span class="proj-tag">Efficient Vision Transformers</span>
      </div>
      <h3 class="proj-title">SCHEME: Scalable Channel Mixer for Vision Transformers</h3>
      <p class="proj-desc">Combines block-diagonal MLPs with training-only channel covariance attention (CCA) that decays away at inference for scalable, parameter-efficient ViTs.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://arxiv.org/pdf/2312.00412" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://arxiv.org/abs/2312.00412" target="_blank" rel="noopener noreferrer"><i class="ai ai-arxiv"></i> arXiv</a>
      </div>
    </div>
  </article>

  <!-- 8. Class Semantics-Based Attention (ICCV 2021) -->
  <article class="proj-card">
    <a class="proj-thumb" href="https://openaccess.thecvf.com/content/ICCV2021/papers/Sridhar_Class_Semantics-Based_Attention_for_Action_Detection_ICCV_2021_paper.pdf" target="_blank" rel="noopener noreferrer">
      <img src="{{ '/assets/img/publication_preview/CSA-architecture.png' | relative_url }}" alt="CSA architecture for action detection" loading="lazy" />
    </a>
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">ICCV 2021</span>
        <span class="proj-tag">Action Detection</span>
      </div>
      <h3 class="proj-title">Class Semantics-Based Attention for Action Detection</h3>
      <p class="proj-desc">Leverages class semantic attention to improve temporal action recognition and localization accuracy in untrimmed videos.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://openaccess.thecvf.com/content/ICCV2021/papers/Sridhar_Class_Semantics-Based_Attention_for_Action_Detection_ICCV_2021_paper.pdf" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> PDF</a>
        <a class="proj-btn" href="https://www.youtube.com/watch?v=uJqN-7cLomI" target="_blank" rel="noopener noreferrer"><i class="fab fa-youtube"></i> Video</a>
      </div>
    </div>
  </article>

  <!-- 9. Control Theory / Master's Thesis (ACC / CDC 2018) -->
  <article class="proj-card proj-wide">
    <div class="proj-body">
      <div class="proj-meta">
        <span class="proj-venue">ACC / CDC 2018</span>
        <span class="proj-tag">McGill University · Master’s Thesis</span>
      </div>
      <h3 class="proj-title">Parameter, State &amp; Input Estimation in Linear Time-Varying / LPV Systems</h3>
      <p class="proj-desc">Non-asymptotic B-spline joint estimation framework for smooth linear time-varying and parameter-varying dynamical systems, published at ACC 2018 and IEEE CDC 2018.</p>
      <div class="proj-links">
        <a class="proj-btn primary" href="https://escholarship.mcgill.ca/downloads/kd17cw453" target="_blank" rel="noopener noreferrer"><i class="fas fa-book"></i> Master’s Thesis</a>
        <a class="proj-btn" href="https://ieeexplore.ieee.org/document/8430889" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> ACC 2018</a>
        <a class="proj-btn" href="https://ieeexplore.ieee.org/document/8619673" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i> CDC 2018</a>
      </div>
    </div>
  </article>

</div>
