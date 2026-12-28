---
title: "Nemo's Vector"
permalink: /nemos-vector/
layout: single
classes: wide
author_profile: true
sidebar:
  nav: "products_nav"
---

<div class="ds-vector">

  <!-- Hero -->
  <section class="ds-hero-card" aria-label="Nemo's Vector">
    <span class="ds-hero-card__eyebrow">Open-Source Software</span>
    <h2>Nemo&rsquo;s Vector: Analytical Tools for Retail Investors</h2>
    <p>
      Nemo&rsquo;s Vector is our open-source software track. Right now, the underlying engines live on GitHub as Python codebases built for technical users. Our next milestone is wrapping those engines into simple, browser-friendly apps that any retail investor can run without touching a line of code.
    </p>
  </section>

  <!-- Active Codebases -->
  <span class="ds-section-label">Live on GitHub</span>
  <h2 class="ds-h2" id="repositories">The Underlying Data Engines</h2>
  <p class="ds-lead">
    Both repositories are public and open source. They currently require Python familiarity and serve as the technical foundation for the apps we plan to release next.
  </p>

  <div class="ds-grid-2">
    <article class="ds-card">
      <div>
        <div class="ds-card__kicker">Indian Markets &middot; Python (FinDia)</div>
        <h3>InStoMaDa</h3>
        <p>
          An open-source Python package (<strong>FinDia</strong>) built to extract, clean, and analyse Indian equity market data from the NSE and BSE, including benchmark Total Returns Index (TRI) series and financial statements.
        </p>
      </div>
      <div>
        <a href="https://github.com/deepstratAI/InStoMaDa" target="_blank" rel="noopener noreferrer" class="btn btn--success">
          <i class="fab fa-github" aria-hidden="true"></i> View InStoMaDa
        </a>
      </div>
    </article>

    <article class="ds-card">
      <div>
        <div class="ds-card__kicker">US Markets &middot; Python</div>
        <h3>UStoMaDa</h3>
        <p>
          Our companion open-source repository for pulling and structuring US equity market data, built to support cross-market analysis and future global comparisons.
        </p>
      </div>
      <div>
        <a href="https://github.com/deepstratAI/UStoMaDa" target="_blank" rel="noopener noreferrer" class="btn btn--info">
          <i class="fab fa-github" aria-hidden="true"></i> View UStoMaDa
        </a>
      </div>
    </article>
  </div>

  <!-- Core Capabilities -->
  <span class="ds-section-label">Under the Hood</span>
  <h2 class="ds-h2" id="capabilities">What the FinDia Engine Does Today</h2>
  <div class="ds-cap-grid">
    <div class="ds-cap">
      <h4>Unified Data Extraction</h4>
      <p>Standardises multi-year annual statements, quarterly earnings, and historical price series into one clean interface.</p>
    </div>
    <div class="ds-cap">
      <h4>AI Vision OCR</h4>
      <p>Uses Gemini Vision to digitise scanned financial statements and footnotes into structured tables.</p>
    </div>
    <div class="ds-cap">
      <h4>Local TRI Ingestion</h4>
      <p>Works around exchange rate limits by ingesting local NSE historical files for Total Returns Index benchmarks.</p>
    </div>
    <div class="ds-cap">
      <h4>Risk &amp; Return Metrics</h4>
      <p>Computes calendar CAGR, annualised volatility, Sharpe and Sortino ratios, and market Beta against the TRI.</p>
    </div>
  </div>

  <!-- Build Sequence -->
  <span class="ds-section-label">The Build Sequence</span>
  <h2 class="ds-h2" id="roadmap">How Nemo&rsquo;s Vector Fits Into DeepStratAI</h2>
  <div class="ds-roadmap">
    <div class="ds-stage">
      <div class="ds-stage__step">Stage 1 &middot; Current</div>
      <h4>Release G.I.F.T. Book 1</h4>
      <p>Complete and publish <em>The Arena</em> (Part 1) and <em>The Arsenal</em> (Part 2) alongside their slides and Excel workbenches.</p>
    </div>
    <div class="ds-stage ds-stage--next">
      <div class="ds-stage__step">Stage 2 &middot; Next</div>
      <h4>Launch Simple Open-Source Apps</h4>
      <p>Turn the Python engines in InStoMaDa and UStoMaDa into clean, intuitive apps that non-technical investors can use directly.</p>
    </div>
    <div class="ds-stage ds-stage--later">
      <div class="ds-stage__step">Stage 3 &middot; Following</div>
      <h4>Write Book 2: The Application</h4>
      <p>Use those live tools to walk through portfolio construction, debt choices, and business valuation in real market settings.</p>
    </div>
  </div>

</div>