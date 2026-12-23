---
name: speed-to-lead-funnel-design
description: "Designs a lead response funnel where every new lead gets an answer in minutes and no lead ever falls out of the system. Covers capture, junk filtering, instant acknowledgment, owner assignment, a 48-hour call and message cadence, booking and show-up, nurture, reply handling, and what to measure. Use when the user wants faster lead follow-up or more booked calls. Triggers: 'speed to lead', 'design a lead follow-up funnel', 'leads are going cold', 'respond to leads faster', 'build a lead nurture sequence', 'more booked calls'."
---

# Speed to lead funnel design

Design the full path a new lead takes, from the form submit to a booked call that the lead shows up for. The output is a design document a builder can turn into automations in any CRM. This skill designs. It does not build or publish anything.

## When to use

- A business gets leads from forms, ads, calls, or chat and responds slowly or unevenly.
- An existing follow-up sequence has dead ends, duplicate messages, or no owner.
- The user asks for "more booked calls" from the leads they already get.

## The six rules

Check every part of the design against these.

1. **One goal.** The funnel exists to get a qualified lead into a booked conversation. Judge each step by whether it helps that.
2. **Instant email goes at any hour. Instant texts go only in allowed texting hours.** The automated email goes out right away, day or night. The automated text goes out at once only inside the allowed texting hours for where the lead lives. Otherwise it is held and sent at the start of the next allowed window.
3. **Human touches run in staffed hours.** Calls are queued to the next window when a person is really available.
4. **One sender per lead.** Assign an owner at entry. Every later message and call comes from that person.
5. **No dead ends.** Every lead ends in exactly one of four states: booked, talking to a human, disqualified, or long-term nurture.
6. **An automated reply is not human contact.** Track them as two separate things and never report one as the other.

## Procedure

### 1. Collect the inputs

Ask for anything missing. Do not guess.

Messaging rules differ by country and state. This is a design aid, not legal advice.

- [ ] Lead sources (each form, ad platform, phone line, chat)
- [ ] Channels the business can send on (text, email, phone)
- [ ] Consent on file for each channel, and the quiet hours and messaging rules that apply where the leads live
- [ ] Who takes calls, and their real call hours by weekday
- [ ] The booking tool and the meeting type (phone, video, on site)
- [ ] The CRM or automation tool, and its pipeline stages today
- [ ] What makes a lead a bad fit (service not offered, outside the area, vendor pitch)
- [ ] Any current follow-up sequence, so its triggers can be switched off at cutover

### 2. Entry and junk filter

Runs before any message or alert.

- Create or update the contact and one open deal in the first stage.
- Check hard signals: outside the service area, invalid phone or email, missing business name, a seller pitching their own services.
- Give one of three verdicts:
  - **Clean**: full cadence.
  - **Borderline**: nurture, flagged for a human to review fit. No "call now" alert.
  - **Junk**: one email with a self-booking link, or straight to disqualified.
- If the filter itself fails to run, label the lead "filter did not run" and alert a human. Never let a failed check count as a pass without a label.

### 3. Phase 0: instant response (0 to 5 minutes)

- Assign the owner (round robin or by territory).
- Post an internal alert with the lead's details, sent by a bot or system account so it notifies people.
- Send email 1 from the owner right away, at any hour. Send text 1 from the owner right away if it is inside allowed texting hours. If not, hold it and send it at the start of the next allowed window. Only text a lead who has consent on file for texts. Ask one easy question so the lead has a reason to reply. Include the booking link.
- Queue the first call for the next staffed window.
- If nobody picks the lead up within a set time in staffed hours, alert again and assign the on-call person.

### 4. Phase 1: rapid follow-up (first 48 hours)

- Plan several call attempts inside staffed hours, with texts and emails between them.
- Give each message a different job: a question, a proof point, a check that the call came through, a plain closing note.
- Check exit conditions before every step: booked, replied, opted out, or spoke with a human.
- **Spoke stop.** When the owner has a real conversation, stop the automated cadence. A voicemail does not count and must not stop it. Use one signal, such as a pipeline stage or a tag, and name it in the design.
- **Safety net.** After a real conversation, create a follow-up task. If there is no booking and no activity for 7 days, move the lead to Phase 3.

### 5. Phase 2: booked call and show-up

- On booking, remove the lead from every prospecting sequence, not just the current one.
- Send a confirmation with the time, the link or address, and what the call covers.
- Reminders: one message per slot, each with a different job (confirm, prepare, final nudge). No duplicates.
- Branch on attendance:
  - **Showed**: recap and next step. Send the recap only to people who showed.
  - **No-show**: rebook message right away, then a few spaced nudges, then Phase 3.
  - **Cancelled**: offer a new time, then Phase 3 if they do not rebook.

