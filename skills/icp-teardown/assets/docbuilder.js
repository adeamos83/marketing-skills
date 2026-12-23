/**
 * docbuilder.js, helpers for building teardown / ICP documents with docx-js.
 *
 * Usage:
 *   const B = require('./docbuilder.js');
 *   const body = [];
 *   body.push(...B.title("COMMUNICATION TEARDOWN", "A vs. B", "Internal · [Month Year]"));
 *   body.push(B.H1("The Scoreboard"));
 *   body.push(B.TABLE([2000,3500,3860], ["Dim","Them","Us"], [["Focus","One","Two"]]));
 *   B.write(body, './out.docx', "Communication Teardown");
 *
 * Cell prefixes: "@W text" renders green+bold (our side wins)
 *                "@L text" renders red+bold (competitor wins)
 *                "@N text" renders navy+bold (neutral, neither side wins)
 *
 * docx-js footguns already handled here: US Letter page size, dual table widths in DXA,
 * ShadingType.CLEAR (SOLID renders black), bullet numbering config.
 * Not handled: a literal \n inside a text string does not make a line break. Use a separate
 * B.P() paragraph for each line.
 */

const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  LevelFormat, Footer, PageNumber
} = require('docx');
const fs = require('fs');

// ---------- palette ----------
// Monochrome navy default style. There is no warm accent. The accent IS the navy.
const NAVY  = "1E3A5F";  // headings, table header bars, callout bars, bullets, pull quotes
const SLATE = "48667E";  // secondary text, metadata, footers, de-emphasized notes
const LIGHT = "EEF3F7";  // zebra rows, callout fills
const RULE  = "C4D3E6";  // table borders, hairlines

// Semantic only, used exclusively in a scoreboard's Edge column, where color carries
// information rather than decoration. WIN is a muted green and LOSS is a muted red, both
// dark enough to sit beside the navy. Never use them decoratively.
const WIN   = "1E5F3A";  // our side takes the dimension
const LOSS  = "8C2F22";  // competitor takes the dimension

// content width = 12240 page - 1440 left - 1440 right
const CONTENT_W = 9360;

const T = (text, opts = {}) => new TextRun({ text, ...opts });

// ---------- blocks ----------
const P = (text, opts = {}) => new Paragraph({
  children: typeof text === 'string' ? [T(text, { size: 20, ...(opts.run || {}) })] : text,
  spacing: { after: opts.after !== undefined ? opts.after : 120, line: 276 }
});

const H1 = (text) => new Paragraph({
  children: [T(text, { bold: true, size: 30, color: NAVY })],
  heading: HeadingLevel.HEADING_1,
  spacing: { before: 360, after: 160 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 6 } }
});

const H2 = (text) => new Paragraph({
  children: [T(text, { bold: true, size: 23, color: NAVY })],
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 240, after: 100 }
});

const BULLET = (children) => new Paragraph({
  children: typeof children === 'string' ? [T(children, { size: 20 })] : children,
  numbering: { reference: "bullets", level: 0 },
  spacing: { after: 70, line: 268 }
});

const NUM = (children) => new Paragraph({
  children: typeof children === 'string' ? [T(children, { size: 20 })] : children,
  numbering: { reference: "nums", level: 0 },
  spacing: { after: 80, line: 268 }
});

// Bold label followed by regular text in one paragraph: B.LABEL("What this is:", "Both sites...")
const LABEL = (label, text) => P([
  T(label + " ", { bold: true, size: 20 }),
  T(text, { size: 20 })
]);

const SPACER = (h = 120) => new Paragraph({ text: "", spacing: { after: h } });

const QUOTE = (text, attrib) => new Paragraph({
  children: [
    T(text, { italics: true, size: 22, color: NAVY }),
    ...(attrib ? [T("   " + attrib, { size: 17, color: SLATE })] : [])
  ],
  spacing: { before: 140, after: 160, line: 280 },
  indent: { left: 360 },
  border: { left: { style: BorderStyle.SINGLE, size: 12, color: NAVY, space: 12 } }
});

// ---------- title block ----------
// main = navy bold. sub + meta = slate, regular weight. Rule underneath in navy.
const title = (main, sub, meta) => ([
  new Paragraph({
    children: [T(main, { bold: true, size: 40, color: NAVY })],
    spacing: { after: 60 }
  }),
  new Paragraph({
    children: [T(sub, { size: 21, color: SLATE })],
    spacing: { after: 30 }
  }),
  new Paragraph({
    children: [T(meta, { size: 19, color: SLATE })],
    spacing: { after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: NAVY, space: 8 } }
  })
]);

// ---------- table ----------
const _cell = (children, w, opts = {}) => new TableCell({
  width: { size: w, type: WidthType.DXA },
  shading: opts.shade ? { type: ShadingType.CLEAR, fill: opts.shade, color: "auto" } : undefined,
  margins: { top: 90, bottom: 90, left: 130, right: 130 },
  children: Array.isArray(children) ? children : [children]
});

