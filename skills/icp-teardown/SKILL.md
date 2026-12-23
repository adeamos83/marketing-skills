---
name: icp-teardown
description: "Compares two Ideal Customer Profiles head to head, usually the user's and a competitor's, and produces a communication teardown: who wins on each of ten dimensions, what neither side is doing, and a numbered list of gaps with fixes. Use when the user has two ICPs, personas, or positioning docs and wants them compared. Triggers: 'compare our ICP to theirs', 'what is our ICP missing', 'competitor teardown', 'messaging audit', 'why does their site convert better', 'compare these two'."
---

# ICP Teardown

Compare two ideal-customer profiles and turn the comparison into something a design team can
act on.

## Why this works

An ICP reverse-engineered from a website is a **mirror**. It shows who that site *thinks*
it's talking to and, more importantly, *how*. Put two mirrors side by side and you're no
longer comparing companies, you're comparing two communication strategies aimed at the
same person.

That reframe is the whole value. Most competitor analysis compares features, pricing, and
services, and concludes "we're pretty similar." This compares *recognition*: whose site
makes the buyer feel seen in the first five seconds. That difference is often large, usually
fixable, and rarely in the strategy deck.

## The most common finding

Often the gap comes out as some version of:

> One doc describes a **category of buyer**. The other describes **one specific person with
> one specific problem, in their own words.**

Lead with whatever version of that finding the evidence actually supports. Don't force it,
but check for it first. When it is there, it is the thing everything else hangs off.

---

## The Process

### Step 1: Get both docs and establish the frame

