---
title: Copilot Canvas
subtitle: Conversational AI Assistant Interface
summary: Next.js prototype of an LLM assistant for data analysts, built around trust and human-in-the-loop control.
start: 2026-03
end: 2026-06
order: 3
tags: [AI, UX engineering, UX research]
skills: User research | UX research | User interviews | Contextual inquiry | Affinity mapping | Think-aloud testing | Usability testing (moderated and unmoderated) | System Usability Scale (SUS) | Human-Computer Interaction (HCI) | Interaction design (IxD) | UX writing | Data visualization | Low- and high-fidelity prototyping | JavaScript (ES6+) | TypeScript | React | Next.js | REST APIs | Rapid prototyping in code | WAI-ARIA | Screen readers (VoiceOver, NVDA, JAWS) | Generative AI (GenAI) UX | Conversational UI | Human-AI interaction | Explainable AI (XAI) | Human-in-the-loop (HITL) | Prompt engineering | Figma (Dev Mode, variables, Auto Layout) | Dovetail | Maze | VS Code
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

Analysts have started asking AI assistants for numbers: write the SQL, run it, sum it up in a sentence. Getting an answer is easy. Knowing whether to trust it is the hard part. Copilot Canvas is my prototype of an AI assistant for data analysts, which I designed and coded in Next.js and TypeScript. It lets analysts follow how each answer was made, see what it assumed, and fix a wrong assumption without starting over. Over four months I researched where trust breaks, built the interface against a REST API, and tested it in three moderated rounds and an unmoderated Maze study.

| Role | When | Tools |
| --- | --- | --- |
| Designer and front-end developer | Mar–Jun 2026 | Figma, VS Code, Next.js, TypeScript, Dovetail, Maze |

![The Copilot Canvas interface: a sidebar with the data source, a thread where the assistant answers which region lost the most repeat customers, and a canvas with a bar chart and the SQL behind it. Five numbered markers point to the streamed steps, a citation, the "Check 1 assumption" cue, the editable assumptions and the source on the canvas.](assets/projects/copilot-canvas/assistant-overview.webp)

1. **Steps you can follow:** The answer streams step by step, and you can stop it at any point.
2. **Every number cites a query:** Each figure links to the query and rows that produced it.
3. **Confidence with a reason:** It says what to check, not a score.
4. **Assumptions you can edit:** Change one and run it again; the thread stays.
5. **Canvas:** The chart and its source sit side by side. Nothing lands here unless you add it.

*One answer in Copilot Canvas. The numbers match the markers in the picture.*

## The problem

An assistant that writes SQL is useful right up until it's confidently wrong. Ask for "last quarter" and it may read a calendar quarter when the business uses fiscal quarters. The number that comes back looks clean and plausible. If the analyst can't see that choice, the wrong number ends up in a deck.

So the goal wasn't to make analysts trust the assistant more. It was **calibrated trust**: accept right answers quickly, and catch the wrong ones.

## The research behind it

