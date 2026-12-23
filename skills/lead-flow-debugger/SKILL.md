---
name: lead-flow-debugger
description: "Traces one real lead end to end to find where leads are dropped: ad or form, webhook or integration, CRM record, automation enrollment, internal notification, first response, booked appointment. Records evidence at every hop, names the first hop that failed, sizes how many leads were affected, and proposes a fix and a replay plan. Use when leads are missing, late, or not followed up. Triggers: 'leads are not showing up in the CRM', 'the webhook is not firing', 'where did this lead go', 'leads are not getting the follow-up', 'debug the lead flow', 'form submissions are missing'."
---

# Lead flow debugger

Follow one lead through every system it should touch and find the first place it stopped. Work from evidence at each hop, not from what the setup is supposed to do.

## When to use

- A lead count in one system does not match another (ad platform says 30, CRM shows 12).
- A known person submitted a form and nobody followed up.
- Leads arrive but skip the follow-up sequence, or the team is not being notified.
- After changing a form, an integration, a credential, or an automation.

## Ground rules

- **Read first.** Inspect logs, records, and histories before changing anything. Ask before editing a live automation.
- **One real lead beats ten theories.** Start from a specific lead with a name or email and a submit time.
- **"Success" is not evidence.** A run can report success while a step inside it failed and was skipped. Open the step and read its output.
- **Unknown is a valid result.** If a hop cannot be inspected, mark it UNKNOWN and say what access is needed. Do not mark it PASS.
- **Test leads are labeled.** Use a clearly fake name and a fresh email each time. Remove them afterward and confirm the removal.

## The hops

| # | Hop | Evidence to look for |
|---|---|---|
| 1 | Source | The ad platform or analytics shows the click or lead at that time |
| 2 | Capture | The form or page recorded the submission, with all fields |
| 3 | Transport | The webhook or integration sent it, and the receiver answered with a success code |
| 4 | Processing | Any middle step (enrichment, spam screen, router) ran and produced real output |
| 5 | CRM record | A contact exists, found by ID or exact email, with the right fields filled |
| 6 | Deal or stage | The deal, opportunity, or tag that triggers follow-up was created |
| 7 | Enrollment | The automation started for this contact, and took the expected branch |
| 8 | Notification | The internal alert was delivered to a human, with the fields filled in |
| 9 | First response | The first text or email shows as sent and delivered to the lead |
| 10 | Booking | The appointment exists and prospecting messages stopped |

Drop hops the setup does not have. Add hops it does.

## Procedure

### 1. Define the symptom

- [ ] Which lead, or which count mismatch? Get an identifier and a timestamp.
- [ ] When did it last work? What changed around then (forms, keys, automations, billing)?
- [ ] Is it every lead, one source, or one branch?

### 2. Map the path

Write the hop list for this setup before testing anything. For each hop, note the system and where its log or history lives. If nobody can say how a lead gets from one hop to the next, that gap is the first finding.

### 3. Walk the hops in order

For the chosen lead, start at hop 1. At each hop record:

- what was checked (the exact log, record, or screen)
- what was seen (status code, record ID, field values, branch name)
- the verdict: PASS, FAIL, or UNKNOWN

Stop at the first FAIL. That hop is the break. Do not keep going and collect later failures as if they were separate problems. They are usually downstream of the first.

### 4. Check these causes at the failing hop

- **Credentials.** A key was rotated or expired in one environment and not another. Look for 401 and 403 answers.
- **Payload shape.** The data arrived, but under a different path than the receiver reads (nested one level deeper, renamed field). The symptom is blank fields, not an error.
- **Fail-open step.** A step is set to continue on error and the next step treats "no answer" as a pass. Everything reports success and nothing was checked.
- **Dead dependency.** A middle step calls a service, model, or endpoint that no longer exists or has no credit.
- **Trigger conditions.** The automation's trigger filter does not match this lead (wrong form, wrong stage, wrong tag, wrong source).
- **Wrong branch.** A gate sits inside a branch that some leads never enter, so they skip it.
- **Duplicates.** The contact already existed, so "created" triggers did not fire. Repeat test contacts cause this often.
- **Draft or unpublished.** The automation was edited and left unpublished, or the old version is still the live one.
- **Two systems enrolling.** An old automation still has triggers and competes with the new one.
- **Silent notification.** The alert was sent from a person's own account, or to a channel nobody watches.
- **Scope.** A webhook subscribed at account level receives events from other campaigns too, or one subscribed too narrowly misses this source.
- **Test mode.** A test or demo flag is on in production, or off in a local run that is creating real records.

### 5. Size it

Before fixing, find out how far it goes:

- Count leads at the last good hop and at the failing hop for the same dates.
- Find the first failed run. That date is when it started.
- List the affected leads by ID. This list is the replay list.

### 6. Fix, prove, replay

1. Propose the smallest fix at the failing hop. Get approval before changing a live system.
2. Send one labeled test lead and walk every hop again to the end. A fix is proven only when the last hop passes.
3. Replay the missed leads only with the user's approval. Say what each replayed lead will receive and how late it will be.
4. Remove test records and confirm by fetching each one by ID. A search can keep returning a deleted record for a while.

### 7. Add a silence alert

The usual reason a break lasts for days is that nothing alerts when nothing happens. Recommend one check that fires when expected output is missing, for example "no new CRM contact from this form in 24 hours on a weekday", or "screening step returned an error".

## Output template

```
LEAD FLOW TRACE: [lead identifier]   Submitted: [timestamp]

Hop | System | Checked | Seen | Verdict
1 Source       | ... | ... | ... | PASS
2 Capture      | ... | ... | ... | PASS
3 Transport    | ... | ... | ... | FAIL
4 to 10        | not reached

BREAK: hop [n], [one-line description]
CAUSE: [what the evidence shows] (confirmed / likely / unknown)
SINCE: [first failed run]   AFFECTED: [count] leads, list attached
FIX: [smallest change, where]
PROOF: [test lead result at every hop after the fix]
REPLAY: [who, what they will receive, needs approval]
ALERT TO ADD: [the silence check]
STILL UNKNOWN: [hops that could not be inspected, and the access needed]
```

## What breaks this

- Guessing the leads are "hidden in a view" instead of fetching one by ID.
- Trusting a green status without opening the step output.
- Testing with a contact that already exists.
- Fixing a later hop while the first failing hop is still broken.
- Calling it fixed after the change, before a test lead reaches the last hop.
- Replaying old leads into a live sequence without telling anyone.
- Leaving test contacts in the CRM where automations can pick them up.

## Worked example

A roofing company in a mid-size city runs lead ads that send people to a quote form. The ad platform shows 22 leads this week. The CRM shows 9 new contacts.

- Lead chosen: a submission from Tuesday at 2:14 pm.
- Hop 1 Source: the ad platform lists the lead. PASS.
- Hop 2 Capture: the form tool shows the submission with all fields. PASS.
- Hop 3 Transport: the integration log shows the request to the CRM answered 401. FAIL.
- Cause: the CRM key was rotated on Tuesday at 11:05 am. The new key was saved in the staging settings and not in production.
- Size: 13 failed requests since Tuesday at 11:05 am, all with stored payloads. The 9 contacts in the CRM all arrived before the rotation, and 9 plus 13 matches the 22 leads the ad platform shows.
- Fix: update the production key. A labeled test lead then passes all ten hops.
- Replay: 13 leads, approved by the owner, with a first message that acknowledges the delay.
- Alert to add: notify the owner when the integration logs any 401, and when no contact arrives from the form for one business day.
