---
layout: case-study
class: work
published: false
permalink: /work/parker-frontend-architecture/
title: Rebuilding Parker's front-end architecture
summary: "TK one sentence with the outcome first: what got faster, by how much, and what that let the business do."
company: Parker
role: Lead Front-end Engineer
period: "TK, e.g. 2022 to 2023"
team: "TK, e.g. 3 engineers, growing to 6"
stack: [React, Next.js, TypeScript, "TK"]
results:
  - "TK the headline metric, before and after (e.g. LCP p75 from X s to Y s)"
  - "TK a second metric the business cared about (bundle size, conversion, support tickets)"
  - "TK a team metric (deploys per day, time to ship a feature)"
---

<!--
  DRAFT TEMPLATE. Every "TK" is something only Chris can supply.
  Target length: 600 to 900 words. One diagram is worth more than a screenshot.
  Technical case study structure: Context, Problem, Options, What we did, Results, Hindsight.
-->

## Context

TK two or three sentences. What Parker's app does (credit card, banking, and analytics), who uses it, and the state
of the front end when you arrived: framework and version, how many engineers, how it was deployed. Write for a reader
who has never heard of the company.

## The problem

TK what hurt, with a number attached. "The dashboard took X seconds to become interactive on a typical connection"
is a problem; "performance was poor" is not. Then say why it mattered beyond engineering: customer complaints, a
sales objection, a blocked roadmap item.

Name the metric behind the "90% faster" claim here, and how it was measured (RUM, Lighthouse, synthetic checks).

## Options we considered

TK this section is what separates a lead from an implementer. List the two or three real alternatives and why you
rejected them:

- **Incremental fixes on the existing architecture.** TK why that was not enough.
- **A full rewrite.** TK why that was too risky or too slow.
- **What we chose.** TK the approach, and the trade-off you accepted by choosing it.

## What we did

TK the three or four decisions that mattered, in the order you made them. For each: the decision, the reason, and
who did the work. Be explicit about what you did yourself versus what you delegated or unblocked.

1. TK e.g. moved data fetching to the server and removed the client-side waterfall.
2. TK e.g. split the bundle by route and set a performance budget in CI.
3. TK e.g. how you migrated without a feature freeze.

TK one diagram: request flow or component boundaries, before and after.

## Results

TK repeat the sidebar numbers with their measurement window, then one sentence on what the improvement made
possible (a feature that shipped, a customer segment that could now use the product).

## What I'd do differently

TK two honest points. What you would sequence differently, what you over- or under-invested in. This section does
more for credibility than any of the numbers above.