In 2023, researchers ran a field experiment with 758 consultants at Boston Consulting Group. On tasks that GPT-4 handled well, consultants with AI access finished more of them, faster, and their work was graded higher. Another group got a task designed to sit just outside what the model could do: a business case whose spreadsheet looked complete, while the interview notes held the details that changed the answer. About 84% of the consultants working without AI reached the right recommendation, against 60% to 70% in the two groups using GPT-4 ([Dell'Acqua et al., 2023](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)). The authors call this the jagged technological frontier. Tasks that look equally hard to people can fall on opposite sides of what AI does well, and even experienced professionals can't always see where the line falls.

The obvious remedy, explaining the AI's answer, doesn't reliably help. In experiments with about 1,600 people, explanations did not make human–AI teams more accurate than simply showing the AI's confidence. They did make people more likely to accept the AI's recommendation, whether it was right or wrong ([Bansal et al., 2021](https://doi.org/10.1145/3411764.3445717)). In another study, what reduced over-reliance were designs that make people think before they accept, although people liked those designs less ([Buçinca et al., 2021](https://doi.org/10.1145/3449287)).

Data work has its own version of the problem. When 22 professionals reviewed AI-generated analyses, most began by checking the procedure ("what did the AI do?") and switched to checking the data once something looked off. The researchers recommend linking code, explanations and intermediate data so people can move between them, and making clear which parts the AI generated ([Gu et al., 2024](https://doi.org/10.1145/3613904.3642497)).

Human factors research named the goal long before chatbots: calibrated trust, where trust matches what a system can actually do. Too much trust leads to misuse and too little to disuse, and the advice is to design for appropriate trust, not more of it, partly by showing the system's process and intermediate results in a form people can follow ([Lee & See, 2004](https://doi.org/10.1518/hfes.46.1.50_30392)). Copilot Canvas turns that into an interface, with the Guidelines for Human-AI Interaction as its checklist ([Amershi et al., 2019](https://doi.org/10.1145/3290605.3300233)): steps that stream as they happen, a cited query behind every number, a confidence cue tied to something you can check, and assumptions you can correct without starting over.

## Research: where trust breaks

Before designing anything, I looked at how analysts already use AI assistants on real data:

- **Interviews (8 analysts, 45–60 minutes each).** They worked at six companies in retail, logistics, software and a nonprofit, and had all used an AI assistant on real data.
- **Observed work sessions (3, about 90 minutes each).** In a contextual inquiry, I watched analysts answer a real request from their team with an AI assistant, from start to finish.
- **Synthesis.** I tagged 214 highlights in Dovetail, clustered them into 9 themes, and checked each theme against the session notes.

### What made a wrong answer hard to catch

The number of analysts, of 8, who raised each problem:

| Problem | Analysts |
| --- | --- |
| The query was hidden or collapsed | 7 |
| A guess sounded as sure as a fact | 6 |
| Fixing it meant writing the prompt again | 6 |
| Couldn't tell which rows were counted | 5 |
| A long answer arrived all at once, too late to stop | 4 |

The mistakes they had caught in AI answers: a wrong date range, fiscal versus calendar (6 of 8 analysts), gross instead of net revenue (5), test or duplicate rows counted (4), and a column that doesn't exist (3). All 3 analysts I watched copied the query into another tool to check it.

> "It's not that it's wrong a lot. It's that when it's wrong, it looks exactly like when it's right." (P4, senior analyst, retail)

What stood out:

- **7 of 8 analysts rewrote or re-ran the AI's SQL by hand before sharing a number**, and 5 of 8 had shared a wrong AI-generated number with their team at least once.
- Wrong answers were hard to catch because **the query was hidden (7 of 8)** and **a guess sounded as sure as a fact (6 of 8)**.
- **Fixing a mistake meant writing the prompt again (6 of 8)**, so people often gave up and wrote the SQL themselves.
- The mistakes they had caught were mundane: a fiscal-versus-calendar date range, gross instead of net revenue, test orders counted in a total.

## Design principles

I turned the findings into four principles. Each one applies a guideline from the Guidelines for Human-AI Interaction (Amershi et al., CHI 2019).

| What I heard | Principle | Guideline it applies | What I built |
| --- | --- | --- | --- |
| The query was hidden, so checking meant copying it somewhere else (7 of 8). | 1. Show the work | G11: Make clear why the system did what it did | Every number cites the query and rows behind it. Steps stream as they happen. |
| Guesses sounded as sure as facts (6 of 8). | 2. Say how sure, and why | G2: Make clear how well the system can do what it can do. G10: Scope services when in doubt | A confidence cue that names what to check. When a term is ambiguous, it asks before running. |
| Fixing a wrong assumption meant starting over (6 of 8). | 3. Correct, don't restart | G9: Support efficient correction | Assumptions and SQL are editable. Re-running keeps the thread and shows what changed. |
| Analysts feared a wrong number reaching a deck (5 of 8 had shared one). | 4. People decide; it suggests | G8: Support efficient dismissal. G17: Provide global controls | Stop at any time. Nothing reaches the canvas or a report until you add it. The data is read-only. |

The goal was calibrated trust: help analysts accept right answers quickly and catch wrong ones. (Guideline numbers as in Amershi et al., which lists 18.)

## Streaming you can follow, and stop

A long answer that appears all at once is too late to stop. Copilot Canvas streams the answer as a series of typed events: reading the schema, writing the query, running it, writing the answer. The interface shows real progress, not a spinner. You can stop at any point with the Stop button in the answer or with Esc, and anything already finished is kept.

Streaming text is hard for screen readers, so the live region announces each step and the finished answer, instead of every word. With reduced motion turned on, the typing effect switches off and the answer appears a sentence at a time. I checked this with VoiceOver and NVDA. Space for the confidence cue and the chips is held while the text streams, so the words never move under the reader's eyes.

![Five states of one answer, from 0.0 to 4.1 seconds: reading the schema, writing the query, running it with a progress bar, writing the answer with placeholders held for chips, and done.](assets/projects/copilot-canvas/streaming-states.webp)

1. **Reading the schema:** 0.0 s
2. **Writing the query:** 0.6 s
3. **Running it:** 1.4 s
4. **Writing the answer:** 2.6 s
5. **Done:** 4.1 s

*One answer, five states.*

One event type drives all of it, shared by the server and the browser:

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

## Confidence that gives a reason

The confidence cue changed more than anything else across the three moderated rounds. It went from a percentage, to levels, to a cue that names what to check and links straight to it.

### From a score to a reason

![Three versions of the confidence cue: a percentage in Round 1, levels in Round 2, and "Check 1 assumption" with a reason in Round 3: "Last quarter" was read as calendar Q4, but your fiscal Q4 is November to January, with a Change it link.](assets/projects/copilot-canvas/confidence-iterations.webp)

1. **Round 1, a percentage:** 3 of 4 read "87%" as "the number is 87% accurate". None could say what to check, so they checked everything or nothing. I dropped the number and used levels.
2. **Round 2, levels:** Clearer, but "Medium" didn't say what to do. 2 of 4 ignored it and missed the planted date-range mistake. So the cue now says what to check, and links to it.
3. **Round 3, a reason you can act on:** 4 of 4 found and fixed the fiscal-quarter mistake. Analysts called it "a colleague flagging something", not a score. This version went into the Maze study.

*The same answer with each version of the cue.*

The level comes from checks the app can verify, because a language model's own sense of how sure it is isn't reliable enough to show as a number:

- **Verified:** the query ran, every column matched the schema, and nothing had to be interpreted.
- **Check N assumptions:** it ran, but it had to interpret a term (a date range, a definition) or leave rows out. Each one is listed and editable.
- **Ask first:** a term could mean two things, or the data may not hold the answer. It asks a question instead of guessing.

## Correct it, don't start over

Every assumption the assistant makes is an editable AI suggestion. Click "Last quarter", choose fiscal Q4, and the SQL diff shows exactly which lines change. Analysts who read SQL can check the change; others don't have to. The re-run keeps the thread, says what changed from the last answer, and never overwrites it.

The analyst stays in control. Nothing reaches the canvas or a report until they add it, and the data source is read-only.

![Three steps: an open editor on the "Last quarter" assumption with fiscal Q4 selected, a SQL diff where only the date lines change, and the updated answer marked Verified, with what changed and a choice to replace the chart or keep both.](assets/projects/copilot-canvas/editable-assumptions.webp)

1. **Fix the assumption**
2. **See exactly what changes**
3. **Re-run, compare, then decide**

*In Round 1, fixing an assumption meant rewriting the prompt or the SQL. Now every assumption is a control, and the earlier answer is never lost.*

## When something goes wrong, keep the work

In the research, analysts rarely lost trust over a single mistake. They lost it when a failure threw away their work or left them no way forward. Every error state follows the same rules: say what happened in plain words, keep everything that worked, offer the most likely fix as the first button, and never blame the person.

![Four error states: a failed query that offers to use customers.region, an ambiguous request that asks which "active customers" is meant, a dropped connection that keeps the finished query and offers to resume, and a request to change data that the read-only assistant turns into a draft for review.](assets/projects/copilot-canvas/error-recovery.webp)

1. **The query failed:** Say what broke, and offer the fix.
2. **The request is ambiguous:** Ask, don't guess (G10).
3. **The connection dropped:** Keep what finished, resume the rest.
4. **It's outside what it can do:** Be clear about limits (G1).

*Four failures, one pattern: explain, keep the work, offer the next step.*

## Built in code

I built the prototype in Next.js and TypeScript instead of Figma alone, because the things I needed to test (streaming, real queries, real errors) are exactly what a click-through prototype can't fake. Figma was where I worked out the layouts and states first.

- The **REST API** is a set of Next.js route handlers. Asking a question streams typed events back. Re-running sends the edited assumptions, and each citation fetches its SQL, rows and timing.
- The **model call** returns structured output: the plan, the SQL, the assumptions, and answer text that marks each figure with the query it came from. Writing and testing that prompt was most of the prompt engineering.
- The **query runner** checks the SQL against the schema, then runs it on a read-only copy of a dataset I generated for this project: Larkhill Outdoor, a made-up outdoor-gear retailer with 6 tables and about 400,000 orders over 3 years.
- **Replay mode** for testing plays back scripted event streams at realistic speed. Every participant saw the same answers, including the planted mistakes.

### How the prototype works

![Architecture diagram: the browser (Next.js, React, TypeScript) talks to a REST API of route handlers that stream StreamEvents back; the API calls the model for structured output and a read-only query runner. Below: one event type shared from end to end, and a replay mode for testing.](assets/projects/copilot-canvas/architecture.webp)

*A new event type can't reach the interface without a design for it.*

## Testing: three moderated rounds

I ran three rounds of remote, think-aloud sessions, each about 60 minutes with 4 new analysts (12 in all), on the same 6 tasks. Two tasks had a mistake planted in the first answer: a calendar quarter where the team uses fiscal quarters, and test orders counted in a total. A task counted as correct only if the final number matched the answer key, which for those two meant catching and fixing the mistake.

### Round 1: 15 of 24 tasks done correctly

Version 1, April, 4 analysts.

- **What we saw:** analysts read "87% confident" as accuracy (3 of 4). Citations sat at the end as footnotes, and no one opened one (4 of 4). Fixing an assumption meant editing SQL, so two analysts gave up.
- **What changed:** levels instead of a percentage, citation chips inside the answer, and assumption chips you can edit.

### Round 2: 19 of 24

Version 2, May, 4 analysts.

- **What we saw:** "Medium confidence" didn't say what to check (2 of 4). Text jumped as citations loaded, and people lost their place (3 of 4). Stop was hidden in the composer.
- **What changed:** "Check 1 assumption", with a link to it; space held for the chips while the answer streams; Stop inside the answer, plus Esc.

### Round 3: 23 of 24

Version 3, late May, 4 analysts.

- **What we saw:** all 4 found and fixed the fiscal-quarter mistake. One analyst missed test orders counted in a total. Analysts asked to keep both answers after a re-run.
- **What changed:** excluded rows counted in every citation, and "Keep both" after a re-run. The design was then ready for the Maze study.

## Results: an unmoderated Maze study

To measure the final design against a common pattern, I deployed two versions and tested them in Maze with 60 analysts, 30 per version. The baseline was a plain chat: the answer as text, with the SQL behind a "Show query" toggle. Both used the same 6 tasks and the same replayed answers. Maze tracks paths by page address and the prototype is a single page, so each task ended with a question asking for the number, which I scored against the answer key. Each session ended with the System Usability Scale.

### More right answers, and more caught mistakes

![Maze results: task success 58% for plain chat vs 92% for Copilot Canvas; SUS 61 vs 88 on a 0 to 100 scale; planted mistakes caught 15% vs 82%; and the costs: median time per task 1 min 52 s vs 2 min 06 s, and correct answers redone for no reason 3 of 120 vs 7 of 120.](assets/projects/copilot-canvas/maze-results.webp)

*The cost was about 14 extra seconds a task.*

## Results

- **Task success rose from 58% to 92%** (104 of 180 tasks vs 166 of 180; per-participant scores, Mann–Whitney U, p < .001).
- **The System Usability Scale (SUS) score rose from 61 to 88.**
- **Analysts caught 82% of the planted mistakes, against 15% with plain chat** (49 of 60 vs 9 of 60).
- It cost a little time: the median task took 2 min 06 s instead of 1 min 52 s.
- Analysts also redid a few more correct answers than they needed to: 7 of 120, against 3 of 120.

## Reflection

Replay mode made the test fair, because everyone saw the same answers, but it also made it tidy. Real model output varies, and live answers would hit cases my confidence rules never met. The next step would be a pilot with one analytics team on their own warehouse, measuring how often a wrong number gets shared, not just whether it gets caught in a test. I'd also watch the needless re-checks: a cue that makes people doubt correct answers is its own kind of miscalibration. The lesson I'll keep is that trust isn't something to raise. It's something to make accurate.

## References

- Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P. N., Inkpen, K., Teevan, J., Kikin-Gil, R., & Horvitz, E. (2019). Guidelines for human-AI interaction. In *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems* (pp. 1–13). [doi.org/10.1145/3290605.3300233](https://doi.org/10.1145/3290605.3300233)
- Bansal, G., Wu, T., Zhou, J., Fok, R., Nushi, B., Kamar, E., Ribeiro, M. T., & Weld, D. (2021). Does the whole exceed its parts? The effect of AI explanations on complementary team performance. In *Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems* (pp. 1–16). [doi.org/10.1145/3411764.3445717](https://doi.org/10.1145/3411764.3445717)
- Buçinca, Z., Malaya, M. B., & Gajos, K. Z. (2021). To trust or to think: Cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making. *Proceedings of the ACM on Human-Computer Interaction*, *5*(CSCW1), 1–21. [doi.org/10.1145/3449287](https://doi.org/10.1145/3449287)
- Dell'Acqua, F., McFowland, E., III, Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2023). *Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality* (Working Paper No. 24-013). Harvard Business School. [mitsloan.mit.edu (PDF)](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)
- Gu, K., Shang, R., Althoff, T., Wang, C., & Drucker, S. M. (2024). How do analysts understand and verify AI-assisted data analyses? In *Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems* (pp. 1–22). [doi.org/10.1145/3613904.3642497](https://doi.org/10.1145/3613904.3642497)
- Lee, J. D., & See, K. A. (2004). Trust in automation: Designing for appropriate reliance. *Human Factors*, *46*(1), 50–80. [doi.org/10.1518/hfes.46.1.50_30392](https://doi.org/10.1518/hfes.46.1.50_30392)
