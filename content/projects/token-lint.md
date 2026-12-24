---
title: Token Lint
subtitle: Figma Plugin for Design QA
summary: Token Lint is a Figma plugin that finds contrast failures and off-system styles in a design file before it goes to developers.
start: 2026-01
end: 2026-02
order: 5
tags: [UX engineering, Accessibility]
skills: Design QA | Design tokens | Designer-developer handoff | JavaScript (ES6+) | TypeScript | Figma Plugin API | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Figma (Dev Mode, variables, Auto Layout) | npm | Stark | VS Code
---

## Why contrast fails

Text that is too light to read is the most common accessibility failure on the web. When WebAIM scanned the top million home pages in 2025, it found low contrast on 79.1% of them, with nearly 30 instances on an average page ([WebAIM, 2025](https://webaim.org/projects/million/2025)). It is also one of the few failures that are decided before anyone writes code. Someone picks a gray in a design file, a developer copies the hex value, and the failure ships. Once an automated checker finds it on the live page, fixing it takes a ticket, a design change and another release.

These slips often go unnoticed at handoff. A 2025 review of 45 studies on how designers and developers work together, read alongside practitioner forums and 157 GitHub issues, found inefficient handoff among the complaints practitioners raised most often. Designers tend to hand over visual artifacts, developers work from text, and details get lost between the two. Sometimes developers also change a design after handoff without checking back ([Zhang et al., 2025](https://doi.org/10.1145/3711105)). A color that isn't tied to a token is easy to lose in this way. From a screenshot, a developer can't tell that a gray was meant to be `text.secondary`.

Software teams have dealt with a similar problem by using linters. In interviews, the people who maintain the lint setups of popular open-source JavaScript projects gave preventing errors as their main reason for using one, and every one of them mentioned consistency. Some added that a linter made code review faster, ended arguments about style and helped newcomers learn the codebase. Most had set their rules to fail outright, because warnings get ignored ([Tómasdóttir et al., 2017](https://doi.org/10.1109/ASE.2017.8115668)). Token Lint does the same job for design files. It checks a file before handoff, points to the exact layer with the problem, and offers a fix.

This was also a good moment to build it. In October 2025, the W3C Design Tokens Community Group published the first stable version of its format for design tokens ([Design Tokens Community Group, 2025](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)). It gives tools a shared way to exchange colors, type and spacing, and it means a plugin can check whether a value is a token.

## What I built

Token Lint is written in TypeScript on the Figma Plugin API. It detects WCAG contrast failures, detached components, and hard-coded values that aren't mapped to design tokens. **More than 300 designers have adopted it, and it cut design QA time per file by 50%**.

## References

- Design Tokens Community Group. (2025, October 28). *Design Tokens specification reaches first stable version*. W3C Community Group. [w3.org/community/design-tokens](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- Tómasdóttir, K. F., Aniche, M., & van Deursen, A. (2017). Why and how JavaScript developers use linters. In *Proceedings of the 32nd IEEE/ACM International Conference on Automated Software Engineering (ASE)* (pp. 578–589). [doi.org/10.1109/ASE.2017.8115668](https://doi.org/10.1109/ASE.2017.8115668)
- WebAIM. (2025, March 31). *The WebAIM Million: The 2025 report on the accessibility of the top 1,000,000 home pages*. [webaim.org/projects/million/2025](https://webaim.org/projects/million/2025)
- Zhang, S., Zhang, T., Cheng, J., & Zhou, S. (2025). Who is to blame: A comprehensive review of challenges and opportunities in designer-developer collaboration. *Proceedings of the ACM on Human-Computer Interaction*, *9*(2), 1–32. [doi.org/10.1145/3711105](https://doi.org/10.1145/3711105)
