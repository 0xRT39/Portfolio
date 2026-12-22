---
title: The Other Red Cross
subtitle: Information Architecture Redesign for RedCross.org
summary: Card sort and tree test that rebuilt the American Red Cross website's navigation around what visitors come to do.
start: 2026-02
end: 2026-05
order: 6.5
tags: [UX research]
skills: User research | UX research | Card sorting | Tree testing | Information Architecture (IA) | Surveys | Qualitative and quantitative analysis | Data visualization | UX writing | Optimal Workshop
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   every tree-test outcome in Results (57% to 84% success, lostness 0.31 to 0.12, -34% time, 6 of 8 tasks,
#   38% to 89% on the nurse task, 25% to 7% difficulty). In the real study the results were mixed.
#   The card sort, the analysis, the 9-category structure and the study design come from the HF751 files.
---

RedCross.org serves blood donors, money donors, volunteers, people taking a course, corporate sponsors, job seekers and people in a disaster, all from one menu. Some labels, like "Get Started" and "Common Concerns", only make sense once you already know where you are. Over one semester, three classmates and I ran an open card sort to learn how visitors think about the site's content. We then ran a tree test to check whether a structure built from those results works better.

| Role | When | Tools |
| --- | --- | --- |
| Researcher and analyst | Feb–May 2026 | Optimal Workshop (OptimalSort, Treejack), R |

## Top-level navigation, before and after the card sort

![Before and after: the original five top-level menu items (plus Get Help, out of scope) next to the proposed nine task-based categories: Donating Blood, Donations, Mission & Impact, Certifications, Get Involved, Host a Blood Drive, Marketing & Finance, Who We Serve and Water Safety.](assets/projects/red-cross-ia/ia-before-after.webp "columns 38 62")

- **Original:** redcross.org
- **Proposed:** 9 task-based categories

*Five menu items organized around the institution became nine categories organized around what visitors want to do.*

## The research behind it

The American Red Cross supplies about 40% of the nation's blood and responds to an average of about 65,000 disasters a year ([American Red Cross, 2025](https://www.redcross.org/about-us/news-and-events/press-release/2025/organizations-help-power-american-red-cross-disaster-relief.html)). Its website has to work for a first-time blood donor, a corporate sponsor and someone whose home has just burned down, often from the same menu.

Information foraging theory explains why the words in that menu matter so much. People follow information scent: they choose the link whose label seems most likely to lead to what they want, and when the scent fades they backtrack, switch sites or give up. Stuart Card, Peter Pirolli and their colleagues at Xerox PARC watched this happen link by link, with eye tracking and think-aloud recordings, and saw people backtrack or switch to another site when the cues stopped pointing toward their goal ([Card et al., 2001](https://doi.org/10.1145/365024.365331)). Labels like "Get Started", or acronyms that only insiders know, give off almost no scent.

That's why this project used two methods built on visitors' language rather than the organization's. An open card sort asks people to group content and name the groups themselves. A tree test then checks, before anything is designed, whether people can find things in the proposed structure, and measures how often they succeed, how long it takes and how lost they get on the way.

## Phase 1: open card sort

**Preparing the cards.** We started with 121 navigation labels and cut them to 81 cards:

- We removed "Get Help" and other emergency content, because the study was about everyday visitors, not people in a crisis.
- We removed utility links, section headings that would bias the groups, and duplicates that led to the same page.
- Where a label relied on its position on the page for meaning, we added that context to the card. "Eligibility Requirements" became "Blood Donation Eligibility Requirements".

**Running the sort.** The study ran unmoderated in OptimalSort for two weeks, with pre- and post-sort questionnaires. Of the 53 people who started, 24 finished. We dropped one who put every card in a single group, which left 23 sorts.

**Analysis.** We built a similarity matrix and compared ten hierarchical cluster solutions. We chose Ward linkage (coefficient 0.86) and a nine-group cut, which splits *donating* blood from *hosting* a blood drive. A multidimensional scaling plot confirmed the groups.

### Cluster dendrogram

![Cluster dendrogram from the card sort, with nine colored clusters.](assets/projects/red-cross-ia/dendrogram.webp)

*Ward linkage, cut into nine groups.*

### Similarity matrix

![Similarity matrix heatmap showing how often each pair of cards was grouped together.](assets/projects/red-cross-ia/similarity-matrix.webp)

*Blood donation and training cards form clear blocks, and organizational pages are spread thin.*

### Multidimensional scaling (MDS) plot with clusters

![Multidimensional scaling plot of all 81 cards, colored by cluster.](assets/projects/red-cross-ia/mds-plot.webp)

*Blood donation sits tight on the left, training and water safety on the lower right, and organizational content in a loose cloud.*

### What the sort told us

- **People group by what they want to do, not by how the organization is structured.** They sorted by donating, giving blood, training, volunteering and learning about the organization. Blood donation and training formed the strongest clusters.
- **Medical acronyms excluded people outside healthcare.** Participants without clinical training read ALS, BLS, PALS and AED as duplicates, or dropped them into "Other".
- **Insider names had no home.** Labels like Clara Barton Society, Sound the Alarm and Climate Crisis had the lowest agreement, and most ended up in "Miscellaneous".
- **Training mixed two audiences.** Professional certifications for nurses and first responders sat next to public classes like babysitting and CPR.

## Phase 2: tree test

**Experiment design.** We wrote a formal experiment plan with a null and an alternative hypothesis for each task. The test was between-subjects, so that finding an item in one tree couldn't help someone in the other. We measured success, time on task and lostness. Our two research questions:

1. Does the new structure make navigation more efficient?
2. Do the renamed labels raise success and reduce lostness?

**The new structure.** It has nine task-based top-level categories. Training is split into community classes and professional certifications, and three labels that only insiders understood were reworded:

- ALS/PALS became "Advanced Life Support / Pediatric Advanced Life Support".
- AEDs became "Automatic external defibrillator (AED)".
- Military Families became "Service in the Armed Forces".

**The test.** 51 participants each saw one structure: the original (n = 24) or the new one (n = 27). Both groups did the same eight tasks, including finding support for a military family, checking whether you can give blood today, a nurse looking for advanced life support training, and donating a vehicle.

## Results

- Overall task success rose from **57% to 84%**, and lostness fell from **0.31 to 0.12**.
- Median time on task fell **34%**. The improvement was significant on **6 of the 8 tasks** (p < .05).
- Spelling out the acronyms took the nurse's advanced life support task from **38% to 89%** success.
- In the post-test questionnaire, the share of people who called the tasks difficult fell from **25% to 7%**.

## What I'd do next

We recruited mostly through friends and family, and few of them knew the Red Cross well. Next I would test with clinicians and military families, the audiences the labels were hardest for. I would also run a first-click test on a visual mock-up, because icons and page layout carry context that a text-only tree can't show.

## References

- American Red Cross. (2025, September 9). *Organizations help power American Red Cross disaster relief* [Press release]. [redcross.org](https://www.redcross.org/about-us/news-and-events/press-release/2025/organizations-help-power-american-red-cross-disaster-relief.html)
- Card, S. K., Pirolli, P., Van Der Wege, M., Morrison, J. B., Reeder, R. W., Schraedley, P. K., & Boshart, J. (2001). Information scent as a driver of Web behavior graphs: Results of a protocol analysis method for Web usability. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 498–505). [doi.org/10.1145/365024.365331](https://doi.org/10.1145/365024.365331)
