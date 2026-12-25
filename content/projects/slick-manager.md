---
title: Slick Manager
subtitle: B2B Restaurant Operations Platform
summary: End-to-end B2B web app for restaurant managers spanning customer relationship management (CRM), kitchen order ticket (KOT), point of sale (POS), and an AI-driven waste-forecasting module.
start: 2022-07
end: 2023-09
order: 12
tags: [Product design, AI, UX research]
skills: User research | UX research | Usability testing (moderated and unmoderated) | User interviews | Contextual inquiry | Card sorting | Tree testing | System Usability Scale (SUS) | UX metrics (task success, time on task) | Qualitative and quantitative analysis | Experimental design (within- and between-subjects) | User Experience (UX) design | User Interface (UI) design | End-to-end product design | User flows | Information Architecture (IA) | Interaction design (IxD) | Visual design | Low- and high-fidelity prototyping | UX writing | Data visualization | Dashboard design | Designer-developer handoff | Human-AI interaction | Explainable AI (XAI) | Human-in-the-loop (HITL) | Figma (Dev Mode, variables, Auto Layout) | FigJam | Optimal Workshop
# Illustrative results (written to show an ideal candidate's outcomes; not measured in a real project): every
#   figure, finding and quote on this page apart from the resume's (60+ screens, 4 modules, 15 managers, SUS 86,
#   acceptance 55% to 83%).
#   That includes the 9 service shifts and 18 interviews, the 64-screen inventory and role usage, the 48-card sort and
#   its agreement counts, the tree test (41% to 87% success, 25% to 71% directness), the round 1 SUS of 74, the 4-week
#   and 8-week forecast periods (1,148 and 2,296 suggestions), the weekly acceptance figures and the leftover weights
#   (7.4 kg to 5.8 kg). Slick Manager, Haldi House, the restaurants, the people, quotes and all screen content are
#   fictional. Slick Manager is not related to SlickPOS or any other real product.
---

Running an independent restaurant usually involves a billing machine at the counter, handwritten kitchen order tickets (KOTs), a notebook of regulars, and the manager's gut feel for how much dal to make tomorrow. Slick Manager brings all of it into one B2B web app. It has a point of sale (POS) for captains and cashiers, a kitchen display for KOTs, and a customer relationship manager (CRM) for regulars. An AI forecast suggests how much to prep, which means less food is thrown away.

I worked on it for 15 months, from discovery to launch, with three pilot restaurants in Mumbai. Card sorting and tree testing gave me the information architecture (IA) for 60+ screens. I designed and built the four modules, then redesigned the forecast so managers could see why it suggested a number and change it.

| When | Tools |
| --- | --- |
| Jul 2022–Sep 2023 | Optimal Workshop (OptimalSort, Treejack), Figma, FigJam |

![The Slick Manager home screen for a restaurant manager in a browser window, in warm orange and cream. A dark sidebar lists Home, Orders, Kitchen, Guests, Prep and waste, Menu, Stock and Reports. The page greets Meera and shows today's sales of 1,84,320 rupees, 214 covers with a ring for the 236 expected, a 14-minute average ticket time on a small clock and 3.1 kg of leftovers logged; live orders by table; kitchen load by station with one late ticket; tomorrow's prep plan with 290 covers expected and three dishes that need a look; stock running low; and regulars booked tonight.](assets/projects/slick-manager/manager-home.webp)

*The manager's home, with tonight's service, the kitchen, tomorrow's prep and the guests who matter. Each module is one click away.*

## The problem

Slick Manager started as four tools bolted together. Every module had been built when a restaurant asked for it, and the navigation had grown to 14 top-level items in the order they were built. Billing sat next to Vendors and KOT next to Loyalty, and every role saw everything. The forecast was meant to cut waste, but managers overrode almost half of its suggestions.

That gave me two jobs. The first was to make 60+ screens findable for five very different roles, and the second was to turn the forecast into something managers would actually use.

## Food waste