### 6. Phase 3: multi-touch nurture (about days 3 to 14)

- Slower pace, value first. Cover these message types at least once: useful insight, proof with a real sourced result, what working together looks like, and a low-effort offer for people not ready to book.
- Keep a small number of call attempts.
- End by handing the lead to Phase 4.

### 7. Phase 4: long-term nurture

- One useful email on a fixed weekday and time. Weekly at most.
- Loop or keep adding content so the sequence never ends cold.
- Engagement sunset: if a lead has not opened the last several emails, drop them to monthly or pause. This protects delivery for the fast phases.

### 8. Always-on handlers

- **Reply handler.** Any reply pauses prospecting sequences, moves the stage, and alerts the owner with the reply text. If the owner does not act within a set time, escalate. Fire once per burst of replies.
- **Disqualify.** Opt-outs, clear "no" replies, and junk: remove from every sequence, set do-not-contact, move the stage, and tag the reason.
- Keep **disqualified** (said no or bad fit) separate from **unresponsive** (went quiet). Unresponsive leads stay in long-term nurture.

### 9. Measurement

Define each metric with its start event, end event, and source system before launch.

| Metric | Measures |
|---|---|
| Time to first automated response | Submit to first text or email sent |
| Time to first human attempt | Submit to first call attempt |
| Time to first conversation | Submit to first two-way contact |
| Contact rate | Leads with a real conversation, out of clean leads |
| Booking rate | Leads that booked, out of clean leads |
| Show rate | Booked calls attended, out of booked calls |
| Exit state counts | Leads in booked, human, disqualified, nurture |
| Unclaimed alerts | Leads that needed the escalation |
| Opt-out rate | Opt-outs by channel and by message |

Break each one down by lead source. Do not set targets from outside statistics unless the user gives a source for them.

### 10. Cutover checks

- [ ] Every branch ends in one of the four states
- [ ] Old sequence triggers are off, so no lead is enrolled twice
- [ ] One test lead walked through each branch, including no-show and opt-out
- [ ] Every message has an opt-out where the channel requires it
- [ ] A test lead submitted outside allowed texting hours got the email at once and the text at the start of the next window
- [ ] Any proof in the messages has a source

## Output template

```
SPEED TO LEAD DESIGN: [business]
Goal: [one line]
Staffed call hours: [days and hours]   Owner rule: [round robin or other]
Allowed texting hours: [window, in the lead's local time]   Consent: [how it is captured per channel]

1. Entry and junk filter      [signals, three verdicts, failure label]
2. Phase 0 (0 to 5 min)       [step | timing | channel | sender]
3. Phase 1 (48 hours)         [when | channel | job of the message]
4. Phase 2 (booked)           [reminders, attendance branches]
5. Phase 3 (days 3 to 14)     [when | channel | message type]
6. Phase 4 (long term)        [send day, loop, sunset rule]
7. Handlers                   [reply, disqualify, spoke stop, safety nets]
8. Exit map                   [each path and the state it ends in]
9. Metrics                    [metric | start | end | source]
10. Open questions            [what the user still has to decide]
```

## What breaks this

- A sequence whose last step leads nowhere. Leads fall out silently.
- Removing a booked lead from only one sequence while another keeps sending.
- Stopping the cadence on a voicemail, or never stopping it after a real conversation.
- Alerts sent from a person's own account, which do not notify that person.
- A filter that passes everything when it errors, with no label and no alert.
- Reporting "responded in under a minute" when only the automation responded.
- Waits counted in days that drift onto weekends.

## Worked example

A roofing company in a mid-size city gets leads from a website form. Two estimators take calls on weekdays from 9 to 4. The form collects consent for texts and email. For this design, the allowed texting window is 8 am to 8 pm in the lead's local time.

- A lead submits at 9:40 pm. The filter passes it. It is assigned to estimator A. Email 1 goes out right away with one question ("Is this a repair or a full replacement?") and the booking link. It is outside the texting window, so text 1 is held. The first call is queued for 9 am.
- Next day: text 1 goes out at 8 am, the start of the allowed window, with the same question. Call at 9 am, voicemail. The cadence continues. Text 2 at 11 am. Second call at 2 pm. The lead replies to text 2 at 3 pm. The reply handler pauses the cadence and alerts estimator A.
- They talk and the lead books an inspection. Phase 2 starts: confirmation, a reminder the day before, a short nudge one hour before.
- The lead does not show. A rebook message goes out at once, with nudges after one day and three days. No rebook, so the lead moves to Phase 3 and later to the weekly Phase 4 email.

The lead ended in long-term nurture. Nothing was dropped.
