---
title: Copilot Canvas
subtitle: Conversational AI Assistant Interface
summary: Next.js prototype of an LLM assistant for data analysts, built around trust and human-in-the-loop control.
start: 2026-03
end: 2026-06
order: 3
tags: [AI, UX engineering, UX research]
skills: User research | UX research | Usability testing (moderated and unmoderated) | User interviews | Contextual inquiry | Think-aloud testing | Design rationale | System Usability Scale (SUS) | UX metrics (task success, time on task) | Affinity mapping | Thematic analysis | Qualitative and quantitative analysis | Experimental design (within- and between-subjects) | Statistical analysis | User Experience (UX) design | Human-Computer Interaction (HCI) | Interaction design (IxD) | Low- and high-fidelity prototyping | UX writing | Data visualization | Design principles and guidelines | JavaScript (ES6+) | TypeScript | SQL | React | Next.js | WAI-ARIA | REST APIs | Rapid prototyping in code | Screen readers (VoiceOver, NVDA, JAWS) | Generative AI (GenAI) UX | Conversational UI | Human-AI interaction | Explainable AI (XAI) | Human-in-the-loop (HITL) | Prompt engineering | Figma (Dev Mode, variables, Auto Layout) | Dovetail | Maze | VS Code
# Illustrative results (written to show an ideal candidate's outcomes): Copilot Canvas is a concept capstone with
#   no coursework files, so every number on this page is made up. That includes the 8 interviews at 6 companies,
#   the 3 observed sessions, 214 highlights and 9 themes, 7 of 8, 5 of 8 and 3 of 3, the "hard to catch" counts
#   (7, 6, 6, 5, 4) and mistake counts (6, 5, 4, 3), the three moderated rounds (4 analysts each; 15, 19 and 23 of
#   24 tasks; 3 of 4, 4 of 4, 2 of 4, 3 of 4 and 4 of 4 findings), the Maze study (n = 60, 30 per version;
#   104 of 180 vs 166 of 180 = 58% vs 92%; SUS 61 vs 88; planted mistakes caught 9 of 60 vs 49 of 60; median
#   1:52 vs 2:06 per task; 3 vs 7 of 120 needless re-checks; Mann-Whitney p < .001) and all timings. Larkhill
#   Outdoor, its data (about 400,000 orders, 48,212 in the quarter, 312 test orders, every rate), the people and
#   the quote are fictional. The guideline numbers (G1-G17) are real, from Amershi et al., CHI 2019. "Copilot
#   Canvas" is the resume's project name; it isn't related to any company's product, and the interface uses its
#   own generic mark.
---

Data analysts have started asking AI assistants to write their SQL, run it and sum up the result in a sentence. It's easy to get an answer this way, but hard to know whether to trust it. Copilot Canvas is my prototype of an AI assistant for data analysts, which I designed and coded in Next.js and TypeScript. Analysts can follow how each answer was made, see what the assistant assumed, and fix a wrong assumption while keeping the rest of the thread.

I began with research into where trust breaks down and built the interface against a REST API. Then I tested it in three moderated rounds and an unmoderated Maze study.

| When | Tools |
| --- | --- |
| Mar–Jun 2026 | Figma, VS Code, Next.js, TypeScript, Dovetail, Maze |

![The Copilot Canvas interface: a sidebar with the data source, a thread where the assistant answers which region lost the most repeat customers, and a canvas with a bar chart and the SQL behind it. Five numbered markers point to the streamed steps, a citation, the "Check 1 assumption" cue, the editable assumptions and the source on the canvas.](assets/projects/copilot-canvas/assistant-overview.webp)

1. **Visible steps:** The answer streams step by step and can be stopped at any point.
2. **Cited numbers:** Each figure links to the query and rows that produced it.
3. **Confidence cue:** It says what to check and leaves out the score.
4. **Editable assumptions:** Analysts change one and run the query again in the same thread.
5. **Canvas:** The chart and its source sit side by side. Only the analyst can add things here.

*One answer in Copilot Canvas. The numbers match the markers in the picture.*

## The problem

