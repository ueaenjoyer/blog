---
title: 'How I Built a Document Agent for Corporate Carbon Footprint Reports'
description: 'A well-read electricity bill, a vision model, arithmetic validation, and calculations in code: how I moved from “a page with AI” to a document agent that produces a dashboard and PDF report with full traceability.'
pubDate: 2026-12-09
lang: en
translationKey: agente-documental-huella-carbono
heroImageAlt: 'Results dashboard: total footprint, Scope 1, Scope 2 and monthly series with synthetic data'
heroImage: '../../../assets/agente-huella-dashboard.webp'
---

A small company rarely keeps its energy consumption in one clean spreadsheet. The information is scattered across electricity bills, diesel, gasoline, or LPG invoices, photos, scans, Word documents, XML files, and spreadsheets.

I started by thinking about “a page with AI.” Then I realized the real product is something else: a **document agent with a human interface**. Not a chatbot that converses, but an assistant that reads documents, validates what it found, explains what will enter the calculation, and waits for human confirmation.

```text
Document
  → extraction
  → deterministic validation
  → human review
  → emissions calculation
  → breakdown dashboard + PDF report
```

The rule holding everything together is simple: **the model proposes data, code validates and calculates, and a person confirms**.

## What the demo does today

The application accepts electricity bills, fuel invoices, photos and scans, Excel records, Word documents, and SRI XML invoices.

For each document it extracts activity type, period, quantities, units, readings when present, issuer, and issue date. A person compares the preview with the extracted fields before anything enters the results.

The final flow separates two decisions:

1. Review each document and click **Save and confirm review**.
2. Once, in the results step, click **Calculate footprint**.

Saving the review does not calculate yet. Batch calculation includes only reviewed documents, does not duplicate if you run it again, and if you later edit an already-calculated document, that document returns to review and its previous consumption is removed until you recalculate.

The deliverable is an interactive dashboard and a downloadable PDF report with total Scope 1 + Scope 2 emissions, electricity versus fuels breakdown, monthly series, fuel-by-fuel breakdown, emission factors used, and traceability from each result back to its source document.

![Results dashboard with total footprint, Scope 1, Scope 2, monthly series, and PDF download](../../../assets/agente-huella-dashboard.webp)

*Dashboard with synthetic data: total footprint, scope breakdown, and monthly series. The PDF is generated from the same confirmed consumptions.*

## Lesson 1: layout matters more than plain text

My most instructive failure came from an electricity bill whose PDF had a text layer. A parser reading only that text produced the wrong document type, the wrong issuer, inverted period dates, and no electricity consumption at all.

The data was there. The problem was that extracted text order is not visual reading order: labels, columns, headers, and third-party collection notices can end up far from their logical sections.

When the same page was sent as a full-page image to a vision model, extraction became exact:

- **770 kWh**
- Readings **71,582 → 72,352**
- Correct billing period: **2021-03-10 to 2021-04-09**
- Correct issue date and issuer

![Review of a synthetic electricity bill with preview, context, extracted fields, and review button](../../../assets/agente-huella-revision.webp)

*Review with a synthetic bill: the agent classifies, shows evidence, and leaves confirmation to the person.*

A second bill, from another distributor with **0 kWh** consumption, was also correctly classified as electricity — not fuel — with readings 222 → 222.

The lesson is not “always use vision.” It is this:

> Use exact parsers for already-structured data, vision for visual documents, and deterministic code to validate and calculate.

Excel, XML, and native Word documents are read directly, without spending tokens. PDFs and photos use vision first when a provider is configured. Deterministic visual parsing remains only as a local fallback, not the main path.

## Lesson 2: electricity and fuel are alternatives

One of the first errors was conceptual. The context classifier treated electricity and fuel as if both had to appear in every document. In practice it said, in effect: “electricity found, but fuel quantity is missing.”

That is wrong:

- An electricity bill belongs to **Scope 2** and does not need fuel.
- A diesel, gasoline, or LPG invoice belongs to **Scope 1** and does not need electricity.
- A bill with zero consumption is still an electricity bill; it simply contributes **0 kWh**.

I encoded that rule in both the prompt and deterministic post-processing. Activity inference now requires quantity/unit evidence for fuel, so a stray word or JSON key cannot turn a utility bill into a fuel invoice.

## Lesson 3: arithmetic must be able to overrule prose

A model can write a convincing summary while still populating the wrong field. I saw a local vision model read **29** —the number of billed days—as kWh, even though the meter readings were 222 → 222.

So after extraction I validate:

- Current reading minus previous reading must match kWh when both are present.
- Period start must not be after period end.
- Issue date must be valid and must not be confused with the due date.
- kWh must be greater than or equal to zero.
- Fuel records need type, quantity, unit, and period.
- Document type must agree with the evidence and extracted fields.

If readings and kWh do not match, the document stays in review with a clear warning. I do not “fix” it by inventing consumption: I leave it visible for a person to correct or for the vision provider to read better.

## Providers: local first, cloud when it helps

The backend hides providers behind one interface:

- **Mock** for deterministic end-to-end tests.
- **Local Ollama** for offline development and fallback.
- **Cloudflare Workers AI** for full-page vision when configured.

In my live test with Cloudflare’s **Llama 4 Scout**, three synthetic documents and two anonymized real-world examples were extracted correctly in about **3.4–4.9 seconds** each. Observed usage was roughly **79 Neurons per document**, around **$0.00087 USD equivalent** in that test.

Those are measurements from this demo, not a pricing promise. Catalogs and rates change, so models and costs should be revalidated before production.

Privacy matters more than model choice: tokens live only in the backend environment, real customer documents should only be sent to a cloud provider with authorization, and a public demo should stay supervised or call-capped.

## Factors: Ecuador first, calculation in code

The demo calculates:

```text
Emissions = activity data × emission factor
```

For Ecuadorian grid electricity it uses the CENACE 2024 factor of **0.1616 tCO₂e/MWh**. Diesel, gasoline, and LPG factors are derived from IPCC defaults where no local factor is used.

The model never calculates emissions. It only returns quantities such as kWh, gallons, litres, kilograms, or cylinders. Code normalizes units and applies versioned factors.

The result is a preliminary inventory for a demo company. It is not a certification and does not by itself prove compliance with Ecuador’s national carbon-neutral program.

## What comes next

The next steps are not “add a chatbot.” They are:

1. Multi-page support with per-page evidence.
2. Field-level evidence or bounding boxes in the review UI.
3. A larger golden set from several Ecuadorian distributors and fuel stations.
4. Production hardening: PostgreSQL, storage, authentication, quotas, and observability.
5. Only later, a RAG assistant with safe database tools and citations for questions such as “Why was this invoice excluded?”

That order matters. A trustworthy document agent first needs reliable extraction, validation, and calculations. Conversation improves the interface; it does not replace correct data.

If you want to replicate the idea, start with one difficult bill, a strict JSON output, arithmetic validation, and human review. When that works repeatedly, the dashboard and PDF stop being a mockup and become a credible deliverable.
