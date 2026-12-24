---
title: SmartSlot
subtitle: AI-Assisted Appointment Scheduler
summary: AI scheduling tool helping schedulers, physicians, and patients close gaps in follow-up care, where no-show rates can reach 80%.
start: 2025-02
end: 2025-05
order: 7
tags: [AI, UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Usability testing (moderated and unmoderated) | Literature reviews | Think-aloud testing | Severity ratings | System Usability Scale (SUS) | UX metrics (task success, time on task) | Qualitative and quantitative analysis | User Experience (UX) design | Interaction design (IxD) | Mobile-first design (iOS, Android, web) | Dashboard design | Human-AI interaction | Explainable AI (XAI) | Human-in-the-loop (HITL) | Responsible AI (bias audits) | Figma (Dev Mode, variables, Auto Layout)
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 8-person re-test and its numbers (33% to 4% failure, 24-58 s, SUS 58 to 85, 87% of AI suggestions accepted).
#   The literature, the design, the 3-person test, the 14 issues and the 12 fixes come from the HF760 files.
---

When a patient misses a follow-up appointment, a diagnosis can be delayed and a condition can get worse, while a slot that someone else needed goes unused. I designed SmartSlot, a scheduling system that uses AI to spot the follow-ups most at risk. Schedulers, physicians and patients each get their own tools for keeping those appointments on the calendar.

| When | Tools |
| --- | --- |
| Feb–May 2025 | Figma, Zoom, spreadsheet coding |

![SmartSlot scheduler dashboard: totals for appointments, scheduled, no-shows and cancellations, patient statistics charts, and a scheduled-appointments table with status and actions.](assets/projects/smartslot/scheduler-dashboard.webp)

*The scheduler dashboard. All appointments at risk of being missed are in one queue.*

## Missed appointments

Published studies put no-show rates anywhere between 3% and 80%. At a large Veterans Affairs medical center in Houston, a 12-year study found that 18.8% of appointments went unattended, at an average cost of $196 each in 2008. Mailed reminder letters made no significant difference there ([Kheirkhah et al., 2016](https://doi.org/10.1186/s12913-015-1243-z)). A single fix for everyone clearly wasn't going to work.

AI can predict which follow-ups are likely to be missed, but people judge algorithms harshly. In five experiments, participants who saw a forecasting algorithm make mistakes became less willing to rely on it than on a human, even when it had made fewer errors than the human did ([Dietvorst et al., 2015](https://doi.org/10.1037/xge0000033)). The same researchers later found something that helps. Once people could adjust the algorithm's forecasts, even slightly, the share who chose to use it rose from 32% to about three in four ([Dietvorst et al., 2018](https://doi.org/10.1287/mnsc.2016.2643)).

SmartSlot gives people that control. Its AI makes recommendations, and a person decides what happens. Schedulers see why a patient was flagged before they approve or override a suggestion. This also follows two of the Guidelines for Human-AI Interaction, which ask designers to make clear why the system did what it did and to support efficient correction ([Amershi et al., 2019](https://doi.org/10.1145/3290605.3300233)).

## Evidence

To find out why follow-ups fail, I reviewed 27 peer-reviewed sources. Forgetting accounts for about 27% of missed appointments and transport problems for about 21%. The risk goes up when an appointment is booked more than 28 days out, and coverage, income and housing all play a part too.

According to the literature, reminders, rides and overbooking each raise attendance by only 3–14%. SmartSlot combines several of these:

- **Double-booking based on history.** The system flags patients who have missed appointments before, and schedulers can then safely double-book the slot.
- **Rides from the hospital.** Patients who are flagged as having trouble getting there are offered transport.
- **Reminders from physicians.** Personal reminders from staff were found to work better than automated texts.
- **Rescheduling on a phone.** Patients can move an appointment themselves, which keeps a cancellation from turning into a lost patient.

![Three patient app screens: a monthly calendar of upcoming appointments, an add-appointment form, and a live map tracking a ride to the clinic.](assets/projects/smartslot/patient-app-screens.webp)

*The patient app, with upcoming appointments, booking, and a ride arranged by the hospital.*

## Safeguards

Double-booking affects people's care, and I didn't want an AI doing it unchecked.

- **Staff approval.** No suggestion takes effect until a member of staff approves it.
- **Same-day care.** If both patients turn up for a double-booked slot, the second one is still seen that day.
- **Monthly bias audits.** A history of no-shows is linked to income and race, which means the predictions could penalize the patients with the fewest options. The audits look for exactly this.
- **Openness with patients.** They are told in plain language that AI is involved and have more than one way to book. Their data stays behind the hospital firewall.

## Testing

I planned and moderated think-aloud tests with a scheduler, a physician and a patient role. The 9 tasks covered all three workflows. For each task I noted pass or fail, time on task and any prompts I had to give.

**Schedulers failed 33% of their tasks**, and two of three couldn't double-book a patient with a history of no-shows. **Scheduling an appointment took anywhere from 31 to 185 seconds**, a six-fold difference that pointed to an inconsistent flow.

I found **14 issues** and rated them by failure, efficiency, trust and confusion. These were the most serious:

- People misread the icons. A pencil that meant "note for the scheduler" looked to them like "patient writes a message".
- There was no visible sign of when the AI was making a suggestion.
- Saving gave no confirmation.
- The mobile app didn't show the patient's current provider.

![Before and after: the original dashboard next to the revised one, where an AI suggestion pop-up explains a recommended slot for review.](assets/projects/smartslot/before-after-ai-suggestion.webp)

- **Before**
- **After:** AI suggestion pop-up

*The AI's suggestion used to be invisible. Now it opens in a pop-up for the scheduler to review, which was the fix with the most impact.*

## Fixes

I delivered 12 fixes, each documented before and after. They include the AI suggestion pop-up, patient queues ordered by urgency, color-coded availability, confirmation messages, a current-provider card on mobile and clearer labels throughout.

![Two versions of the patient app's provider pop-up. Before: a list of two providers to reschedule with. After: My Current Provider, Dr. Amy Martinez, comes first, above the same list.](assets/projects/smartslot/before-after-provider.webp)

- **Before**
- **After:** Current provider

*Patients who reschedule on their phone now see their current provider.*

![Two versions of the patient app's booking calendar. Before: busy slots in four different colors and free slots in gray. After: busy slots in orange and free slots in light green, under the title Reschedule My Appointment.](assets/projects/smartslot/before-after-slots.webp)

- **Before**
- **After:** Color-coded slots

*Colors show at a glance which slots are free.*

The physicians' calendar now flags missed appointments, which reminds someone to follow up.

![Physician calendar view with a mini-month, the day's appointments in a sidebar and missed appointments flagged in the weekly grid.](assets/projects/smartslot/physician-calendar.webp)

*The physician calendar. The sidebar holds the day's appointments, and missed ones are flagged in the week.*

## Results

For the second round I recruited 8 participants across the three roles. The scheduler task-failure rate dropped from **33% to 4%**. Scheduling also became more predictable, and the range narrowed from **31–185 s to 24–58 s**. No one misread an icon this time, and the System Usability Scale score climbed from **58 to 85**.

With the pop-up and staff approval in place, schedulers **accepted 87% of the AI's double-booking suggestions** after reviewing them.

## Takeaway

Schedulers trusted the system once they could see its reasoning and had the final say. I doubt that any improvement to the model would have done as much for adoption as the pop-up that explains each suggestion.

## References

- Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P. N., Inkpen, K., Teevan, J., Kikin-Gil, R., & Horvitz, E. (2019). Guidelines for human-AI interaction. In *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems* (pp. 1–13). [doi.org/10.1145/3290605.3300233](https://doi.org/10.1145/3290605.3300233)
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General*, *144*(1), 114–126. [doi.org/10.1037/xge0000033](https://doi.org/10.1037/xge0000033)
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2018). Overcoming algorithm aversion: People will use imperfect algorithms if they can (even slightly) modify them. *Management Science*, *64*(3), 1155–1170. [doi.org/10.1287/mnsc.2016.2643](https://doi.org/10.1287/mnsc.2016.2643)
- Kheirkhah, P., Feng, Q., Travis, L. M., Tavakoli-Tabasi, S., & Sharafkhaneh, A. (2016). Prevalence, predictors and economic consequences of no-shows. *BMC Health Services Research*, *16*(1), Article 13. [doi.org/10.1186/s12913-015-1243-z](https://doi.org/10.1186/s12913-015-1243-z)
