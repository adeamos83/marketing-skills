---
name: marketing-claim-evidence-gate
description: "Checks every performance claim before it goes into a report, proposal, case study, or ad. Each claim must be tied to a named source, a complete date range, a matched comparison period, and a metric definition, or it is reworded or cut. Separates first-party data, third-party estimates, and modeled numbers. Use when writing or reviewing anything that states marketing results. Triggers: 'check these claims', 'can we say this', 'verify the numbers', 'case study review', 'is this stat safe to publish', 'source this claim'."
---

# Marketing claim evidence gate

A gate that sits between the data and the published sentence. A claim passes only when someone else could check it and get the same number. Everything else is reworded to what the evidence supports, or cut.

## When to use

- Before a performance number goes into a report, proposal, case study, landing page, or ad.
- When reviewing a draft that already contains numbers.
- When someone asks "can we say this?"

This skill does not invent, estimate, or round up numbers to fill a gap. A gap is reported as a gap.

This checks evidence. It is not a legal review of advertising claims.

## What counts as a claim

Any statement a reader could take as a measured result:

- Numbers and percentages ("leads up 40%")
- Comparisons ("twice as many calls as last year")
- Rankings and superlatives ("the top-rated", "the fastest")
- Money ("returned five times the spend")
- Implied results ("fully booked within a month")

## Procedure

### 1. List every claim

Go through the draft line by line. Copy each claim word for word into a ledger. Give each one an ID. Do not judge yet.

### 2. Fill in a claim card for each

A claim needs all of these to pass.

| Field | Question | Fails when |
|---|---|---|
| Source | Which system or document produced the number? | "Our data", memory, or an old slide |
| Source type | First-party, third-party estimate, or modeled? | Types are blended into one number |
| Date range | Exact start and end dates? | The period is partial or not stated |
| Comparison range | What is it compared to, and is that period matched? | Different lengths, different seasons, a partial month |
| Metric definition | What exactly was counted? | "Leads" could mean form fills, calls, or platform conversions |
| Denominator | What is the rate divided by? | The ratio was rebuilt from exported fields and does not match the platform's own figure |
| Base values | What are the before and after numbers? | Only a percentage is known |
| Coverage | Does the source hold data for the whole of both periods? | Tracking started mid-period, or access is missing |
| Permission | May this be published, and may the customer be named? | No approval on record |

### 3. Run the checks

- [ ] **Matched periods.** Both periods are complete and the same length. For seasonal businesses, compare to the same months a year earlier. If the earlier period is not complete, the claim waits. Do not project.
- [ ] **Coverage before conclusions.** Missing data is a gap, not a zero. Before saying a source has no data, run one small read-only query against the source itself. A local cache or export can be empty when the source is not.
- [ ] **Native denominator.** Recompute each rate the way the platform does and confirm it matches the platform's own screen.
- [ ] **Unit honesty.** Platform conversions are not unique leads. Repeat calls are not unique callers. A fixed value per lead is not revenue. Name the unit that was actually measured.
- [ ] **Stable measurement.** If the way something was counted changed between periods (a new tracking setup, a new conversion action, a different share of calls reviewed), the two numbers are not comparable. Say so or cut.
- [ ] **Source type labels.** First-party data can support a headline. A third-party estimate is supporting evidence and is labeled as an estimate every time it appears.
- [ ] **Modeled numbers.** Anything built from assumptions (a benchmark close rate, an average sale value, an average fee) is labeled "modeled" or "estimated". Show every input, the formula, and a low and high range. A modeled return is never published as a verified return.
- [ ] **Base values shown.** Every percentage appears with its before and after numbers, so the reader can judge the scale.
- [ ] **Causation.** "After we started" is not "because of us". Use wording the evidence supports.
- [ ] **Minimum data.** Pull only the fields the check needs. Counts by date are enough. Do not pull names, phone numbers, or call recordings to verify a total.
- [ ] **Evidence kept.** Save the raw export or screenshot with its date range visible. Make any cropped version a separate file. Crop out account IDs, emails, billing details, and other customers.

### 4. Give each claim a verdict

- **PASS**: every field is filled and every check holds. Publish as written.
- **REWORD**: the evidence supports a smaller or more careful claim. Write that version.
- **CUT**: no source, a mismatched period, or an undefined metric. Remove it. Do not soften it into a vague version of the same claim.
- **HOLD**: likely true, but needs a named input (an approval, a missing export). List who has to provide what.

### 5. Deliver

Return the ledger, the revised copy, the cut list, and the open gaps. Keep draft status visible on anything that still has a HOLD.

## Output template

```
CLAIM EVIDENCE GATE: [document name]   Checked: [date]

LEDGER
ID | Claim as written | Source | Type | Date range | Compared to | Definition | Verdict
C1 | ...              | ...    | first-party | ... | ...     | ...        | PASS
C2 | ...              | ...    | estimate    | ... | ...     | ...        | REWORD
C3 | ...              | none   | n/a         | n/a | n/a     | n/a        | CUT

REWORDED
C2 before: [original sentence]
C2 after:  [sentence the evidence supports]

CUT
C3: [reason in one line]

HOLD
C4: needs [input] from [who]

EVIDENCE FILES
C1: [file name, with the date range visible]
```

## What breaks this

- Comparing a full month to a partial month, or a busy season to a slow one.
- Treating a missing source as zero performance.
- Adding first-party numbers and third-party estimates into one total.
- A percentage with no base values. A rise from 2 to 6 and a rise from 200 to 600 are both "up 200%".
- Calling platform conversions "leads" or "customers".
- A modeled return presented next to verified numbers with no label.
- Trusting a cached export without checking how far back it goes.
- Keeping a claim because it was published before.
- Inventing a testimonial or a result to fill a blank. A blank stays a blank.

## Worked example

Draft sentence in a proposal for a roofing company in a mid-size city:

> "We doubled their leads and delivered a 5x return in six months."

Claim cards:

- **"Doubled their leads."** Source: the ad platform's conversions report. Checked period: March 1 to May 31. Comparison: the previous three months. Problem 1: the two periods are different seasons for a roofer. Problem 2: the count is platform conversions, which include repeat form submits. The same months a year earlier are available and complete: 41 conversions then, 78 now. Verdict: REWORD.
- **"5x return."** Source: none. No closed-job revenue is on record. A return could only be modeled from an assumed close rate and job value. Verdict: CUT from the headline. Offer a labeled model with its inputs and range if the user wants one.
- **"In six months."** Only three complete months are covered. Verdict: REWORD.

Result:

> "From March through May, tracked ad conversions rose from 41 to 78 compared with the same months a year earlier (source: ad platform conversion report)."

Open gap: closed-job revenue from the customer, needed before any return claim.
