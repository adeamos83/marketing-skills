---
name: icp-rebuild
description: "Turns a finished ICP teardown into a clean, buildable Ideal Customer Profile document for designers, copywriters, and new hires. Requires a teardown or gap analysis as input. If there is none, it stops and points to icp-teardown. Enforces ten sections, seven pages maximum, no competitor names, no version history, and no invented quotes. Triggers: 'build the ICP doc', 'turn the teardown into an ICP', 'make the new ICP', 'clean version of our ICP', 'rebuild our persona doc'."
---

# ICP Rebuild

Second half of a two-step pipeline. The teardown works out **what's wrong**. This produces
**the thing people build from**.

```
Two ICPs  →  [icp-teardown]  →  teardown doc  →  [icp-rebuild]  →  the ICP
             finds the gaps       the argument      this skill       the deliverable
```

They are deliberately separate because they have different readers. The teardown is for the
person who commissioned it, it names competitors and makes an argument. The ICP is for
whoever has to build the site on Monday, and that person should never need to know a
competitor exists.

---

## Step 0: The gate

**Check for a teardown before doing anything else.** Look for a supplied document containing
a gap analysis, scoreboard, dimension comparison, or an explicit list of what the ICP is
missing.

**If there's no teardown, stop and say so.** Don't improvise one, don't write the ICP from
whatever's lying around, and don't quietly do the comparison yourself, the whole point of the
split is that the analysis gets reviewed before it hardens into a deliverable.

Respond with roughly this:

> I need the teardown first. This skill turns a finished ICP teardown into the clean,
> buildable ICP document, it doesn't do the comparison itself.
>
> Run the **icp-teardown** skill on your two ICPs (yours + the competitor's), review what it
> finds, then bring that output back here and I'll build the ICP from it.

Then stop. Wait for the teardown.

**What counts as a teardown:** any completed gap analysis identifying what our side's
ICP is missing. Ideally from `icp-teardown`, but a competent analysis from anywhere works.

**What doesn't count:** two raw ICPs with no analysis, a single ICP, or a general "make our
ICP better." All of those go back through the teardown.

**One exception.** If the teardown ran earlier in this same conversation, you already have it.
Use it and proceed. The gate exists to stop the skill running on nothing, not to force
busywork.

### Also ask for our side's original ICP

The teardown carries the *gaps*. The original ICP carries the *raw material*, firmographics,
pricing, geography, segments, anti-ICP. Ask for it if it isn't already in the conversation:

> Do you have your original ICP handy too? The teardown has the gaps, but the original has the
> firmographics and offer details I'd otherwise be guessing at.

If it's genuinely unavailable, build from the teardown and flag anything thin in the Appendix.

---

## The editorial rule

This is the rule that matters most, because it's the one that gets broken:

> **Every section is a fact about the buyer, or context needed to qualify them.**
> **Nothing about the document, the process, or website tactics.**

Concretely, these all get **cut**, no matter how good they are:

| Cut | Why |
|---|---|
| Governing rules, strategy statements | About the site, not the buyer |
| "Design directives" / what to build | Belongs in the teardown or a separate brief |
| Contact-form analysis | A website tactic |
| Evidence-key legends, "how to read this doc" | About the document |
| "What changed from the previous version" | Version history nobody can use |
| At-a-glance snapshot tables | Redundant with the one-line ICP |
| Competitor names, anywhere, for any reason | Different reader |
| Long appendices of performance claims | Compress to one line under Sources |

An ICP that spends a page explaining itself is a document that doesn't trust its reader.

---

## Hard constraints

**Seven pages.** Not "around seven." If it's running long, you're explaining instead of
stating. This is a common failure: first drafts tend to run long, and a long
document doesn't get read.

**Ten sections plus an appendix.** The structure in `references/icp-structure.md` is the default
format. Don't invent sections; fold new material into an existing one.

**Zero competitor mentions.** Grep the output to prove it, see the verify step. A competitor
name surviving into a document handed to a new hire is the specific failure this check exists
to catch.

**Navy monochrome.** No warm accent. Details in `references/icp-structure.md`.

---

## The Process

### Step 1: Read the teardown and pull the payload

From the teardown, extract:
- The **numbered gaps** and their fixes, each one has to land somewhere in the ICP
- Any **verbatim customer language** it surfaced
- The **triggers** and **operating knowledge** it identified as unclaimed
- The **offer terms** that turned out to be advantages
- Anything flagged `[FILL]`, that carries straight to the Appendix

### Step 2: Map each gap to a section

Every gap the teardown found must be visibly answered. Typical mapping:

| Gap the teardown found | Where it lands |
|---|---|
| Too many personas on the front door | §3, as "the side door" |
| Pains paraphrased, not quoted | §1, Voice of customer table |
| Wrong outcome unit | §7, Outcome vocabulary + the reorder note |
| Only one role named | §1, Decision-maker roles |
| No trigger model | §5, Trigger Events |
| No operating knowledge | §6, Operating Reality |
| Weak qualification | §2, the real qualifier + §8 |

If a gap has nowhere to go, that's a signal it belonged in the teardown, not the ICP. Leave it.

### Step 3: Strip and reframe

Remove every competitor reference **and every reference to the previous version.** Don't just
delete, **reframe, keeping the substance**:

| Teardown says | ICP says |
|---|---|
| "The competitor beats us on language" | "Sounding like the customer is table stakes" |
| "The previous version called this low-friction; that's wrong" | *(cut entirely, the ICP has no version history)* |
| "They publish no pricing, we do" | "Public pricing. The starting price is on the page." |
| "Neither of us has operating knowledge" | "This is the wedge. It can't be faked on a sales call." |

The insight survives. The comparison doesn't.

### Step 4: Write it

Follow `references/icp-structure.md` section by section. It has the content spec for each one
and the compression rules.

### Step 5: Build and verify

Use `assets/docbuilder.js`. See `references/icp-structure.md` for the build and the checks.

Default output: **PDF for handoff + DOCX so they can edit.** Present both.

---

## Never fabricate

**No invented customer quotes. Ever.** If our side has no voice-of-customer data, the
correct output is an Appendix item with collection instructions, pull the last 20 discovery
calls, go to the first 90 seconds where the problem gets described unprompted, copy the
sentence without cleaning up the grammar. The grammar is the point.

A drafted line written in the buyer's register is acceptable **only** if it's marked as
awaiting validation. A quote presented as real when it isn't will end up on a billboard.

**Numbers get one flag or none.** This format does not use inline `[SOURCED]`/`[DRAFT]`
tags. Where something genuinely needs verifying, use a short parenthetical instead:
*"<revenue band>. (Verify against the customer list.)"*
Everything unresolved goes in the Appendix table, where it has an owner and a blocks-design flag.

---

## Reference files

- `references/icp-structure.md`: the ten sections in full, what goes in each, the visual
  system, and the build + verify steps. Read this before writing.

## Requirements

Node.js with the `docx` npm package (imported by `assets/docbuilder.js`), LibreOffice
(`soffice`) to convert the DOCX to PDF, and poppler (`pdfinfo`, `pdftotext`, `pdftoppm`) for
the verify step.

On macOS, install LibreOffice with `brew install --cask libreoffice`. If `soffice` is not on
PATH, the binary is at `/Applications/LibreOffice.app/Contents/MacOS/soffice`. If LibreOffice
is unavailable, deliver the DOCX and say page-count checks were not run.
