# Marketing Skills

Five skills for Claude Code and other agents that read `SKILL.md` files. Each one fixes a problem that keeps coming up in marketing operations work.

## Audience and positioning

| Skill | What it fixes |
|---|---|
| [icp-teardown](skills/icp-teardown/SKILL.md) | Competitor comparisons end at "we're pretty similar." This compares how two customer profiles talk to the same buyer across ten dimensions, says who wins each one, and ends with numbered gaps and fixes. |
| [icp-rebuild](skills/icp-rebuild/SKILL.md) | Customer profile documents run long and explain themselves. This turns a finished teardown into a seven-page profile a designer or copywriter can build from, with no competitor names and no invented quotes. |

## Funnels and lead flow

| Skill | What it fixes |
|---|---|
| [speed-to-lead-funnel-design](skills/speed-to-lead-funnel-design/SKILL.md) | New leads wait hours for a reply and follow-up sequences end in dead air. This designs a funnel that answers in minutes, routes to an owner, and makes sure every lead ends up booked, with a human, disqualified, or in nurture. |
| [marketing-claim-evidence-gate](skills/marketing-claim-evidence-gate/SKILL.md) | Performance numbers get published without a source or a fair comparison. This ties every claim to a source, a date range, and a definition, or rewords or cuts it. |
| [lead-flow-debugger](skills/lead-flow-debugger/SKILL.md) | Leads go missing between the form and the CRM and nobody knows where. This traces one real lead hop by hop, with evidence at each step, and names the first hop that failed. |

## Install

Copy the skill folders you want into your skills directory.

```bash
git clone https://github.com/adeamos83/marketing-skills.git
```

```bash
cp -r marketing-skills/skills/lead-flow-debugger ~/.claude/skills/
```

Use `~/.claude/skills/` for every project, or `.claude/skills/` inside one project. Restart your agent session so it picks the skill up.

## Using them

**icp-teardown.** Give the agent two customer profiles, yours and a competitor's, and say "compare our ICP to theirs." If you only have one, it offers to build the other from the competitor's public site.

**icp-rebuild.** Run it after the teardown. Say "turn the teardown into an ICP." It stops and asks for a teardown if there is none.

**speed-to-lead-funnel-design.** Say "design a speed to lead funnel" and answer its questions about lead sources, call hours, and your CRM. The output is a design document. It does not build or publish automations.

**marketing-claim-evidence-gate.** Paste a draft report, proposal, or ad and say "check these claims." Each claim comes back as pass, reword, cut, or hold.

**lead-flow-debugger.** Name one lead that went missing and when it was submitted. Say "where did this lead go?"


## Notes

- The two ICP skills build Word documents with Node and the `docx` package, and convert to PDF with LibreOffice. Their verify steps use poppler (`pdftotext`, `pdftoppm`, `pdfinfo`). Each skill folder includes the helper script it needs in `assets/`.
- `lead-flow-debugger` reads first. It asks before changing a live automation or replaying leads.
- None of the skills invent quotes, results, or statistics. Missing evidence is reported as missing.

## License

MIT. See [LICENSE](LICENSE).
