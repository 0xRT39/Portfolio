---
title: Slick Manager
subtitle: B2B Restaurant Operations Platform
summary: End-to-end B2B web app for restaurant managers spanning customer relationship management (CRM), kitchen order ticket (KOT), point of sale (POS), and an AI-driven waste-forecasting module.
start: 2022-07
end: 2023-04
order: 12
tags: [Product design, AI]
skills: Card sorting | Tree testing | System Usability Scale (SUS) | End-to-end product design | Information Architecture (IA) | Data visualization | Explainable AI (XAI) | Human-in-the-loop (HITL) | Optimal Workshop | Contextual inquiry | User interviews | Usability testing (moderated and unmoderated) | Qualitative and quantitative analysis | Human-AI interaction | Interaction design (IxD) | User flows | UX writing | Designer-developer handoff | Figma (Dev Mode, variables, Auto Layout) | FigJam
# Illustrative results (written to show an ideal candidate's outcomes; not measured in a real project): every
#   figure, finding and quote on this page apart from the resume's (60+ screens, 4 modules, 15 managers, SUS 86,
#   acceptance 55% to 83%).
#   That includes the 9 service shifts and 18 interviews, the 64-screen inventory and role usage, the 48-card sort and
#   its agreement counts, the tree test (41% to 87% success, 25% to 71% directness), the round 1 SUS of 74, the 4-week
#   and 8-week forecast periods (1,148 and 2,296 suggestions), the weekly acceptance figures and the leftover weights
#   (7.4 kg to 5.8 kg). Slick Manager, Haldi House, the restaurants, the people, quotes and all screen content are
#   fictional. Slick Manager is not related to SlickPOS or any other real product.
---

An independent restaurant runs on a patchwork: a billing machine at the counter, handwritten kitchen order tickets (KOTs), a notebook of regulars, and the manager's gut feel for how much dal to make tomorrow. Slick Manager puts all of it into one B2B web app with four modules: a point of sale (POS) for captains and cashiers, a kitchen display for KOTs, a customer relationship manager (CRM) for regulars, and an AI forecast that suggests how much to prep, so less food ends up in the bin.

I was the only designer, from discovery to launch, working with three developers and the three restaurants that piloted it in Mumbai. Over ten months I defined the information architecture (IA) for 60+ screens with card sorting and tree testing, designed the four modules, and redesigned the forecast so managers could see why it suggested what it did, and change it.

| Role | When | Tools |
| --- | --- | --- |
| Product designer and researcher | Jul 2022–Apr 2023 | Optimal Workshop (OptimalSort, Treejack), Figma, FigJam |

![The Slick Manager home screen for a restaurant manager in a browser window, in warm orange and cream. A dark sidebar lists Home, Orders, Kitchen, Guests, Prep and waste, Menu, Stock and Reports. The page greets Meera and shows today's sales of 1,84,320 rupees, 214 covers with a ring for the 236 expected, a 14-minute average ticket time on a small clock and 3.1 kg of leftovers logged; live orders by table; kitchen load by station with one late ticket; tomorrow's prep plan with 290 covers expected and three dishes that need a look; stock running low; and regulars booked tonight.](assets/projects/slick-manager/manager-home.webp)

*The manager's home: tonight's service, the kitchen, tomorrow's prep and the guests who matter, each one click from its module.*

## The problem

Slick Manager started as four tools bolted together. Each module had been built when a restaurant asked for it, so the navigation grew to 14 top-level items in the order they were built: Billing sat next to Vendors, KOT next to Loyalty, and every role saw everything. And the forecast, the feature meant to cut waste, was mostly ignored: managers overrode almost half of its suggestions. I had two jobs: make 60+ screens findable for five very different roles, and turn the forecast into something managers would actually use.

## The research behind it

