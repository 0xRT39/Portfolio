---
title: Token Lint
subtitle: Figma Plugin for Design QA
summary: Figma plugin that flags contrast failures and off-system styles before designer-developer handoff.
start: 2026-01
end: 2026-02
order: 5
tags: [UX engineering, Accessibility]
skills: Design QA | Design tokens | Designer-developer handoff | JavaScript (ES6+) | TypeScript | Figma Plugin API | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Figma (Dev Mode, variables, Auto Layout) | npm | Stark | VS Code
---

## The research behind it

Low-contrast text is the most common accessibility failure on the web. WebAIM's 2025 scan of the top million home pages found it on 79.1% of them, more than any other failure, with nearly 30 instances on an average page ([WebAIM, 2025](https://webaim.org/projects/million/2025)). It's also one of the few failures that's decided before anyone writes code. Someone picks a grey in a design file, a developer copies the hex value, and the failure ships. By the time an automated checker sees the live page, fixing it means a ticket, a design change and another release.

Handoff is where that kind of slip hides. A 2025 review of 45 studies of designer–developer collaboration, read alongside practitioner forums and 157 GitHub issues, found inefficient handoff among the complaints practitioners raised most often. Designers tend to hand over visual artifacts while developers work from text, details get lost on the way, and developers sometimes change a design after handoff without checking back ([Zhang et al., 2025](https://doi.org/10.1145/3711105)). A color that isn't tied to a token is exactly that kind of detail. Nothing in a screenshot tells you the grey was meant to be `text.secondary`.

Software teams met a similar problem long ago and answered it with linters. When researchers interviewed the people who maintain the lint setups of popular open-source JavaScript projects, preventing errors was the main reason they used one, and every one of them mentioned consistency. Others said the linter made code review faster, ended arguments about style and helped newcomers learn the codebase. Most set their rules to fail outright rather than warn, because warnings get ignored ([Tómasdóttir et al., 2017](https://doi.org/10.1109/ASE.2017.8115668)). Token Lint brings that model to design files: check before handoff, point to the exact layer, and offer the fix.

The timing helps. In October 2025, the W3C Design Tokens Community Group published the first stable version of its format for design tokens, a shared way for tools to exchange colors, type and spacing ([Design Tokens Community Group, 2025](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)). Once tokens have an agreed shape, "is this value a token?" is a question a plugin can answer.

## What I did

- Developed in TypeScript on the Figma Plugin API to detect WCAG contrast failures, detached components, and hard-coded values not mapped to design tokens; **adopted by 300+ designers and cut design QA time per file by 50%**.

## References

- Design Tokens Community Group. (2025, October 28). *Design Tokens specification reaches first stable version*. W3C Community Group. [w3.org/community/design-tokens](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- Tómasdóttir, K. F., Aniche, M., & van Deursen, A. (2017). Why and how JavaScript developers use linters. In *Proceedings of the 32nd IEEE/ACM International Conference on Automated Software Engineering (ASE)* (pp. 578–589). [doi.org/10.1109/ASE.2017.8115668](https://doi.org/10.1109/ASE.2017.8115668)
- WebAIM. (2025, March 31). *The WebAIM Million: The 2025 report on the accessibility of the top 1,000,000 home pages*. [webaim.org/projects/million/2025](https://webaim.org/projects/million/2025)
- Zhang, S., Zhang, T., Cheng, J., & Zhou, S. (2025). Who is to blame: A comprehensive review of challenges and opportunities in designer-developer collaboration. *Proceedings of the ACM on Human-Computer Interaction*, *9*(2), 1–32. [doi.org/10.1145/3711105](https://doi.org/10.1145/3711105)
