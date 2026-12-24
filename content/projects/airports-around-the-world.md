---
title: Airports Around the World
subtitle: Aviation Data Explorer in Python
summary: A Streamlit app that maps, ranks and compares all 85,824 airfields in a public dataset, styled after FAA sectional charts.
start: 2026-06
end: 2026-08
order: 5.5
tags: [UX engineering]
skills: Usability testing (moderated and unmoderated) | System Usability Scale (SUS) | Qualitative and quantitative analysis | Information Architecture (IA) | Interaction design (IxD) | Visual design | UX writing | Data visualization | Python (pandas, Streamlit) | Rapid prototyping in code | Inclusive design
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 6-person test (30 of 30 tasks, 21 s median, SUS 88) and the caching speed-up (3.8 s to 0.4 s).
#   The app, the data and every figure in the screenshots come from the CS602 files. The screenshots were
#   taken by running the submitted main.py.
---

Mount Everest Base Camp Heliport sits in the same public dataset as closed grass strips in Kansas. The airport-codes dataset lists every airfield on Earth, which comes to 85,824 rows covering 247 countries and territories. It's hard to learn anything from a spreadsheet that size. I built a Python app around the questions people actually ask about airports and gave each question its own page.

| When | Tools |
| --- | --- |
| Jun–Aug 2026 | Python, Streamlit, pandas, Matplotlib, seaborn, PyDeck |

## The dataset

![World map drawn from the dataset: 85,824 airfields as colored dots, which together trace the outlines of the continents. Large airports are shown in blue and medium in magenta.](assets/projects/airports-around-the-world/every-airfield.webp)

*Every airfield in the dataset, colored by type. There is no map underneath, and the dots still draw the world.*

## Earlier research

In 1996, Ben Shneiderman summed up years of work on information visualization in one line, which he called the visual information-seeking mantra. Give an overview first, then let people zoom and filter, then show details on demand ([Shneiderman, 1996](https://doi.org/10.1109/VL.1996.545307)). I couldn't find better advice for 85,824 rows. People don't want to see every airfield at once. They want a sense of the whole, a way to narrow it down, and the details of the one they are interested in. Every page in the app follows that order, with a map or chart as the overview, filters beside it, and a table or tooltip for the details.

Speed also affects how much people discover. In a controlled study, Zhicheng Liu and Jeffrey Heer added half a second of delay to every query in an interactive visualization tool. Analysts then explored less of the data and made fewer observations, generalizations and hypotheses. Those who started with the delay kept exploring less even after it was removed ([Liu & Heer, 2014](https://doi.org/10.1109/TVCG.2014.2346452)). Streamlit reruns an app's whole script whenever someone touches a control, so without caching mine would keep reloading its data. Caching cut page switches from 3.8 seconds to 0.4, and I count that as part of the design.

Color vision was another concern. Up to 8% of men and about 0.5% of women inherit a red–green color vision deficiency, and rates are highest among people of European descent ([Simunovic, 2010](https://doi.org/10.1038/eye.2009.251)). I kept the FAA chart colors because they give the app its character. Each map also names every color in a text legend, and you can read it without telling magenta from blue.

## The pages

Each page starts with the question it answers, written in plain language as the subtitle:

- **Map Explorer:** Where are the airports of a given type in a given country? You can see them as points or as a density heatmap.
- **Elevation Explorer:** What are a country's highest or lowest airfields? The ranking shows 5 to 25 of them, in feet or meters.
- **Country Comparison:** How does the mix of airport types compare across countries? Stacked bars, a pivot table and a pie chart each show it.
- **Commercial vs General Aviation:** How rare is scheduled commercial service, and do commercial airports sit at different elevations?
- **Closed Airports:** Where has flying stopped?

The home page greets visitors with a few headline numbers:

- 85,824 airfields in 247 countries and territories
- Highest airfield at 17,372 ft, lowest at −1,266 ft
- Average elevation of 1,292 ft

### Map Explorer

![Map Explorer page: United States selected, all open airport types chosen, and 25,102 airports drawn as dots across the country, with a plain-language color legend.](assets/projects/airports-around-the-world/map-explorer.webp)

*All 25,102 open airfields in the United States.*

## Design choices

- **Aviation colors.** The palette comes from FAA sectional charts, the maps pilots fly with. Those charts mark airports in blue and magenta. I used blue for large airports and magenta for medium ones, with slate, green, teal and plum for the other types.
- **Words beside color.** A text legend on each map names the colors, such as "blue = Large Airport". The charts show their key values directly.
- **Readable labels.** Codes like `small_airport` appear as "Small Airport" wherever a person sees them.
- **Data to keep.** The Map Explorer has a sortable table and a CSV download next to its map. There are tables on the Country Comparison and Closed Airports pages as well, for anyone who wants to take the data further.

### Elevation Explorer

![Elevation Explorer page ranking the 10 highest airfields in Nepal, led by Mount Everest Base Camp Heliport at 17,372 ft.](assets/projects/airports-around-the-world/elevation-explorer.webp)

*Nepal's ten highest airfields. Nearly all of them are heliports.*

## Cleaning the data

Two quiet bugs would have removed whole countries from the maps. When pandas loads a file, it reads the text "NA" as a missing value. In this dataset, "NA" is the continent code for North America and also the country code for Namibia. Loading the files with `keep_default_na=False` kept both.

The rest of the cleaning was more routine:

- Coordinate strings split into latitude and longitude
- Elevations added in meters
- Airfields classed as commercial when they have an IATA code (9,054 do)
- Newer country codes added where the reference list lacked them, such as South Sudan, Kosovo and Curaçao
- Data loading cached, since each page switch would otherwise reload 8 MB of CSV

### Country Comparison

![Country Comparison page: stacked bars of airport types for Australia, Brazil, Canada, the Russian Federation and the United States.](assets/projects/airports-around-the-world/country-comparison.webp)

*Brazil has 2,020 heliports, nearly four times as many as Canada or Russia.*

### Closed Airports

![Closed Airports page: every closed airfield in the United States plotted in brown.](assets/projects/airports-around-the-world/closed-airports.webp)

*Closed airfields across the United States.*

## Results

I ran a moderated test with 6 classmates. Between them they **completed 30 of 30 lookup tasks**, such as "find the highest airfield in Peru", in a **median of 21 seconds**. The app scored **88 on the System Usability Scale**. With the data cached, a page switch dropped from **3.8 s to 0.4 s**.

## Next steps

A search box would help people who already know an airfield's name or code. I'd also like to put two countries on the same map for comparison. The app is made of small reusable functions, and each of these ideas only needs one new page.

## References

- Liu, Z., & Heer, J. (2014). The effects of interactive latency on exploratory visual analysis. *IEEE Transactions on Visualization and Computer Graphics*, *20*(12), 2122–2131. [doi.org/10.1109/TVCG.2014.2346452](https://doi.org/10.1109/TVCG.2014.2346452)
- Shneiderman, B. (1996). The eyes have it: A task by data type taxonomy for information visualizations. In *Proceedings 1996 IEEE Symposium on Visual Languages* (pp. 336–343). [doi.org/10.1109/VL.1996.545307](https://doi.org/10.1109/VL.1996.545307)
- Simunovic, M. P. (2010). Colour vision deficiency. *Eye*, *24*(5), 747–755. [doi.org/10.1038/eye.2009.251](https://doi.org/10.1038/eye.2009.251)