Read both ICPs fully before writing anything. Note for each:
- What it claims as its source (a website? sales calls? someone's opinion?)
- Whether the pains are quoted or paraphrased
- Which company is "ours" (the user's own side, called "our side" below)

If only one ICP exists and the user wants a competitor's, offer to reverse-engineer it from
the competitor's site first (scrape or fetch, then profile). Don't invent one.

**Name our side's disadvantage out loud early.** The user brought you this because they
suspect they're losing. Confirm or deny it in the first paragraph. Burying the finding wastes
the document.

### Step 2: Run the ten dimensions

Score both docs against the rubric in `references/dimensions.md`. Read that file. It has the
diagnostic question, the tell, and the failure mode for each dimension. Summary:

| # | Dimension | The question it answers |
|---|-----------|------------------------|
| 1 | Focus | How many different people does the front door greet? |
| 2 | Language | Are the pains quoted, or paraphrased into business-speak? |
| 3 | Outcome unit | What does the site promise, something physical or something abstract? |
| 4 | Buying group | How many humans are named? Who actually searches vs. who signs? |
| 5 | The form | Does it filter and mirror, or just collect? |
| 6 | Distribution | Where does traffic come from, and how much surface area is there? |
| 7 | Offer terms | Commitment, pricing transparency, what the buyer keeps, guarantees |
| 8 | Triggers | Does the doc explain why the buyer is searching *today*? |
| 9 | Operating knowledge | Does it know how the customer's business actually runs? |
| 10 | Proof | What's claimed, and would the buyer believe it? |

Not every dimension applies to every pair. Drop the ones that don't and say so rather than
padding.

### Step 3: Find the unclaimed lane

**This is the highest-value part of the teardown and the part everyone skips.**

After scoring both, ask: *what is neither of them doing?*

Check dimensions 8 (triggers) and 9 (operating knowledge) first, because ICPs often stop at
demographics. A headcount range and a revenue band are demographics. They are not knowledge.
Check whether either doc knows the customer's busy and slow periods, the spread between their
smallest and largest sale, the software they run on, what caps their capacity, or what breaks
after the first enquiry arrives.

An unclaimed lane is worth more than a lane you're losing in, because there's no incumbent to
displace. Give it its own section.

### Step 4: Score honestly

The failure mode of this entire skill is producing a document that makes our side feel
good. Guard against it:

- **If the competitor wins a dimension, say the competitor wins.** Put it in a column and
  color it. No hedging, no "arguably."
- **Lead with the losses.** A teardown that opens with our strengths won't get acted on.
- **Say so in the doc.** A line like *"read the last column honestly, this is not a document
  designed to make us feel good"* buys credibility for everything after it.
- **Never invent a competitor weakness.** If they're better, they're better.

If the honest read is that our side is winning, say that too, but check your work first,
because it's the less common outcome and the user usually already senses otherwise.

### Step 5: Read the asymmetry

This is the step that turns a comparison into a decision. For each win on either side, ask:

> **Is this copyable, or is it structural?**

- **Copyable** = language, tone, page structure, form fields, persona focus. Anyone can fix
  these in one redesign cycle.
- **Structural** = commitment terms, pricing model, guarantees, who owns the data or the
  work, business-model choices. Copying these means changing how the company operates.

One common shape of the read:

> They out-talk us. We out-offer them. Their wins are copyable. Ours aren't.
> That asymmetry is in our favor, and we're not using it.

Or the reverse, which is much worse news and needs saying plainly. Or a mix. Report the one
the evidence supports.

State the asymmetry as a single sentence. It's the thesis of the document.

### Step 6: Compress to numbered gaps

Turn the analysis into 5 to 8 numbered gaps, ordered by leverage, each with a one-line fix.
Somebody has to be able to read only this table and know what to do Monday.

### Step 7: Build the document

Follow `references/document-style.md` for the build. It has the exact structure, the visual
system, and a working docx script to adapt.

Default: **PDF for handoff + DOCX so they can edit it.** Present both.

---

## Output structure

Use this template unless the user asks for something else:

```
COMMUNICATION TEARDOWN
[Our company] vs. [Competitor]
How two [category] talk to the same buyer · Internal · [date]

  What this is / Why it matters ← at most two short paragraphs
  The Headline Finding          ← the one-sentence gap, stated as a pull quote
  The Scoreboard                ← all dimensions, color-coded, edge column
  The same pain, written by both sides ← two-row table, below the scoreboard
  1..N. [One section per dimension that matters]
  What NEITHER of us is doing   ← the unclaimed lane
  Where we win, and why it's wasted
  What this means: the N gaps  ← numbered table, gap + fix
  Appendix: sources, and claims on both sides (unverified)
```

**The scoreboard goes on page one.** It's the spine. Everything after it is evidence.

---

## Honesty and evidence rules

Every claim in the output traces to one of the two source docs or to the underlying sites.
Tag anything that doesn't:

| Flag | Means |
|------|-------|
| `[SOURCED]` | Taken directly from a site, a price list, or a real customer quote |
| `[DRAFT]` | Plausible, written to be validated, not yet confirmed |
| `[FILL]` | We don't have this and need to go get it |

**Never fabricate customer quotes.** If our side has no voice-of-customer data, the
correct output is a `[FILL]` item with instructions for collecting it, pull the last 20
discovery calls, go to the first 90 seconds where the problem gets described unprompted, copy
the sentence without cleaning up the grammar. The grammar is the point.

**Treat all performance claims on both sides as unverified marketing.** Put them in an
appendix, flagged. Then check whether the point holds for this buyer: a percentage claim is
often not a differentiator, because the buyer has usually seen similar numbers elsewhere.

---

## The follow-on

A teardown answers *why we're changing*. It doesn't answer *what to build*. After delivering
it, hand off to the **icp-rebuild** skill, which turns this teardown into the clean, buildable
ICP document. Offer that as the next step:

> Want me to turn this into the rebuilt ICP? That's the `icp-rebuild` skill. It takes this
> teardown as input and produces the clean version your designers work from.

**Keep them separate documents.** They have different readers:

| Document | Reader | Contains |
|----------|--------|----------|
| Teardown (this skill) | Leadership, whoever commissioned it | Competitor names, scoreboard, the argument |
| Rebuilt ICP (`icp-rebuild`) | Designer, copywriter, new hire | No competitor references at all, no version history |

A new designer opening the ICP shouldn't need to know who the competitor is. `icp-rebuild`
enforces that strip, so don't pre-empt it here, deliver the teardown with the comparison
fully intact. That's what it's for.

---

## Anti-patterns

**Don't compare features.** Services, deliverables, and tech stacks are not what this is
about. If the output could have been written from two pricing pages, it failed.

**Don't produce a balanced scorecard.** "Both have strengths and weaknesses" is not a
finding. Take a position.

**Don't bury the lede in section 6.** The headline finding goes above the scoreboard, and the
scoreboard goes on page one.

**Don't recommend deleting our side's good ideas.** The usual reflex is to delete:
"stop leading with the big number", "drop the second audience", "remove the long form". Check
before recommending it. Often the problem is ordering and placement, not the asset. Where that
is the case, re-stack rather than delete, and say why.

**Don't let the doc end without a Monday action.** Numbered gaps, each with a fix, each
pointing at a section.

**Don't write it as an essay.** Tables and pull quotes. The reader is skimming.

---

## Reference files

- `references/dimensions.md`: the ten dimensions in full: diagnostic question, the tell,
  the failure mode, and how to score each. Read this during Step 2.
- `references/document-style.md`: document structure, the visual system, and a working
  docx build script to adapt. Read this during Step 7.
- `assets/docbuilder.js`: the docx helpers the build script requires (palette, tables,
  callouts, the `@W` / `@L` / `@N` Edge prefixes). Copy it next to your build script.

## Requirements

Node.js with the `docx` npm package (imported by `assets/docbuilder.js`), LibreOffice
(`soffice`) to convert the DOCX to PDF, and poppler (`pdftoppm`, `pdftotext`) for the verify
step.

On macOS, install LibreOffice with `brew install --cask libreoffice`. If `soffice` is not on
PATH, the binary is at `/Applications/LibreOffice.app/Contents/MacOS/soffice`. If LibreOffice
is unavailable, deliver the DOCX and say page-count checks were not run.
