---
title: "Products"
permalink: /our-products/
layout: single
classes: wide
author_profile: true
sidebar:
  nav: "products_nav"
---

<style>
  .ds-page { max-width: 960px; }
  .ds-hero-card {
    background: #0f172a;
    color: #f8fafc;
    border-radius: 12px;
    padding: 2.15rem 2rem;
    margin-bottom: 1.75rem;
  }
  .ds-hero-card__eyebrow {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.4);
    border-radius: 999px;
    padding: 0.25rem 0.75rem;
    margin-bottom: 0.9rem;
  }
  .ds-hero-card h2 {
    color: #ffffff;
    margin: 0 0 0.65rem !important;
    border: none !important;
    font-size: 1.6rem;
    line-height: 1.3;
  }
  .ds-hero-card p {
    color: #cbd5e1;
    margin: 0;
    font-size: 0.96rem;
    line-height: 1.7;
  }
  .ds-prod-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 1.35rem;
    margin-bottom: 2.25rem;
  }
  .ds-prod-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-top: 4px solid #0ea5e9;
    border-radius: 10px;
    padding: 1.6rem;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ds-prod-card--vector { border-top-color: #10b981; }
  .ds-prod-card__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.6rem;
    gap: 0.5rem;
  }
  .ds-prod-card__kicker {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0284c7;
  }
  .ds-prod-card--vector .ds-prod-card__kicker { color: #059669; }
  .ds-badge {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background: #e0f2fe;
    color: #0369a1;
  }
  .ds-badge--build { background: #ecfdf5; color: #047857; }
  .ds-prod-card h3 {
    margin: 0 0 0.65rem !important;
    font-size: 1.25rem;
    color: #0f172a;
    border: none !important;
  }
  .ds-prod-card p {
    font-size: 0.93rem;
    line-height: 1.65;
    color: #475569;
    margin: 0 0 1rem;
  }
  .ds-prod-card ul {
    margin: 0 0 1.4rem;
    padding-left: 1.15rem;
    font-size: 0.88rem;
    color: #334155;
    line-height: 1.6;
  }
  .ds-seq {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-left: 4px solid #0f172a;
    border-radius: 0 10px 10px 0;
    padding: 1.4rem 1.6rem;
  }
  .ds-seq h3 {
    margin: 0 0 0.5rem !important;
    font-size: 1.08rem;
    color: #0f172a;
    border: none !important;
  }
  .ds-seq p {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.65;
    color: #334155;
  }
</style>

<div class="ds-page">

  <section class="ds-hero-card" aria-label="DeepStratAI Products">
    <span class="ds-hero-card__eyebrow">Open-Source Initiative</span>
    <h2>Education First. Analytical Tools Second.</h2>
    <p>
      DeepStratAI is built around two connected workstreams for the everyday retail investor: a structured financial curriculum (<strong>Nemo&rsquo;s Tutor</strong>) and open-source analytical software (<strong>Nemo&rsquo;s Vector</strong>). Both are designed to keep an educated human in charge of every financial decision.
    </p>
  </section>

  <div class="ds-prod-grid">
    <article class="ds-prod-card">
      <div>
        <div class="ds-prod-card__meta">
          <span class="ds-prod-card__kicker">01 &middot; Education</span>
          <span class="ds-badge">Active</span>
        </div>
        <h3>Nemo&rsquo;s Tutor</h3>
        <p>
          Our learning hub across YouTube, Substack, and the upcoming <em>Guide to Indian Financial Thinking (G.I.F.T.)</em> book series. Built from first principles for Indian retail participants.
        </p>
        <ul>
          <li>NISM Foundation video series (Series XII, X-A, X-B)</li>
          <li>G.I.F.T. Part 1 (The Arena) &amp; Part 2 (The Arsenal)</li>
          <li>Companion Excel workbenches, slides, and podcasts</li>
        </ul>
      </div>
      <div>
        <a href="/nemos-tutor/" class="btn btn--info btn--large">Explore Nemo&rsquo;s Tutor</a>
      </div>
    </article>

    <article class="ds-prod-card ds-prod-card--vector">
      <div>
        <div class="ds-prod-card__meta">
          <span class="ds-prod-card__kicker">02 &middot; Open-Source Tools</span>
          <span class="ds-badge ds-badge--build">In Development</span>
        </div>
        <h3>Nemo&rsquo;s Vector</h3>
        <p>
          Open-source market data and risk-analytics software built to turn raw Indian and US financial data into clear, repeatable checks for everyday investors.
        </p>
        <ul>
          <li>Core Python data engines live on GitHub (InStoMaDa &amp; UStoMaDa)</li>
          <li>AI-assisted extraction for financial statements and footnotes</li>
          <li>Simple web apps planned for non-technical investors</li>
        </ul>
      </div>
      <div>
        <a href="/nemos-vector/" class="btn btn--success btn--large">Explore Nemo&rsquo;s Vector</a>
      </div>
    </article>
  </div>

  <section class="ds-seq" aria-label="Build Sequence">
    <h3>Why We Build in This Order</h3>
    <p>
      Tools without foundational judgment lead to costly mistakes. We are releasing Book 1 of the G.I.F.T. curriculum (<em>The Arena</em> and <em>The Arsenal</em>) first, followed by intuitive open-source apps under <strong>Nemo&rsquo;s Vector</strong>, and then Book 2 (<em>The Application</em>) to put both together in live portfolio decisions.
    </p>
  </section>

</div>