An assistant that writes SQL is useful until it is confidently wrong. Someone who asks for "last quarter" may get a calendar quarter even though the business uses fiscal ones. The number that comes back looks clean and plausible. An analyst who can't see that choice may put the wrong number in a deck.

I aimed for **calibrated trust**, where analysts accept right answers quickly and catch the wrong ones. Getting them to trust the assistant more wouldn't solve anything.

## Trust in AI

Researchers ran a field experiment in 2023 with 758 consultants at Boston Consulting Group. On tasks that GPT-4 handled well, consultants with AI access finished more of them, worked faster and had their work graded higher. Another group got a task designed to sit just outside what the model could do. It was a business case whose spreadsheet looked complete, while the interview notes held the details that changed the answer. Without AI, about 84% of the consultants reached the right recommendation. In the two groups using GPT-4, 60% to 70% did ([Dell'Acqua et al., 2023](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)). The authors call this the jagged technological frontier. Tasks that look equally hard to people can fall on opposite sides of what AI does well, and even experienced professionals can't always see where the line is.

Explaining the AI's answer sounds like the obvious remedy, but it doesn't reliably help. In experiments with about 1,600 people, human–AI teams were no more accurate with explanations than with a simple display of the AI's confidence. The explanations did make people more likely to accept the AI's recommendation, right or wrong ([Bansal et al., 2021](https://doi.org/10.1145/3411764.3445717)). Another study managed to reduce over-reliance with designs that make people think before they accept, although people liked those designs less ([Buçinca et al., 2021](https://doi.org/10.1145/3449287)).

The problem looks a little different in data work. When 22 professionals reviewed AI-generated analyses, most began by checking the procedure ("what did the AI do?") and moved on to the data once something looked off. The researchers recommend linking code, explanations and intermediate data so people can move between them, and making clear which parts the AI generated ([Gu et al., 2024](https://doi.org/10.1145/3613904.3642497)).

Human factors research was discussing calibrated trust long before chatbots. Trust is calibrated when it matches what a system can actually do. Too much of it leads to misuse and too little to disuse. Lee and See advise designers to aim for appropriate trust, partly by showing the system's process and intermediate results in a form people can follow ([Lee & See, 2004](https://doi.org/10.1518/hfes.46.1.50_30392)).

I tried to put that advice into an interface, with the Guidelines for Human-AI Interaction as my checklist ([Amershi et al., 2019](https://doi.org/10.1145/3290605.3300233)). Steps stream as they happen, and every number has a cited query behind it. The confidence cue is tied to something you can check, and you can correct an assumption at any time.

## Research

Before designing anything, I looked at how analysts already use AI assistants on real data. I interviewed 8 analysts for 45–60 minutes each. They worked at six organizations in retail, logistics, software and the nonprofit sector. I also watched 3 of them answer a real request from their team with an AI assistant, from start to finish, in sessions of about 90 minutes each (contextual inquiry).

In Dovetail, I tagged 214 highlights from the interviews and sessions and clustered them into 9 themes. I checked each theme against my session notes.

### Common problems

This is how many of the 8 analysts raised each problem:

| Problem | Analysts |
| --- | --- |
| The query was hidden or collapsed | 7 |
| A guess sounded as sure as a fact | 6 |
| Fixing it meant writing the prompt again | 6 |
| They couldn't tell which rows were counted | 5 |
| A long answer arrived all at once, too late to stop | 4 |

The mistakes they had caught in AI answers were mundane. Most often it was the wrong date range, fiscal versus calendar (6 of 8 analysts). Others were gross instead of net revenue (5), test or duplicate rows in a count (4), and a column that doesn't exist (3). The 3 analysts I watched all copied the query into another tool to check it.

> "It's not that it's wrong a lot. It's that when it's wrong, it looks exactly like when it's right." (P4, senior analyst, retail)

**7 of 8 analysts rewrote or re-ran the AI's SQL by hand before sharing a number.** Even so, 5 of 8 had shared a wrong AI-generated number with their team at least once. People often gave up on fixing a mistake through the prompt and wrote the SQL themselves.

## Design principles

I wrote four principles from the findings and matched each one to the Guidelines for Human-AI Interaction (Amershi et al., CHI 2019). The guideline numbers are the ones used in the paper, which lists 18.

| What I heard | Principle | Guideline it applies | What I built |
| --- | --- | --- | --- |
| The query was hidden, and checking it meant copying it somewhere else (7 of 8). | 1. Show the work | G11: Make clear why the system did what it did | Every number cites the query and rows behind it. Steps stream as they happen. |
| Guesses sounded as sure as facts (6 of 8). | 2. Say how sure it is, and why | G2: Make clear how well the system can do what it can do. G10: Scope services when in doubt | A confidence cue names what to check. When a term is ambiguous, the assistant asks before running. |
| Fixing a wrong assumption meant starting over (6 of 8). | 3. Make corrections easy | G9: Support efficient correction | Assumptions and SQL are editable. Re-running keeps the thread and shows what changed. |
| Analysts feared a wrong number reaching a deck (5 of 8 had shared one). | 4. Leave decisions to people | G8: Support efficient dismissal. G17: Provide global controls | Analysts can stop at any time. Nothing reaches the canvas or a report until they add it. The data is read-only. |

## Streaming answers

When a long answer appears all at once, it's too late to stop it. Copilot Canvas streams the answer as a series of typed events, which cover reading the schema, writing the query, running it and writing the answer. Analysts see real progress where most tools show a spinner. They can stop at any point with the Stop button in the answer or with Esc, and anything already finished is kept.

Streaming text is hard for screen readers. The live region announces each step and the finished answer, and leaves out the individual words. With reduced motion turned on, the typing effect switches off and the answer appears a sentence at a time. I checked all of this with VoiceOver and NVDA. The page also holds space for the confidence cue and the chips while text streams, which keeps the words from moving while someone reads them.

![Five states of one answer, from 0.0 to 4.1 seconds: reading the schema, writing the query, running it with a progress bar, writing the answer with placeholders held for chips, and done.](assets/projects/copilot-canvas/streaming-states.webp)

1. **Reading the schema:** 0.0 s
2. **Writing the query:** 0.6 s
3. **Running it:** 1.4 s
4. **Writing the answer:** 2.6 s
5. **Done:** 4.1 s

*One answer in its five states.*

The server and the browser share a single event type for all of this:

```ts
type StreamEvent =
  | { type: 'step'; id: string; label: string; status: 'running' | 'done' }
  | { type: 'sql'; queryId: string; delta: string }
  | { type: 'result'; queryId: string; rowCount: number; excluded: number; ms: number }
  | { type: 'text'; delta: string }
  | { type: 'citation'; n: number; queryId: string; columns: string[] }
  | { type: 'assumption'; id: string; label: string; value: string; editable: boolean }
  | { type: 'confidence'; level: 'verified' | 'check' | 'ask'; reasons: string[] }
  | { type: 'error'; code: ErrorCode; recoverable: boolean; kept: string[] }
  | { type: 'done' };
```

## Confidence cue

No other part of the interface changed as much across the three moderated rounds. The cue began as a percentage and then became a set of levels. In its final form, it names what to check and links straight to it.

### Three versions

![Three versions of the confidence cue: a percentage in Round 1, levels in Round 2, and "Check 1 assumption" with a reason in Round 3: "Last quarter" was read as calendar Q4, but your fiscal Q4 is November to January, with a Change it link.](assets/projects/copilot-canvas/confidence-iterations.webp)

1. **Round 1, a percentage:** 3 of 4 read "87%" as "the number is 87% accurate". None could say what to check, and they checked everything or nothing. I dropped the number and used levels.
2. **Round 2, levels:** These were clearer, but "Medium" didn't say what to do. 2 of 4 ignored it and missed the planted date-range mistake. I made the cue say what to check, with a link.
3. **Round 3, a reason:** 4 of 4 found and fixed the fiscal-quarter mistake. Analysts compared the cue to "a colleague flagging something". This version went into the Maze study.

*The same answer with each version of the cue.*

A language model's own sense of how sure it is isn't reliable enough to show as a number. The level comes from checks that the app can verify:

- **Verified:** The query ran, every column matched the schema, and nothing had to be interpreted.
- **Check N assumptions:** The query ran, but the assistant had to interpret a term (a date range, a definition) or leave rows out. Each one is listed and editable.
- **Ask first:** A term could mean two things, or the data may not hold the answer. The assistant asks a question before it does anything else.

## Editing assumptions

Analysts can edit every assumption the assistant makes. If they click "Last quarter" and choose fiscal Q4, a SQL diff shows exactly which lines change. Those who read SQL can check the diff, and the others can skip it. The re-run stays in the same thread and says what changed from the last answer, which is never overwritten.

Control stays with the analyst. Nothing reaches the canvas or a report until they add it, and the data source is read-only.

![Three steps: an open editor on the "Last quarter" assumption with fiscal Q4 selected, a SQL diff where only the date lines change, and the updated answer marked Verified, with what changed and a choice to replace the chart or keep both.](assets/projects/copilot-canvas/editable-assumptions.webp)

1. **Fix the assumption**
2. **See exactly what changes**
3. **Re-run, compare, then decide**

*In round 1, fixing an assumption meant rewriting the prompt or the SQL. Each assumption now has a control, and the earlier answer stays available.*

## Error handling

Analysts rarely lost trust over a single mistake. They lost it when a failure threw away their work or left them no way forward. I wrote a few rules that apply to every error state. The message says what happened in plain words and never blames the person. Everything that worked is kept, and the most likely fix is the first button.

![Four error states: a failed query that offers to use customers.region, an ambiguous request that asks which "active customers" is meant, a dropped connection that keeps the finished query and offers to resume, and a request to change data that the read-only assistant turns into a draft for review.](assets/projects/copilot-canvas/error-recovery.webp)

1. **Failed query:** The message says what broke and offers the fix.
2. **Ambiguous request:** The assistant asks which meaning is right (G10).
3. **Dropped connection:** Finished steps are kept and the rest resumes.
4. **Outside its limits:** It is clear about what it can't do (G1).

*Four kinds of failure, all handled with the same rules.*

## Building it

I worked out the layouts and states in Figma first. The prototype itself is built in Next.js and TypeScript, because a click-through version can't show streaming, real queries or real errors, and those were what I needed to test.

- The **REST API** is a set of Next.js route handlers. Asking a question streams typed events back. Re-running sends the edited assumptions, and each citation fetches its SQL, rows and timing.
- The **model call** returns structured output with the plan, the SQL, the assumptions, and an answer text that marks each figure with the query it came from. Most of the prompt engineering went into writing and testing that prompt.
- The **query runner** checks the SQL against the schema. It then runs it on a read-only copy of a dataset I generated for Larkhill Outdoor, a made-up outdoor-gear retailer with 6 tables and about 400,000 orders over 3 years.
- **Replay mode** plays back scripted event streams at realistic speed for testing. Every participant saw the same answers, including the planted mistakes.

### Architecture

![Architecture diagram: the browser (Next.js, React, TypeScript) talks to a REST API of route handlers that stream StreamEvents back; the API calls the model for structured output and a read-only query runner. Below: one event type shared from end to end, and a replay mode for testing.](assets/projects/copilot-canvas/architecture.webp)

*How the parts of the prototype connect. A new event type can't reach the interface until it has a design.*

## Moderated testing

I ran three rounds of remote think-aloud sessions, each about 60 minutes long. Every round had 4 new analysts (12 in all) and the same 6 tasks. Two tasks had a mistake planted in the first answer. One used a calendar quarter although the team works with fiscal quarters, and the other counted test orders in a total. I marked a task as correct only if the final number matched the answer key, and for those two that meant catching and fixing the mistake.

### Round 1

Version 1 was ready in April, and analysts got **15 of 24 tasks** right with it. They read "87% confident" as accuracy (3 of 4). Citations sat at the end as footnotes, and no one opened one (4 of 4). Fixing an assumption meant editing SQL, and two analysts gave up. I replaced the percentage with levels, moved citation chips inside the answer, and made the assumption chips editable.

### Round 2

With version 2 in May, the score went up to **19 of 24**. "Medium confidence" didn't say what to check (2 of 4). Text jumped as citations loaded, and people lost their place (3 of 4). The Stop button was hidden in the composer. For the next version, I changed the cue to "Check 1 assumption" with a link to it, and held space for the chips while the answer streams. Stop moved inside the answer, with Esc as a second way.

### Round 3

Analysts completed **23 of 24** tasks correctly with version 3 in late May. All 4 found and fixed the fiscal-quarter mistake, and one missed the test orders counted in a total. They also asked to keep both answers after a re-run. I added the number of excluded rows to every citation and a "Keep both" option, and the design was ready for the Maze study.

## Maze study

To measure the final design against a common pattern, I deployed two versions and tested them in Maze with 60 analysts, 30 per version. The baseline was a plain chat that gives the answer as text and puts the SQL behind a "Show query" toggle. Both used the same 6 tasks and the same replayed answers.

Maze tracks paths by page address, and the prototype is a single page. I worked around this by ending each task with a question that asked for the number, which I scored against the answer key. The System Usability Scale came at the end of each session.

### Main measures

![Maze results: task success 58% for plain chat vs 92% for Copilot Canvas; SUS 61 vs 88 on a 0 to 100 scale; planted mistakes caught 15% vs 82%; and the costs: median time per task 1 min 52 s vs 2 min 06 s, and correct answers redone for no reason 3 of 120 vs 7 of 120.](assets/projects/copilot-canvas/maze-results.webp)

*Copilot Canvas compared with plain chat. It took analysts about 14 extra seconds a task.*

## Results

**Task success rose from 58% to 92%** (104 of 180 tasks and 166 of 180, compared by per-participant scores, Mann–Whitney U, p < .001). The System Usability Scale (SUS) score went from **61 to 88**. The largest difference was in the planted mistakes. **Analysts caught 82% of them**, compared with 15% in plain chat (49 of 60 and 9 of 60).

There were small costs. The median task took 2 min 06 s, up from 1 min 52 s. Analysts also redid 7 of 120 correct answers without needing to, and with plain chat that happened 3 times in 120.

## Future work

Replay mode made the test fair, because everyone saw the same answers. It also made the test tidy. Real model output varies, and live answers would bring up cases that my confidence rules have never met. My plan is to pilot the tool with one analytics team on their own warehouse and measure how often a wrong number gets shared.

I'd also watch the needless re-checks. If a cue makes people doubt correct answers, their trust still doesn't match what the system can do.

## References

- Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P. N., Inkpen, K., Teevan, J., Kikin-Gil, R., & Horvitz, E. (2019). Guidelines for human-AI interaction. In *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems* (pp. 1–13). [doi.org/10.1145/3290605.3300233](https://doi.org/10.1145/3290605.3300233)
- Bansal, G., Wu, T., Zhou, J., Fok, R., Nushi, B., Kamar, E., Ribeiro, M. T., & Weld, D. (2021). Does the whole exceed its parts? The effect of AI explanations on complementary team performance. In *Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems* (pp. 1–16). [doi.org/10.1145/3411764.3445717](https://doi.org/10.1145/3411764.3445717)
- Buçinca, Z., Malaya, M. B., & Gajos, K. Z. (2021). To trust or to think: Cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making. *Proceedings of the ACM on Human-Computer Interaction*, *5*(CSCW1), 1–21. [doi.org/10.1145/3449287](https://doi.org/10.1145/3449287)
- Dell'Acqua, F., McFowland, E., III, Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2023). *Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality* (Working Paper No. 24-013). Harvard Business School. [mitsloan.mit.edu (PDF)](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)
- Gu, K., Shang, R., Althoff, T., Wang, C., & Drucker, S. M. (2024). How do analysts understand and verify AI-assisted data analyses? In *Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems* (pp. 1–22). [doi.org/10.1145/3613904.3642497](https://doi.org/10.1145/3613904.3642497)
- Lee, J. D., & See, K. A. (2004). Trust in automation: Designing for appropriate reliance. *Human Factors*, *46*(1), 50–80. [doi.org/10.1518/hfes.46.1.50_30392](https://doi.org/10.1518/hfes.46.1.50_30392)
