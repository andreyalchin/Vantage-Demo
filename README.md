# Vantage Intelligence Center — Concept Prototype

**Live demo:** [vantage-intel.vercel.app](https://vantage-intel.vercel.app)

A concept prototype exploring how creators and rights holders could manage
AI-generated misuse of their identity — not just find it, but decide what to
do about it.

## The problem

AI tools can now recreate someone's face, voice, or likeness convincingly and
at scale — in ads, deepfake videos, cloned voiceovers, fake endorsements, and
more, often without the person's consent. A growing category of tools already
exists to *detect* this kind of unauthorized use by scanning the web for
matches against a creator's registered identity.

But detection alone doesn't solve the problem. A working creator or public
figure could realistically get flagged dozens of times a week: some cases are
harmless, some are outright infringement worth a takedown, and some are
actually an opportunity — someone wants to use their likeness and would pay
for a license if asked. Sorting through that flood and deciding what each
case deserves is its own hard problem, separate from finding the cases in the
first place.

## Thesis

**At scale, I don't think detection is the bottleneck anymore. Prioritization
becomes the bottleneck.**

Most AI-detection tools on the market today center on four capabilities:

- **Detecting unauthorized AI usage.** Scanning the web for matches against a
  creator's registered face, voice, or content, and surfacing anything that
  looks like a hit.
- **Generating threat reports.** Packaging each detected match into a report
  a human can review — what was found, where, and how.
- **Tracking threats over time.** Keeping a running record as new instances
  of the same usage appear or spread across platforms.
- **Managing takedown requests.** Filing the paperwork needed to get
  infringing content removed once a creator decides to act.

Those four things are detection and enforcement infrastructure. The product
opportunity I wanted to prototype is the next layer: **turning detection
intelligence into actionable decisions.**

The concept — Vantage Intelligence Center — is a self-service dashboard that
helps a creator answer four questions:

1. **Where is my identity or content being used?** A single view of every
   detected instance, instead of a stream of one-off alerts.
2. **How risky is each usage?** A risk score explained by real signals —
   match confidence, whether the use is commercial, how far it's spread —
   not just a black-box number.
3. **Should I take action?** A recommended next step per case — ignore,
   escalate, or engage — based on the creator's own stated preferences, not
   a fixed rule.
4. **Can this become a licensing opportunity?** Flagging cases where the
   "unauthorized use" is actually someone who'd pay to use the likeness
   legitimately, if asked.

This is **not** an AI detection engine. Detection data is assumed to already
exist; this prototype is the product experience built around that
intelligence — a polished SaaS dashboard for the decision layer, not the
detection layer.

## How it works

**A prioritized queue, not a search-results page.** The dashboard opens on a
filtered case feed — filters like *High Risk*, *Licensing*, and *Pending
Review* let a creator jump straight to what matters instead of scrolling a
flat list of every detected use. The product starts acting like an analyst
rather than a search engine: it's already done a first pass of triage before
the creator even looks at it.

**Explainability over a bare confidence score.** Confidence scores alone
don't create trust. Clicking into a single case shows the evidence behind
the recommendation — face similarity, voice similarity, commercial context,
and a timeline of the case — instead of just a number. If someone
understands *why* a recommendation exists, they're far more likely to trust
it and act on it.

**Licensing as the less-obvious insight.** This is the point where the
product shifts from defensive to enabling. Not every unauthorized use is a
legal problem — some of them are actually business opportunities. Rather
than jumping straight to removal, the dashboard surfaces cases where a
licensing conversation makes more sense than a takedown notice.

**Permissions as consent, not just enforcement.** The last piece is giving
creators explicit control over how their identity can be used — allow fan
creations, block political use, require approval for commercial use, and so
on. It shifts the framing away from "infringement enforcement" and toward
consent: creators define the boundary up front instead of reacting case by
case.

## What this demonstrates

The prototype itself isn't really the point. What it's meant to demonstrate
is a way of approaching product management: start with an existing customer
journey, look for what you believe will become the next bottleneck, form a
hypothesis, build something quickly, and create an artifact that customers
and engineers can react to.

## Independent project

This is an independent concept prototype. It is not affiliated with, built
on, or derived from any existing commercial product — the interactions,
data, and workflows shown are hypothetical and built for this exercise.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Built with Next.js, TypeScript, and Tailwind CSS. All data is mocked — there
is no real detection, scoring, or licensing backend behind it.

## Future engineering considerations

If this went from prototype to real product, the hard problems would be:

- A real risk-scoring model, not mocked numbers
- Confidence calibration — knowing when the system's match is trustworthy
- Human-in-the-loop review for high-stakes decisions
- An actual licensing workflow with payment and contracts
- An audit trail for every action taken on a creator's behalf
