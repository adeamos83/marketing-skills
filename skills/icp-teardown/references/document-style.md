# Building the Teardown Document

Step 7. Structure first, then the build.

---

## Structure

```
COMMUNICATION TEARDOWN
[Our company]  vs.  [Competitor]
How two [category] talk to the same buyer  ·  Internal  ·  [date]

-- front matter (at most 2 short paragraphs, no heading) --
  What this is:   both sites scraped, each asked to describe its own ICP from its own
                  language. The result is a mirror. This puts two mirrors side by side.
  Why it matters: same buyer, same category, comparable offer. The difference won't come
                  from strategy, it'll come from who gets recognized in five seconds.
  Each paragraph opens with a bold label: B.LABEL("What this is:", "Both sites...").
  Sources (URLs, scrape date, and the note that all performance figures on both sides
  are unverified marketing claims) go in the Appendix, not here.

-- The Headline Finding --
  A pull quote. The one-sentence gap. Then one line: "That's the whole gap. Everything
  else is downstream of it." Nothing else sits between this and the scoreboard.

-- The Scoreboard --                                   ← page one, non-negotiable
  Every dimension. Columns: Dimension | Competitor | Our side | Edge.
  Edge column color-coded, red for competitor wins, green for our-side wins, navy for
  a dimension neither side wins.
  Close with a callout that reads the pattern, not the score.
  Below the callout: the same pain written by both sides, in a two-row table.

-- 1..N. One section per dimension that matters --
  Two-column table (them vs. us), then 1 to 2 short paragraphs, then a callout with the fix.

-- What NEITHER of us is doing --                      ← the unclaimed lane
-- Where we win, and why it's wasted --
-- What this means: the N gaps --                     ← numbered table: gap | fix
-- Appendix: Sources, and claims on both sides (unverified) --
```

**Rules that make it land:**
- Scoreboard on page one. It's the spine; everything after is evidence. To keep it there,
  put at most two short paragraphs and the headline pull quote above it. The pain table and
  the sources come after it.
- Tables and pull quotes, not prose. The reader is skimming.
- Every dimension section ends in a callout containing the fix.
- Target 7 to 9 pages. Longer means it won't get read.

---

## The rebuilt ICP is a different document

The clean, buildable ICP that follows a teardown has its own structure, page budget, and
checks. They live in the `icp-rebuild` skill (`references/icp-structure.md` there). Do not
rebuild that structure here.

---

## Visual system

**The default style is monochrome navy. There is no warm accent. The accent IS the navy.**
To use your own brand, swap the four hex values below and keep the same roles.
Everything structural (headings, table header bars, callout bars, bullets, pull-quote rules)
is one navy. Depth comes from tint and weight, not from a second hue.

```
NAVY   #1E3A5F   headings, table header bars, callout bars, bullets, pull quotes
SLATE  #48667E   subtitles, metadata, footers, de-emphasized notes
LIGHT  #EEF3F7   zebra rows, callout fills
RULE   #C4D3E6   table borders, the hairline under H1s
```

**The one exception, semantic color.** In a teardown's Edge column, color carries
information rather than decoration: the reader needs to see who won a dimension at a glance,
and killing that would cost the scoreboard its whole function. Two colors are reserved for
this and nothing else:

```
WIN    #1E5F3A   our side takes the dimension
LOSS   #8C2F22   competitor takes the dimension
```

WIN is a muted green and LOSS is a muted red, both dark enough to sit beside the navy without
breaking the monochrome feel. **Never use them decoratively.** If a
document has no scoreboard, it should contain no color but navy.

Calibri throughout. US Letter. Body 10pt, table text 9.5pt, table headers 8.5pt ALL-CAPS,
H1 15pt, H2 11.5pt.

**Details that make it read as designed rather than generic:**
- Table header labels are **ALL-CAPS**, smaller than body text, white on navy
- The title block is navy title + slate subtitle + slate metadata, the subtitle is *not*
  bold and *not* colored
- H1s get a thin `RULE`-colored hairline underneath, not a heavy accent bar
- Callouts: navy left bar, `LIGHT` fill, bold ALL-CAPS navy label, then the text
- Pull quotes: navy left bar, indented, italic navy, larger than body

---

## Build

Node + the `docx` npm package (run `npm install docx@9` in the same folder as `build.js`). The
verify step also needs LibreOffice (`soffice`) and poppler (`pdftoppm`, `pdftotext`).

Copy `assets/docbuilder.js` next to your build script and require it. It exports the helpers
below, already configured with the palette and the docx-js footguns handled (dual table
widths, `ShadingType.CLEAR` not `SOLID`, numbering config for bullets, US Letter page size).

```js
const B = require('./docbuilder.js');
const body = [];

body.push(...B.title("COMMUNICATION TEARDOWN",
                    "[Our company]  vs.  [Competitor]",
                    "How two companies talk to the same buyer  ·  Internal  ·  [Month Year]"));

body.push(B.H1("The Headline Finding"));
body.push(B.QUOTE("Our site describes a category of buyer. Their site describes one specific person with one specific problem, in their own words."));
body.push(B.P("That's the whole gap. Everything else is downstream of it."));

body.push(B.H1("The Scoreboard"));
body.push(B.TABLE([1900, 2900, 2900, 1660],
  ["Dimension", "Competitor", "Our side", "Edge"],
  [
    ["Language", "Pains quoted word for word", "Pains paraphrased", "@L Competitor"],
    ["Pricing", "Contact us for a quote", "Starting price on the page", "@W Our side"],
    ["Proof", "Unnamed testimonials", "Unnamed testimonials", "@N Neither"],
  ]));

body.push(B.CALLOUT("Read the pattern, not the score.", "They win on how they talk..."));

B.write(body, './teardown.docx', "Communication Teardown");
```

**The `@W` / `@L` prefix** on any cell colors it green or red and bolds it. That's how the
Edge column gets its signal. Use **`@N`** for a dimension neither side wins: it renders navy
and bold, so the cell reads as neutral.

**First column bold.** `B.TABLE` bolds the first column by default, which suits a label
column. For two-column comparison tables (them vs. us), pass `{ boldFirst: false }` as the
fourth argument so neither side is bolded:
`B.TABLE([4680, 4680], ["Competitor", "Our side"], rows, { boldFirst: false })`.

**Bold labels.** `B.LABEL("What this is:", "Both sites scraped...")` gives one paragraph with
a bold label and regular text. `B.CALLOUT("", text)` gives a callout with no label.

### Verify before shipping

Never hand over a document you haven't looked at:

```bash
node build.js
soffice --headless --convert-to pdf teardown.docx   # LibreOffice
pdftoppm -jpeg -r 100 -f 1 -l 2 teardown.pdf p     # render first pages
pdftotext -layout teardown.pdf - | head -60        # check the text layer
```

Read the rendered pages. Check the scoreboard starts on page one, that it didn't split badly
across a page break, and that the Edge colors came through.

On macOS, install LibreOffice with `brew install --cask libreoffice`. If `soffice` is not on
PATH, the binary is at `/Applications/LibreOffice.app/Contents/MacOS/soffice`. If LibreOffice
is unavailable, deliver the DOCX and say the rendered-page checks were not run.

### When producing the clean rebuilt ICP afterward

Use the `icp-rebuild` skill. It uses the same visual system, so the two documents read as a
set, and it has its own verify step that greps the text layer for competitor names and for
any mention of the teardown or the previous version.
