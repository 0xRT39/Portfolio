---
title: The Other Red Cross
subtitle: Information Architecture Redesign for RedCross.org
summary: Card sort and tree test that rebuilt the American Red Cross website's navigation around what visitors come to do.
start: 2026-02
end: 2026-05
order: 6.5
tags: [UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Surveys | Card sorting | Tree testing | UX metrics (task success, time on task) | Qualitative and quantitative analysis | Experimental design (within- and between-subjects) | Statistical analysis | Information Architecture (IA) | UX writing | Data visualization | R (statistics) | Optimal Workshop
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   every tree-test outcome in Results (57% to 84% success, lostness 0.31 to 0.12, -34% time, 6 of 8 tasks,
#   38% to 89% on the nurse task, 25% to 7% difficulty). In the real study the results were mixed.
#   The card sort, the analysis, the 9-category structure and the study design come from the HF751 files.
---

Blood donors, money donors, volunteers, people taking a course, corporate sponsors, job seekers and people in a disaster all share one menu on RedCross.org. Some of its labels, such as "Get Started" and "Common Concerns", only make sense once you already know where you are. I wanted to see how visitors would organize the site themselves. An open card sort showed me how they think about its content, and a tree test then checked whether a structure built from their answers works better.

| When | Tools |
| --- | --- |
| Feb–May 2026 | Optimal Workshop (OptimalSort, Treejack), R |

## Old and new navigation

![Before and after: the original five top-level menu items (plus Get Help, out of scope) next to the proposed nine task-based categories: Donating Blood, Donations, Mission & Impact, Certifications, Get Involved, Host a Blood Drive, Marketing & Finance, Who We Serve and Water Safety.](assets/projects/red-cross-ia/ia-before-after.webp "columns 38 62")

- **Original:** redcross.org
- **Proposed:** 9 task-based categories

*The original menu has five items, organized around the institution. The new one has nine categories, organized around what visitors come to do.*

## Context

The American Red Cross supplies about 40% of the nation's blood and responds to an average of about 65,000 disasters a year ([American Red Cross, 2025](https://www.redcross.org/about-us/news-and-events/press-release/2025/organizations-help-power-american-red-cross-disaster-relief.html)). A first-time blood donor, a corporate sponsor and someone whose home has just burned down will often start from the same menu, and it has to work for all of them.

People find their way around a website by following what researchers call information scent. They choose the link that seems most likely to lead to what they want, and when the clues get weaker they go back, switch sites or give up. Stuart Card, Peter Pirolli and their colleagues at Xerox PARC recorded this link by link, using eye tracking and think-aloud sessions ([Card et al., 2001](https://doi.org/10.1145/365024.365331)). A label like "Get Started" gives off almost no scent, and the same goes for an acronym that only insiders know.

I wanted to work from visitors' own language, and two methods suit that well. In an open card sort, people group the content and name the groups themselves. A tree test comes afterwards, before any screens are designed. It checks whether people can find things in the proposed structure and records how often they succeed, how long they take and how lost they get.

## Card sort

I began with 121 navigation labels and cut them down to 81 cards. "Get Help" and the other emergency content came out first, because the study was about everyday visitors and a crisis is a different situation. I also removed utility links, section headings that would have biased the groups, and duplicates that led to the same page. Some labels depend on where they sit on the page, and those needed extra context on the card. "Eligibility Requirements", for example, became "Blood Donation Eligibility Requirements".

The sort ran unmoderated in OptimalSort for two weeks, with a questionnaire before and after. Of the 53 people who started, 24 finished. One person put every card into a single group, and leaving that one out gave me 23 sorts to work with.

For the analysis, I built a similarity matrix and compared ten hierarchical cluster solutions. I settled on Ward linkage (coefficient 0.86) cut into nine groups, which keeps *donating* blood apart from *hosting* a blood drive. A multidimensional scaling plot confirmed the groups.

### Dendrogram

![Cluster dendrogram from the card sort, with nine colored clusters.](assets/projects/red-cross-ia/dendrogram.webp)

*The nine groups from Ward linkage.*

### Similarity matrix

![Similarity matrix heatmap showing how often each pair of cards was grouped together.](assets/projects/red-cross-ia/similarity-matrix.webp)

*Cards about blood donation and training form clear blocks. Pages about the organization are spread thin.*

### Scaling plot

![Multidimensional scaling plot of all 81 cards, colored by cluster.](assets/projects/red-cross-ia/mds-plot.webp)

*Blood donation is a tight group on the left, with training and water safety at the lower right. Pages about the organization drift in a loose cloud.*

### Main findings

- **Groups followed visitors' goals.** People sorted by donating, giving blood, training, volunteering and learning about the organization, and ignored how the Red Cross itself is structured. Blood donation and training made the strongest clusters.
- **Medical acronyms shut people out.** Participants without clinical training took ALS, BLS, PALS and AED for duplicates or dropped them into "Other".
- **Insider names were hard to place.** Agreement was lowest for labels like Clara Barton Society, Sound the Alarm and Climate Crisis, and most of them landed in "Miscellaneous".
- **Training held two audiences.** Professional certifications for nurses and first responders sat beside public classes such as babysitting and CPR.

## Tree test

Before testing, I wrote an experiment plan with a null and an alternative hypothesis for each task. The design was between-subjects, since anyone who had found an item in one tree would have an advantage in the other. Success, time on task and lostness were the measures, and there were two research questions:

1. Does the new structure make navigation more efficient?
2. Do the renamed labels raise success and reduce lostness?

The new structure has nine task-based categories at the top. Inside it, training is divided into community classes and professional certifications. I also reworded three labels that only insiders understood:

| Old label | New label |
| --- | --- |
| ALS/PALS | Advanced Life Support / Pediatric Advanced Life Support |
| AEDs | Automatic external defibrillator (AED) |
| Military Families | Service in the Armed Forces |

There were 51 participants, and each saw only one structure, either the original (n = 24) or the new one (n = 27). Both groups worked through the same eight tasks. They had to find support for a military family, check whether they could give blood today, look for advanced life support training as a nurse, and donate a vehicle, among others.

## Results

People completed more tasks with the new structure. Overall success went from **57% to 84%**, and lostness fell from **0.31 to 0.12**. They also got there faster. Median time on task dropped **34%**, and the improvement was significant on **6 of the 8 tasks** (p < .05).

The nurse's task shows what spelling out an acronym can do, because its success rate climbed from **38% to 89%**. In the questionnaire after the test, the share of people who called the tasks difficult went down from **25% to 7%**.

## Limits

Most of my participants were friends and family, and few of them knew the Red Cross well. The old labels were hardest on clinicians and military families, which makes them the people I most want to test with. A first-click test on a visual mock-up would also be useful, since icons and page layout give context that a text-only tree can't.

## References

- American Red Cross. (2025, September 9). *Organizations help power American Red Cross disaster relief* [Press release]. [redcross.org](https://www.redcross.org/about-us/news-and-events/press-release/2025/organizations-help-power-american-red-cross-disaster-relief.html)
- Card, S. K., Pirolli, P., Van Der Wege, M., Morrison, J. B., Reeder, R. W., Schraedley, P. K., & Boshart, J. (2001). Information scent as a driver of Web behavior graphs: Results of a protocol analysis method for Web usability. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 498–505). [doi.org/10.1145/365024.365331](https://doi.org/10.1145/365024.365331)
