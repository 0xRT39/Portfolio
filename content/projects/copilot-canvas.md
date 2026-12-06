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

*One answer in Copilot Canvas: steps you can follow, numbers that cite their query, a confidence cue with a reason, and assumptions you can edit.*

## The problem

An assistant that writes SQL is useful right up until it's confidently wrong. Ask for "last quarter" and it may read a calendar quarter when the business uses fiscal quarters. The number that comes back looks clean and plausible. If the analyst can't see that choice, the wrong number ends up in a deck.

So the goal wasn't to make analysts trust the assistant more. It was **calibrated trust**: accept right answers quickly, and catch the wrong ones.

## Research: where trust breaks

Before designing anything, I looked at how analysts already use AI assistants on real data:

- **Interviews (8 analysts, 45–60 minutes each).** They worked at six companies in retail, logistics, software and a nonprofit, and had all used an AI assistant on real data.
- **Observed work sessions (3, about 90 minutes each).** In a contextual inquiry, I watched analysts answer a real request from their team with an AI assistant, from start to finish.
- **Synthesis.** I tagged 214 highlights in Dovetail, clustered them into 9 themes, and checked each theme against the session notes.

![Research overview: three method cards (8 interviews, 3 observed sessions, 214 highlights), headline findings (7 of 8 re-ran the AI's SQL by hand, 5 of 8 had shared a wrong AI number, 3 of 3 copied the query to check it), a bar chart of what made wrong answers hard to catch, and a quote: "It's not that it's wrong a lot. It's that when it's wrong, it looks exactly like when it's right."](assets/projects/copilot-canvas/research-overview.webp)

*What made a wrong answer hard to catch. Most of it was about what the interface hid, not about the model.*

What stood out:

- **7 of 8 analysts rewrote or re-ran the AI's SQL by hand before sharing a number**, and 5 of 8 had shared a wrong AI-generated number with their team at least once.
- Wrong answers were hard to catch because **the query was hidden (7 of 8)** and **a guess sounded as sure as a fact (6 of 8)**.
- **Fixing a mistake meant writing the prompt again (6 of 8)**, so people often gave up and wrote the SQL themselves.
- The mistakes they had caught were mundane: a fiscal-versus-calendar date range, gross instead of net revenue, test orders counted in a total.

## Design principles

I turned the findings into four principles. Each one applies a guideline from the Guidelines for Human-AI Interaction (Amershi et al., CHI 2019).

![A table linking each finding to a principle, a guideline and a feature: show the work (G11), say how sure and why (G2, G10), correct don't restart (G9), and people decide while the assistant suggests (G8, G17).](assets/projects/copilot-canvas/design-principles.webp)

*Four principles, each traced to what analysts said and to a published guideline.*

## Streaming you can follow, and stop

A long answer that appears all at once is too late to stop. Copilot Canvas streams the answer as a series of typed events: reading the schema, writing the query, running it, writing the answer. The interface shows real progress, not a spinner. You can stop at any point with the Stop button in the answer or with Esc, and anything already finished is kept.

Streaming text is hard for screen readers, so the live region announces each step and the finished answer, instead of every word. I checked this with VoiceOver and NVDA. Space for the confidence cue and the chips is held while the text streams, so the words never move under the reader's eyes.

![Five states of one answer, from 0.0 to 4.1 seconds: reading the schema, writing the query, running it with a progress bar, writing the answer with placeholders held for chips, and done. Below them, the TypeScript StreamEvent type and four accessibility notes.](assets/projects/copilot-canvas/streaming-states.webp)

*One answer, five states. The same event type drives the server and the interface.*

## Confidence that gives a reason

The confidence cue changed more than anything else across the three moderated rounds. Version 1 showed a percentage ("87% confident"). Three of four analysts read that as "the number is 87% accurate", and nobody could say what to check. Version 2 used levels; "Medium" was clearer but still didn't say what to do. Version 3 names what to check, such as "Check 1 assumption", and links straight to it.

The level comes from checks the app can verify. Did the query run? Did every column match the schema? Did the assistant have to interpret a term or leave rows out? A language model's sense of how sure it is isn't reliable enough to show as a number. When a term could mean two things, the assistant asks before it runs anything.

![Three versions of the confidence cue: a percentage in Round 1, levels in Round 2, and "Check 1 assumption" with a reason in Round 3, each with what we saw and what changed. Below, the three levels in version 3: Verified, Check N assumptions, and Ask first.](assets/projects/copilot-canvas/confidence-iterations.webp)

*From a score to a reason. By Round 3, all four analysts found and fixed the planted fiscal-quarter mistake.*

## Correct it, don't start over

Every assumption the assistant makes is an editable AI suggestion. Click "Last quarter", choose fiscal Q4, and the SQL diff shows exactly which lines change. Analysts who read SQL can check the change; others don't have to. The re-run keeps the thread, says what changed from the last answer, and never overwrites it.

The analyst stays in control. Nothing reaches the canvas or a report until they add it, and the data source is read-only.

![Three steps: an open editor on the "Last quarter" assumption with fiscal Q4 selected, a SQL diff where only the date lines change, and the updated answer marked Verified, with what changed and a choice to replace the chart or keep both.](assets/projects/copilot-canvas/editable-assumptions.webp)

*Fix the assumption, see the change, then decide. The earlier answer is never lost.*

## When something goes wrong

In the research, analysts rarely lost trust over a single mistake. They lost it when a failure threw away their work or left them no way forward. Every error state follows the same rules: say what happened in plain words, keep everything that worked, offer the most likely fix as the first button, and never blame the person.

![Four error states: a failed query that offers to use customers.region, an ambiguous request that asks which "active customers" is meant, a dropped connection that keeps the finished query and offers to resume, and a request to change data that the read-only assistant turns into a draft for review.](assets/projects/copilot-canvas/error-recovery.webp)

*Four failures, one pattern: explain, keep the work, offer the next step.*

## Built in code

I built the prototype in Next.js and TypeScript instead of Figma alone, because the things I needed to test (streaming, real queries, real errors) are exactly what a click-through prototype can't fake. Figma was where I worked out the layouts and states first.

- The **REST API** is a set of Next.js route handlers. Asking a question streams typed events back. Re-running sends the edited assumptions, and each citation fetches its SQL, rows and timing.
- The **model call** returns structured output: the plan, the SQL, the assumptions, and answer text that marks each figure with the query it came from. Writing and testing that prompt was most of the prompt engineering.
- The **query runner** checks the SQL against the schema, then runs it on a read-only copy of a made-up dataset: Larkhill Outdoor, a fictional outdoor-gear retailer with about 400,000 orders.
- **Replay mode** for testing plays back scripted event streams at realistic speed. Every participant saw the same answers, including the planted mistakes.

![Architecture diagram: the browser (Next.js, React, TypeScript) talks to a REST API of route handlers that stream StreamEvents back; the API calls the model for structured output and a read-only query runner. Below: one event type shared from end to end, and a replay mode for testing.](assets/projects/copilot-canvas/architecture.webp)

*How the prototype works. A new event type can't reach the interface without a design for it.*

## Testing: three moderated rounds

I ran three rounds of remote, think-aloud sessions, each about 60 minutes with 4 new analysts (12 in all), on the same 6 tasks. Two tasks had a mistake planted in the first answer: a calendar quarter where the team uses fiscal quarters, and test orders counted in a total. A task counted as correct only if the final number matched the answer key, which for those two meant catching and fixing the mistake.

![Three round cards: Round 1, 15 of 24 tasks correct; Round 2, 19 of 24; Round 3, 23 of 24. Each lists what we saw and what changed, from the percentage being misread to citations nobody opened, jumping text and a hidden Stop button.](assets/projects/copilot-canvas/testing-rounds.webp)

*Each round fixed what the last one found. Correct tasks rose from 15 of 24 to 23 of 24.*

## Results: an unmoderated Maze study

To measure the final design against a common pattern, I deployed two versions and tested them in Maze with 60 analysts, 30 per version. The baseline was a plain chat: the answer as text, with the SQL behind a "Show query" toggle. Both used the same 6 tasks and the same replayed answers. Maze tracks paths by page address and the prototype is a single page, so each task ended with a question asking for the number, which I scored against the answer key.

![Maze results: task success 58% for plain chat vs 92% for Copilot Canvas; SUS 61 vs 88 on a 0 to 100 scale; planted mistakes caught 15% vs 82%; and the costs: median time per task 1 min 52 s vs 2 min 06 s, and correct answers redone for no reason 3 of 120 vs 7 of 120.](assets/projects/copilot-canvas/maze-results.webp)

*More right answers and far more caught mistakes, for about 14 extra seconds a task.*

## Results

- **Task success rose from 58% to 92%** (104 of 180 tasks vs 166 of 180; per-participant scores, Mann–Whitney U, p < .001).
- **The System Usability Scale (SUS) score rose from 61 to 88.**
- **Analysts caught 82% of the planted mistakes, against 15% with plain chat** (49 of 60 vs 9 of 60).
- It cost a little time: the median task took 2 min 06 s instead of 1 min 52 s.
- Analysts also redid a few more correct answers than they needed to: 7 of 120, against 3 of 120.

## Reflection

Replay mode made the test fair, because everyone saw the same answers, but it also made it tidy. Real model output varies, and live answers would hit cases my confidence rules never met. The next step would be a pilot with one analytics team on their own warehouse, measuring how often a wrong number gets shared, not just whether it gets caught in a test. I'd also watch the needless re-checks: a cue that makes people doubt correct answers is its own kind of miscalibration. The lesson I'll keep is that trust isn't something to raise. It's something to make accurate.
