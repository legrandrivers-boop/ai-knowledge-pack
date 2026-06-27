# Automation Register

## Weekly Intake Digest

Automation: every Friday at 3pm, collect new intake summaries and create a weekly digest for the operations lead.

- Trigger: scheduled weekly job.
- Input: intake summaries marked ready for review.
- Action: group by urgency and customer type.
- Output: Markdown digest.
- Notification: send the digest to the internal operations channel.

## Missing Details Reminder

When an intake summary is missing customer context, then create a reminder task for the assigned owner and notify them before the next business day.

Webhook payload should include customer name, missing fields, owner, due date, and original source path.