The UN Environment Programme estimates that 931 million metric tons of food were wasted in 2019, or about 17% of the food that reached shops, restaurants and homes. Food service accounted for 26% of it ([United Nations Environment Programme, 2021](https://wedocs.unep.org/handle/20.500.11822/35280)). A restaurant manager can't control much of this, but a better demand forecast is within reach, and it makes it possible to prep for the covers you'll really serve.

Getting managers to use a forecast is harder. Dietvorst, Simmons and Massey watched people lose confidence in a forecasting model faster than in a human who made the same mistakes. Many avoided the model even after seeing it beat the human ([Dietvorst et al., 2015](https://doi.org/10.1037/xge0000033)). A bit of control changes that. In later experiments, only 32% of people chose a model whose forecasts they couldn't touch, compared with about three in four when they could adjust them. The size of the adjustment barely mattered ([Dietvorst et al., 2018](https://doi.org/10.1287/mnsc.2016.2643)).

I built the forecast views on this idea. They show the confidence level, explain the suggestion and let the manager edit every number and make the final call.

## Research

I spent 9 service shifts on contextual inquiry at the three pilot restaurants, covering lunch rushes, dinner rushes and closing time. One was an outlet of a three-outlet North Indian group, another a 60-seat café, and the third a delivery-only cloud kitchen. I shadowed cashiers, captains, chefs and managers while they used the app.

I also held 18 interviews of about 45 minutes each, with 4 owners, 5 managers, 4 cashiers, 3 chefs and 2 captains. Finally, I made an inventory of all 64 screens. The restaurants' usage logs told me who used each one and how often.

### Findings

1. **Each role uses a small slice of the app.** Cashiers and captains spent most of their time on 6 screens and chefs on 2, while managers used about 25. Everyone still saw all 14 menu items.
2. **The menu followed the build order.** Captains who wanted to mark a dish sold out had to go to Items, which lived with stock. The word "Menu" didn't appear anywhere in the app.
3. **A rush is one-handed.** Captains take orders standing at the table with the tablet in one hand. In the kitchen, tickets are read from two meters away.
4. **Managers didn't trust the forecast.** It gave one number per dish, without a reason or any hint of its confidence. As one manager put it, "It said 46 dal last Saturday and I threw away 12 plates. Now I just type my own number."

## Information architecture

### Card sort

Fifteen managers, from the pilot restaurants and 9 others, took part in a remote, unmoderated open card sort in OptimalSort. The 48 cards stood for the most-used screens and tasks. Managers grouped them by job and paid no attention to the module each one came from. In the table, the last column counts the managers who put at least three of a group's cards together.

| Group, in managers' words | What they put in it | Managers |
| --- | --- | --- |
| Orders | New order, tables, takeaway, delivery, split a bill, refunds | 14 of 15 |
| Kitchen | KOT display, stations, recall a ticket, ticket times | 14 of 15 |
| Guests | Guest profiles, loyalty points, feedback, birthday offers | 13 of 15 |
| Stock | Inventory, purchase orders, vendors, low stock | 13 of 15 |
| Menu | Dish prices, mark sold out tonight, options and add-ons | 12 of 15 |
| Reports | Sales by day, best sellers, kitchen times, waste | 12 of 15 |
| Prep & waste | The forecast, tomorrow's prep plan, the waste log | 11 of 15 |

### New structure

The eight sections of the new navigation come straight from the card sort, and all 64 screens have a place in it. Settings has only 3 screens (outlets, team and roles, taxes and printers) and moved into the account menu.

![Before and after. Before: a list of 14 menu items in the order they were built, from Dashboard, Billing, Tables and KOT through Items, Categories, Customers, Loyalty, Purchase, Stock, Vendors and Forecast to Reports and Settings. After: 8 sections named for the job, each with its screen count and main screens: Home 1, Orders (POS) 14, Kitchen (KOT) 6, Guests (CRM) 9, Prep and waste (forecast) 7, Menu 8, Stock 9 and Reports 7.](assets/projects/slick-manager/ia-before-after.webp "columns 26 74")

- **Before:** 14 items in build order, shown to every role. "Items" could mean menu or stock, and "Forecast" was unclear.
- **After:** 8 sections sorted by job. Cashiers and captains start in Orders, chefs in Kitchen, managers on Home and owners in Reports.

*The four modules are now Orders, Kitchen, Guests and Prep & waste. Menu, Stock and Reports are shared by all of them.*

### Tree test

I tested both trees in Treejack before drawing any screens. The same 15 managers did 10 tasks in counterbalanced order, and their success rate rose from 41% to 87%. Directness, which means finding the place without backtracking, went up from 25% to 71%. The biggest jumps came on the two forecast tasks. The number of managers who found last week's most-wasted dishes grew from 3 to 13, and for reviewing tomorrow's prep it grew from 5 to 15.

![Dot plot of tree test results for 10 tasks, the number of 15 managers who found the right place with the old menu and with the new sections. Every task improved, for example voiding an item on a bill from 10 to 15, marking a dish sold out from 5 to 14, finding the most-wasted dishes from 3 to 13 and reviewing tomorrow's prep from 5 to 15; those two forecast tasks are highlighted. Across all 10 tasks, success rose from 41% to 87%.](assets/projects/slick-manager/tree-test-results.webp)

*Every row is a task, and the dots show how many of the 15 managers found the right place in each tree. Both highlighted forecast tasks went up by 10.*

## The modules

After mapping each role's main flows in FigJam, I designed the modules in Figma with one set of components and specified every state before building it, from empty tables to a failed print. When Figma released variables and Dev Mode in June 2023, I moved the file over to both.

The look came from the restaurants themselves. It uses turmeric and saffron oranges on a cream background, with a soft serif for headings and numbers. Each dish has a small drawing so that captains can spot it at a glance. Kitchen tickets are shaped like the paper slips cooks already knew, and they come in a dark theme with the same colors.

### Orders

The POS runs on a tablet and is made for the rush. Dishes can be found by category, by name or by the short codes that cashiers know by heart. The vegetarian and non-vegetarian marks differ in shape as well as color, and a dish the kitchen has run out of says so before anyone orders it. New items are marked until they're sent. Send KOT then routes each one to the right kitchen station. If the connection drops, the POS keeps working offline and syncs later.

![The POS screen for table 12. Tabs for dine-in, takeaway and delivery sit above a search box. A category list on the left has Mains selected; a grid of dishes shows a small drawing of each dish with its price, code and vegetarian or non-vegetarian mark, and malai kofta carries a sold-out-tonight stamp. The order panel on the right lists two paneer tikka already sent, and new dal makhani, butter chicken marked less spicy and garlic naan, a note of a guest's peanut allergy, a total of 2,625 rupees and a large Send KOT button for 3 new items.](assets/projects/slick-manager/pos.webp)

*Codes, categories and search all lead to the same dishes. New items stay marked until the KOT goes to the kitchen.*

### Kitchen

A kitchen display took the place of paper KOTs. Tickets arrive by station, with a timer. When one is late, it says "Late" and gets an icon and a heavier border, which means cooks don't have to rely on color to see it. Modifiers stand out in a second color. A guest's allergy, recorded in Guests, prints on every ticket for that table.

![A dark kitchen display with eight tickets in two rows, each shaped like a paper order slip with a torn edge, and filters for all stations, tandoor, curry, Chinese and bar. Each ticket shows its KOT number, table, station, a large timer and the items with quantities and notes. One ticket at 16 minutes 40 has a Late label and a bright border; another is Due soon; a new one is marked New. A ticket for table 12 carries a red guest allergy note for peanuts. The footer shows an average ticket time of 14 minutes.](assets/projects/slick-manager/kitchen-display.webp)

*Late, due soon and new each have a word and an icon as well as a color. Allergies travel from the guest's profile to the ticket.*

### Guests

Most restaurants already knew their regulars, though that knowledge wasn't in a form anyone could use. When guests agree to give a phone number at billing, their profile builds up from the bills. It holds their visits, favorite dishes, allergies and the table they like. Offers go only to guests who opted in, and the profile shows when and how they did.

![A guest profile for Ritika Shah in a browser window: a regular since August 2022 with 14 visits, shown as a row of 14 stamps, an average bill of 2,350 rupees and a usual party of 4. Tags show vegetarian, a peanut allergy, a birthday on 14 March and a preferred window table. A visit history table lists dates, outlets, guests, bills and dishes. On the right, an orange card with a drawing of a cake suggests sending her birthday offer on WhatsApp, which she opted in to, above her favourite dishes and her permissions.](assets/projects/slick-manager/guest-profile.webp)

*The CRM suggests what to do next, and it checks the guest's permissions first.*

### Usability tests

The same 15 managers tried the high-fidelity prototype twice. Each moderated round had 8 tasks, from taking a rush-hour order to checking tomorrow's prep. In round 1, the mean System Usability Scale (SUS) score was 74. Most of my fixes were about words and order. "Items" became "Dishes", sold-out moved from Stock to Menu, and the split-bill flow lost two steps. Round 2 scored **86**.

## The forecast

### Why managers overrode it

The first forecast (v1) showed one number per dish, with an "Accept all" button. I tracked it for four weeks in the three pilot restaurants. Managers accepted 55% of 1,148 dish suggestions, and I counted a suggestion as accepted when the final prep was within 15% of it. The six managers who overrode it most explained why:

1. **There was no reason.** "Why 46? It doesn't say."
2. **They couldn't tell how sure it was.** A wild guess and a safe bet looked the same.
3. **One bad miss stayed with them.** v1 had suggested 0 portions of a new dish, and the story went around every kitchen.

A manager who disagreed could only type over the number, which threw the suggestion away completely.

### Redesign

The new version shows how the forecast arrives at a number. Dishes that need a look come first. Each suggestion has a likely range and a confidence level, which depends on how often recent forecasts landed in range. The top reasons are given in plain words and in portions, and the track record is one glance away. Managers can change every number by up to 15% either way and add a one-tap reason that feeds the next forecast. If they disagree more than that, they can enter their own number, and it counts as an override.

![Two versions of tomorrow's prep list. v1, in plain grey: one number per dish, including 0 for the new mushroom galouti, and an Accept all button. v3: the same dishes with a prep number, a likely range with a small bar showing it around the suggestion, and a confidence level. Mushroom galouti, butter chicken and dal makhani come first as needing a look, each with a one-line reason: a new dish using last week's prep, a recent price change, and 38 tables booked.](assets/projects/slick-manager/forecast-v1-v3.webp "columns 3 4")

- **v1:** One number per dish, without a reason or a range. Managers could "Accept all" or retype a number.
- **v3:** A range, a confidence level and a reason. The dishes that need a look come first, and every number can be changed.

*Tomorrow's prep list in the first version and in the redesign.*

### One dish explained

![The prep plan for Saturday, 11 March in a browser window, with dal makhani selected. It suggests 46 portions, likely between 40 and 52, with medium confidence. A bar chart shows portions sold on the last 8 Saturdays against the range given, with one miss. A waterfall chart explains the 46: an 8-week average of 34, plus 8 for a Saturday, plus 4 for 38 tables booked, plus 2 for rising sales, minus 2 for a price rise. A calendar of the last 28 days marks the forecast within range on 24 of them. A stepper lets the manager set 39 to 53 portions, with reason chips such as large booking and event nearby, and a link to enter their own number for a bigger change.](assets/projects/slick-manager/forecast-explained.webp)

*Why 46 portions of dal makhani? The breakdown adds up to the suggestion, the record shows how far to trust it, and the manager can change it within limits.*

### Weak forecasts

Managers notice a forecast most when it is at its weakest, for example with a new dish, a day of missing sales or a server that doesn't answer. In those cases v1 showed a number anyway. v3 says what happened, lowers its confidence or falls back to last week's prep, and never leaves a blank.

![Three error states, each with a small drawing. Not enough history: no forecast yet for mushroom galouti, a new dish with 5 days of sales, so last week's prep of 12 portions is suggested. Missing sales data: the till was offline on Thursday from 19:10 to 21:40, so forecasts use the other days and show a wider, low-confidence range. Forecast unavailable: the service didn't respond, so last Saturday's prep is filled in and the page will update when the forecast is back.](assets/projects/slick-manager/forecast-error-states.webp)

1. **Not enough history**
2. **Missing sales data**
3. **Forecast unavailable**

*Each message covers what happened, what the forecast is doing about it, and what the manager can do now.*

### Acceptance

I ran v3 for eight weeks in the same three restaurants, where managers accepted 83% of 2,296 dish suggestions. For v1 it had been 55%. Acceptance climbed through the first four weeks and then held at about 86%. Less food was left over as well. The amount weighed at closing fell by about a fifth, from 7.4 kg to 5.8 kg a day per restaurant.

![Line chart of the share of dish suggestions accepted each week. v1, over 4 weeks from 14 November to 5 December 2022: between 53% and 57%, an average of 55%. After the redesign in December and January, v3 over 8 weeks from 30 January to 20 March 2023: rising from 71% to 85% in four weeks and holding around 86%, an average of 83%.](assets/projects/slick-manager/forecast-acceptance.webp)

*Acceptance rises as the track record builds over the first four weeks of v3. Accepted means the manager kept the suggestion or changed it by 15% or less.*

## Results

| Measure | Before | After |
| --- | --- | --- |
| Menu | 14 items in build order | **8 sections named for the job** |
| Tree test success (15 managers) | 41% | **87%** |
| Tree test directness | 25% | **71%** |
| System Usability Scale | 74 | **86** |
| Forecast acceptance | 55% | **83%** |
| Leftover food at closing, per restaurant | 7.4 kg a day | **5.8 kg a day** |

The new menu holds all 64 screens and gives each role its own starting point. The forecast figures come from the 8-week pilot in three restaurants.

## Reflection

I compared four weeks before the redesign with eight weeks after it, in the same restaurants. The season and the managers' growing familiarity both played a part, and a fairer test would switch outlets over at different times.

Acceptance also has to be read with care. A manager who accepts every number without reading it is as miscalibrated as one who ignores them all. I added a weekly check of adjusted against unadjusted forecasts, and it showed that managers' changes helped on event days and hurt slightly on ordinary ones.

If I did this again, I would bring chefs into the card sort. The Kitchen section was named in managers' words, and two chefs later asked for "Tickets". The forecast didn't have to get smarter before managers would use it. It had to show its work and leave the last word to them.

## References

- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General*, *144*(1), 114–126. [doi.org/10.1037/xge0000033](https://doi.org/10.1037/xge0000033)
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2018). Overcoming algorithm aversion: People will use imperfect algorithms if they can (even slightly) modify them. *Management Science*, *64*(3), 1155–1170. [doi.org/10.1287/mnsc.2016.2643](https://doi.org/10.1287/mnsc.2016.2643)
- United Nations Environment Programme. (2021). *Food Waste Index Report 2021*. [wedocs.unep.org](https://wedocs.unep.org/handle/20.500.11822/35280)