Kitchens throw away a lot of food. The UN Environment Programme estimates that 931 million tonnes of food were wasted in 2019, about 17% of the food that reached shops, restaurants and homes, and that food service accounted for 26% of it ([United Nations Environment Programme, 2021](https://wedocs.unep.org/handle/20.500.11822/35280)). Better demand forecasts are one of the few levers a restaurant manager actually controls: prep for the covers you'll really serve.

The catch is that a forecast only helps if the manager uses it, and people are unforgiving of algorithms. Across five experiments, people who watched a forecasting model make mistakes lost confidence in it faster than in a human who made the same mistakes, and they avoided it even after seeing it beat the human ([Dietvorst et al., 2015](https://doi.org/10.1037/xge0000033)). The same team then found what brings people back. Letting them adjust the model's forecasts, even within tight limits, raised the share who chose to use it from 32% to about three in four, and how much adjustment they were allowed barely mattered ([Dietvorst et al., 2018](https://doi.org/10.1287/mnsc.2016.2643)).

That's the logic behind Slick Manager's forecast views: show the confidence level, explain the suggestion, and make every number editable, so the manager stays in charge of the final call.

## Research: three restaurants, five roles

- **Contextual inquiry (9 service shifts).** I spent lunch rushes, dinner rushes and closing time at the three pilot restaurants: one outlet of a three-outlet North Indian group, a 60-seat café and a delivery-only cloud kitchen. I shadowed cashiers, captains, chefs and managers while they used the app.
- **Interviews (18).** 4 owners, 5 managers, 4 cashiers, 3 chefs and 2 captains, about 45 minutes each.
- **A screen inventory.** All 64 screens, who used each one and how often, from the pilot restaurants' usage logs.

### What I found

1. **Each role uses a small slice.** Cashiers and captains spent most of their time on 6 screens and chefs on 2, while managers used about 25. Yet everyone saw all 14 menu items.
2. **The menu followed the build order, not the job.** To mark a dish sold out, captains went to Items, which lived with stock, because "Menu" wasn't a word anywhere in the app.
3. **A rush is one-handed.** Captains take orders standing at the table with the tablet in one hand, and the kitchen reads tickets from two metres away.
4. **Managers didn't trust the forecast.** It gave one number per dish, with no reason and no sense of how sure it was. One manager summed it up: "It said 46 dal last Saturday and I threw away 12 plates. Now I just type my own number."

## Information architecture

### Card sorting with 15 managers

I ran a remote, unmoderated open card sort in OptimalSort with 15 managers, from the pilot restaurants and 9 others, using 48 cards for the most-used screens and tasks. Managers grouped them by the job rather than by the module that had built them. The table counts the managers who put at least three of a group's cards together.

| Group, in managers' words | What they put in it | Managers |
| --- | --- | --- |
| Orders | New order, tables, takeaway, delivery, split a bill, refunds | 14 of 15 |
| Kitchen | KOT display, stations, recall a ticket, ticket times | 14 of 15 |
| Guests | Guest profiles, loyalty points, feedback, birthday offers | 13 of 15 |
| Stock | Inventory, purchase orders, vendors, low stock | 13 of 15 |
| Menu | Dish prices, mark sold out tonight, options and add-ons | 12 of 15 |
| Reports | Sales by day, best sellers, kitchen times, waste | 12 of 15 |
| Prep & waste | The forecast, tomorrow's prep plan, the waste log | 11 of 15 |

### From 14 items in build order to 8 sections by job

The card sort gave the new structure its eight sections, and every one of the 64 screens has a place in it. Settings (outlets, team and roles, taxes and printers: 3 screens) moved into the account menu.

![Before and after. Before: a taped-on note listing 14 menu items in the order they were built, from Dashboard, Billing, Tables and KOT through Items, Categories, Customers, Loyalty, Purchase, Stock, Vendors and Forecast to Reports and Settings, with handwritten notes asking whether Items is menu or stock and marking Forecast as unclear. A hand-drawn arrow leads to After: 8 sections named for the job, each with its screen count: Home 1, Orders (POS) 14, Kitchen (KOT) 6, Guests (CRM) 9, Prep and waste (forecast) 7, Menu 8, Stock 9 and Reports 7. Cashiers and captains start in Orders, chefs in Kitchen, managers on Home and owners in Reports.](assets/projects/slick-manager/ia-before-after.webp "columns 28 72")

- **Before:** 14 items, in build order. Every role saw every item.
- **After:** 8 sections named for the job. Each role starts where its work is.

*The four modules became Orders, Kitchen, Guests and Prep & waste, with Menu, Stock and Reports shared by all of them.*

### Tree testing the new structure

Before anything was drawn, I tested both trees in Treejack with the same 15 managers, on 10 tasks, in counterbalanced order. Success rose from 41% to 87%, and directness, finding the place without backtracking, from 25% to 71%. The biggest jumps came on the two forecast tasks: finding last week's most-wasted dishes (3 managers to 13) and reviewing tomorrow's prep (5 to 15).

![Dot plot of tree test results for 10 tasks, the number of 15 managers who found the right place with the old menu and with the new sections. Every task improved, for example voiding an item on a bill from 10 to 15, marking a dish sold out from 5 to 14, finding the most-wasted dishes from 3 to 13 and reviewing tomorrow's prep from 5 to 15; those two forecast tasks are highlighted, each up by 10. Across all 10 tasks, success rose from 41% to 87%.](assets/projects/slick-manager/tree-test-results.webp)

*Each row is one task; dots show how many of the 15 managers found the right place in each tree.*

## Designing the four modules

I mapped each role's main flows in FigJam, then designed the modules in Figma with one set of components and variables, and handed them over in Dev Mode with every state specified, from empty tables to a failed print. The look came from the restaurants themselves: turmeric and saffron oranges on a cream ground, a soft serif for headings and numbers, a small drawing of each dish so captains can spot it at a glance, and kitchen tickets shaped like the paper slips cooks already knew, with a dark theme in the same colours.

### Orders: a POS built for the rush

The POS runs on a tablet. Dishes can be found by category, by name or by the short codes cashiers already know by heart. Each dish shows the vegetarian or non-vegetarian mark by shape as well as colour, and a dish the kitchen has run out of says so before anyone orders it. New items are marked until they're sent, and Send KOT routes each item to the right kitchen station. The POS keeps working offline and syncs when the connection comes back.

![A tablet showing the POS for table 12. Tabs for dine-in, takeaway and delivery sit above a search box. A category list on the left has Mains selected; a grid of dishes shows a small drawing of each dish with its price, code and vegetarian or non-vegetarian mark, and malai kofta carries a sold-out-tonight stamp. The order panel on the right lists two paneer tikka already sent, and new dal makhani, butter chicken marked less spicy and garlic naan, a note of a guest's peanut allergy, a total of 2,625 rupees and a large Send KOT button for 3 new items.](assets/projects/slick-manager/pos.webp)

*Codes, categories and search lead to the same dishes; new items stay marked until the KOT goes to the kitchen.*

### Kitchen: tickets the whole line can read

The kitchen display replaced paper KOTs. Tickets arrive by station, with a timer, and a late ticket says "Late" with an icon and a heavier border, so its status never rests on colour alone. Modifiers stand out in a second colour. A guest's allergy, recorded in Guests, prints on every ticket for that table.

![A dark kitchen display with eight tickets in two rows, each shaped like a paper order slip with a torn edge, and filters for all stations, tandoor, curry, Chinese and bar. Each ticket shows its KOT number, table, station, a large timer and the items with quantities and notes. One ticket at 16 minutes 40 has a Late label and a bright border; another is Due soon; a new one is marked New. A ticket for table 12 carries a red guest allergy note for peanuts. The footer shows an average ticket time of 14 minutes.](assets/projects/slick-manager/kitchen-display.webp)

*Late, due soon and new are words and icons, not just colours, and allergies travel from the guest's profile to the ticket.*

### Guests: a CRM for regulars

Most restaurants already knew their regulars, just not in a form anyone could use. Guest profiles build up from bills when guests agree to give a phone number at billing: visits, favourite dishes, allergies and the table they like. Offers go only to guests who opted in, and the profile shows when and how they did.

![A guest profile for Ritika Shah in a browser window: a regular since August 2022 with 14 visits, shown as a row of 14 stamps, an average bill of 2,350 rupees and a usual party of 4. Tags show vegetarian, a peanut allergy, a birthday on 14 March and a preferred window table. A visit history table lists dates, outlets, guests, bills and dishes. On the right, an orange card with a drawing of a cake suggests sending her birthday offer on WhatsApp, which she opted in to, above her favourite dishes and her permissions.](assets/projects/slick-manager/guest-profile.webp)

*The CRM suggests the next step, and it checks her permissions first.*

### Testing the modules

I tested the high-fidelity prototype with the same 15 managers in two moderated rounds of 8 tasks, from taking a rush-hour order to checking tomorrow's prep. Round 1 scored a mean System Usability Scale (SUS) of 74. The fixes that followed were mostly about words and order: "Items" became "Dishes", sold-out moved from Stock to Menu, and the split-bill flow lost two steps. Round 2 scored **86**.

## Making the forecast trustworthy

### Why managers said no

The first forecast (v1) showed one number per dish, with an "Accept all" button. I tracked it for four weeks in the three pilot restaurants: managers accepted 55% of 1,148 dish suggestions, counting a suggestion as accepted when the final prep was within 15% of it. Interviews with the six managers who overrode most gave three reasons:

1. **No reason.** "Why 46? It doesn't say."
2. **No sense of how sure it was.** A wild guess and a safe bet looked the same.
3. **One bad miss stayed with them.** v1 suggested 0 portions of a new dish, and the story went round every kitchen.

And when they disagreed, the only option was to type over the number, which threw the suggestion away completely.

### A range, a reason and a record

The redesign shows the forecast's working. Dishes that need a look come first. Each suggestion carries a likely range and a confidence level based on how often recent forecasts landed in range. The top reasons are in plain words and in portions, and its track record is one glance away. Every number can be changed by up to 15% either way, with a one-tap reason that feeds the next forecast. A manager who disagrees more can still enter their own number, and that counts as an override.

![Two versions of tomorrow's prep list. v1, in plain grey: one number per dish, including 0 for the new mushroom galouti, and an Accept all button. v3: the same dishes with a prep number, a likely range with a small bar showing it around the suggestion, and a confidence level. Mushroom galouti, butter chicken and dal makhani come first as needing a look, each with a one-line reason: a new dish using last week's prep, a recent price change, and 38 tables booked.](assets/projects/slick-manager/forecast-v1-v3.webp "columns 3 4")

- **v1:** One number per dish. No reason, no range, and only "Accept all" or retyping a number.
- **v3:** A range, a confidence level and a reason. The dishes that need a look come first, and every number can be changed.

*v1 asked for trust. v3 shows its working.*

### Why 46 portions of dal makhani

![The prep plan for Saturday, 11 March in a browser window, with dal makhani selected. It suggests 46 portions, likely between 40 and 52, with medium confidence. A bar chart shows portions sold on the last 8 Saturdays against the range given, with one miss. A waterfall chart explains the 46: an 8-week average of 34, plus 8 for a Saturday, plus 4 for 38 tables booked, plus 2 for rising sales, minus 2 for a price rise. A calendar of the last 28 days marks the forecast within range on 24 of them. A stepper lets the manager set 39 to 53 portions, with reason chips such as large booking and event nearby, and a link to enter their own number for a bigger change.](assets/projects/slick-manager/forecast-explained.webp)

*The breakdown adds up to the suggestion, the record shows how far to trust it, and the manager can change it within limits.*

### Say so when it can't be trusted

A forecast is weakest exactly when managers notice it most: a new dish, a day of missing sales, a server that doesn't answer. v1 showed a number anyway. v3 says what happened, lowers its confidence or falls back to last week's prep, and never leaves a blank.

![Three error states, each with a small drawing. Not enough history: no forecast yet for mushroom galouti, a new dish with 5 days of sales, so last week's prep of 12 portions is suggested. Missing sales data: the till was offline on Thursday from 19:10 to 21:40, so forecasts use the other days and show a wider, low-confidence range. Forecast unavailable: the service didn't respond, so last Saturday's prep is filled in and the page will update when the forecast is back.](assets/projects/slick-manager/forecast-error-states.webp)

1. **Not enough history**
2. **Missing sales data**
3. **Forecast unavailable**

*Each message says what happened, what the forecast is doing about it, and what the manager can do now.*

### Acceptance rose from 55% to 83%

We ran v3 for eight weeks in the same three restaurants. Managers accepted 83% of 2,296 dish suggestions, against 55% for v1. Acceptance climbed through the first four weeks as managers watched the track record build, then held at about 86%. Leftover food weighed at closing fell from 7.4 kg to 5.8 kg a day per restaurant, about a fifth less.

![Line chart of the share of dish suggestions accepted each week. v1, over 4 weeks from 14 November to 5 December 2022: between 53% and 57%, an average of 55%. After the redesign in December and January, v3 over 8 weeks from 30 January to 20 March 2023: rising from 71% to 85% in four weeks, where a handwritten note says the track record builds, and holding around 86%, an average of 83%.](assets/projects/slick-manager/forecast-acceptance.webp)

*Accepted means the manager kept the suggestion or changed it by 15% or less.*

## Results

- **14 menu items in build order became 8 sections named for the job**, holding all 64 screens, with a starting point for each role.
- **Tree test success rose from 41% to 87%**, and directness from 25% to 71%, with 15 managers.
- **The final usability round scored a SUS of 86**, up from 74 in round 1.
- **Forecast acceptance rose from 55% to 83%** in an 8-week pilot in three restaurants.
- **Leftover food at closing fell by about a fifth**, from 7.4 kg to 5.8 kg a day per restaurant.

## Reflection

The pilot compared four weeks before the redesign with eight weeks after it, in the same restaurants, so the season and the managers' growing familiarity both played a part. A fairer test would switch outlets over at different times. Acceptance also isn't the goal on its own: a manager who accepts every number without reading it is as miscalibrated as one who ignores them all. So I added a weekly check of adjusted against unadjusted forecasts, and managers' changes helped on event days and hurt slightly on ordinary ones. If I did it again, I'd bring chefs into the card sort: the Kitchen section was named in managers' words, and two chefs later asked for "Tickets". The lesson I'll keep: the forecast didn't need to be smarter to be used. It needed to show its work and leave the last word with the manager.

## References

- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General*, *144*(1), 114–126. [doi.org/10.1037/xge0000033](https://doi.org/10.1037/xge0000033)
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2018). Overcoming algorithm aversion: People will use imperfect algorithms if they can (even slightly) modify them. *Management Science*, *64*(3), 1155–1170. [doi.org/10.1287/mnsc.2016.2643](https://doi.org/10.1287/mnsc.2016.2643)
- United Nations Environment Programme. (2021). *Food Waste Index Report 2021*. [wedocs.unep.org](https://wedocs.unep.org/handle/20.500.11822/35280)