const _tcell = (text, w, opts = {}) => _cell(
  new Paragraph({
    children: [T(text, {
      bold: !!opts.bold, size: 19,
      color: opts.color || "1A1A1A",
      italics: !!opts.italics
    })],
    spacing: { after: 0, line: 260 }
  }), w, opts
);

// Header labels render ALL-CAPS in the default style.
const _hcell = (text, w) => _cell(
  new Paragraph({
    children: [T(text, { bold: true, size: 17, color: "FFFFFF", allCaps: true })],
    spacing: { after: 0 }
  }), w, { shade: NAVY }
);

/**
 * widths, array of DXA column widths; must sum to CONTENT_W (9360)
 * headers, array of header strings
 * rows, array of arrays of cell strings; prefix "@W "/"@L "/"@N " to color a cell
 * opts.italicCols, array of column indices to italicize (for quote columns)
 * opts.boldFirst, the first column renders bold by default; pass false for two-column
 *   comparison tables and the voice-of-customer table, where neither column is a label
 */
const TABLE = (widths, headers, rows, opts = {}) => new Table({
  columnWidths: widths,
  width: { size: CONTENT_W, type: WidthType.DXA },
  borders: {
    top:             { style: BorderStyle.SINGLE, size: 2, color: RULE },
    bottom:          { style: BorderStyle.SINGLE, size: 2, color: RULE },
    left:            { style: BorderStyle.SINGLE, size: 2, color: RULE },
    right:           { style: BorderStyle.SINGLE, size: 2, color: RULE },
    insideHorizontal:{ style: BorderStyle.SINGLE, size: 2, color: RULE },
    insideVertical:  { style: BorderStyle.SINGLE, size: 2, color: RULE }
  },
  rows: [
    new TableRow({
      tableHeader: true,   // repeats the header if the table breaks across pages
      children: headers.map((h, i) => _hcell(h, widths[i]))
    }),
    ...rows.map((r, ri) => new TableRow({
      children: r.map((c, i) => {
        let color = "1A1A1A";
        let txt = c;
        if (typeof c === 'string' && c.startsWith('@W ')) { color = WIN;  txt = c.slice(3); }
        if (typeof c === 'string' && c.startsWith('@L ')) { color = LOSS; txt = c.slice(3); }
        if (typeof c === 'string' && c.startsWith('@N ')) { color = NAVY; txt = c.slice(3); }
        return _tcell(txt, widths[i], {
          bold: (opts.boldFirst !== false && i === 0) || color !== "1A1A1A",
          color,
          shade: ri % 2 === 1 ? LIGHT : undefined,
          italics: opts.italicCols ? opts.italicCols.includes(i) : false
        });
      })
    }))
  ]
});

// ---------- callout ----------
// Left bar + label default to NAVY. Pass a color only for semantic emphasis.
// Pass "" as the label for a callout with no label: the label run is skipped.
const CALLOUT = (label, text, color) => new Table({
  columnWidths: [CONTENT_W],
  width: { size: CONTENT_W, type: WidthType.DXA },
  borders: {
    top:             { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    bottom:          { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    left:            { style: BorderStyle.SINGLE, size: 18, color: color || NAVY },
    right:           { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideHorizontal:{ style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideVertical:  { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
  },
  rows: [new TableRow({
    children: [_cell(
      new Paragraph({
        children: [
          ...(label ? [T(label + " ", { bold: true, size: 19, color: color || NAVY, allCaps: true })] : []),
          T(text, { size: 19 })
        ],
        spacing: { after: 0, line: 268 }
      }),
      CONTENT_W, { shade: LIGHT }
    )]
  })]
});

// ---------- assemble & write ----------
const write = (body, outPath, footerLabel) => {
  const doc = new Document({
    title: footerLabel || "Document",
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [{
            level: 0, format: LevelFormat.BULLET, text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 360, hanging: 200 } }, run: { color: NAVY } }
          }]
        },
        {
          reference: "nums",
          levels: [{
            level: 0, format: LevelFormat.DECIMAL, text: "%1.",
            alignment: AlignmentType.START,
            style: { paragraph: { indent: { left: 400, hanging: 240 } }, run: { bold: true, color: NAVY } }
          }]
        }
      ]
    },
    styles: { default: { document: { run: { font: "Calibri", size: 20, color: "1A1A1A" } } } },
    sections: [{
      properties: {
        page: {
          size: { width: 12240, height: 15840 },          // US Letter (default is A4)
          margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 }
        }
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              T((footerLabel || "") + "  ·  Page ", { size: 16, color: SLATE }),
              new TextRun({ children: [PageNumber.CURRENT], size: 16, color: SLATE })
            ]
          })]
        })
      },
      children: body
    }]
  });

  return Packer.toBuffer(doc).then(buf => {
    fs.writeFileSync(outPath, buf);
    console.log('written', outPath, buf.length);
    return outPath;
  });
};

module.exports = {
  NAVY, SLATE, LIGHT, RULE, WIN, LOSS, CONTENT_W,
  T, P, LABEL, H1, H2, BULLET, NUM, SPACER, QUOTE, TABLE, CALLOUT, title, write
};
