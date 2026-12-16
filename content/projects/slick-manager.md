---
title: Slick Manager
subtitle: B2B Restaurant Operations Platform
summary: End-to-end B2B web app for restaurant managers spanning customer relationship management (CRM), kitchen order ticket (KOT), point of sale (POS), and an AI-driven waste-forecasting module.
start: 2022-07
end: 2023-04
order: 12
tags: [Product design, AI]
skills: Card sorting | Tree testing | System Usability Scale (SUS) | End-to-end product design | Information Architecture (IA) | Data visualization | Explainable AI (XAI) | Human-in-the-loop (HITL) | Optimal Workshop
---

## The research behind it

Kitchens throw away a lot of food. The UN Environment Programme estimates that 1.05 billion tonnes of food were wasted in 2022, close to a fifth of all the food available to consumers, and that the food service sector accounted for 290 million tonnes of it ([United Nations Environment Programme, 2024](https://wedocs.unep.org/bitstream/handle/20.500.11822/45275/Food-Waste-Index-2024-key-messages.pdf?sequence=4)). Better demand forecasts are one of the few levers a restaurant manager actually controls: prep for the covers you'll really serve.

The catch is that a forecast only helps if the manager uses it, and people are unforgiving of algorithms. Across five experiments, people who watched a forecasting model make mistakes lost confidence in it faster than in a human who made the same mistakes, and they avoided it even after seeing it beat the human ([Dietvorst et al., 2015](https://doi.org/10.1037/xge0000033)). The same team then found what brings people back. Letting them adjust the model's forecasts, even within tight limits, raised the share who chose to use it from 32% to about three in four, and how much adjustment they were allowed barely mattered ([Dietvorst et al., 2018](https://doi.org/10.1287/mnsc.2016.2643)).

That's the logic behind Slick Manager's forecast views: show the confidence level, explain the suggestion, and make every number editable, so the manager stays in charge of the final call.

## What I did

- Defined the Information Architecture (IA) for 4 modules and 60+ screens, validated via card sorting and tree testing with 15 managers (**System Usability Scale (SUS): 86**).
- Designed explainable AI forecast views with confidence levels, editable suggestions, and clear error states, **increasing managers’ forecast acceptance from 55% to 83%**.

## References

- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General*, *144*(1), 114–126. [doi.org/10.1037/xge0000033](https://doi.org/10.1037/xge0000033)
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2018). Overcoming algorithm aversion: People will use imperfect algorithms if they can (even slightly) modify them. *Management Science*, *64*(3), 1155–1170. [doi.org/10.1287/mnsc.2016.2643](https://doi.org/10.1287/mnsc.2016.2643)
- United Nations Environment Programme. (2024). *Food Waste Index Report 2024: Key messages*. [wedocs.unep.org](https://wedocs.unep.org/bitstream/handle/20.500.11822/45275/Food-Waste-Index-2024-key-messages.pdf?sequence=4)
