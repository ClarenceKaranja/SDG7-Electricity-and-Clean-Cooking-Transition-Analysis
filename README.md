# SDG 7: The lights came on. Did the kitchens follow?

An interactive dashboard on electricity and clean cooking. Part of a series with one project for each Sustainable Development Goal.

**Finding.** Kitchens are far behind. In Sub-Saharan Africa, 55 of every 100 people have electricity, but only 23 cook mainly with clean fuels.

![Two charts. Left: electricity and clean cooking in Sub-Saharan Africa and Kenya since 2000, with cooking far below. Right: the ten countries with the widest gaps in 2024.](results/light_and_stove.png)

## Open the dashboard

Download the project and open `dashboard/index.html` in a browser. It needs no server and no internet connection. You can:

- guess how many Kenyans cook with clean fuels, then check
- follow electricity and clean cooking in any country since 2000
- see every country on one chart
- see the widest gaps

## Problem

SDG 7 covers both light and cooking. Smoke from wood and charcoal harms health, yet cooking gets less attention than electricity. This project puts the two side by side.

## Key findings

- Worldwide, 92 of every 100 people had electricity in 2024 and 75 cooked mainly with clean fuels.
- In Sub-Saharan Africa, electricity rose by 29 points since 2000 and clean cooking by 14.
- In Kenya, 77 of every 100 people had electricity and 32 cooked mainly with clean fuels. In Uganda the figures were 55 and 2.
- In 38 of 192 countries, at least half the people have electricity but fewer than half cook with clean fuels.

## Data and ethics

| Series | Code | Original source |
|---|---|---|
| People with electricity, % | `EG.ELC.ACCS.ZS` | World Bank electrification database |
| People cooking mainly with clean fuels, % | `EG.CFT.ACCS.ZS` | Tracking SDG 7 (IEA, IRENA, UN Statistics Division, World Bank, WHO) |

The World Bank's record for each series gives CC BY 4.0. Its source note for clean cooking also mentions CC BY-NC 3.0 IGO, a non-commercial licence, so check before any commercial use. Download date, web address and checksum for each file are in [`data/sources.json`](data/sources.json).

The data are national and regional figures, with no personal information. Limits to keep in mind:

- Clean cooking means mainly using gas, electricity, biogas, ethanol or solar stoves. Wood, charcoal, dung and kerosene do not count.
- Many homes use more than one stove. Only the main one is counted.
- Having electricity does not mean it is reliable, affordable or strong enough to cook with.
- Clean cooking figures are estimates fitted through surveys, and most are rounded to whole numbers.
- There is no forecast here. The yearly cooking figures already come from a fitted model.

## Methods

1. **Gap.** The electricity figure minus the clean cooking figure, in percentage points, in 2024.
2. **Lit but not cooking clean.** Countries where at least 50% have electricity and fewer than 50% cook mainly with clean fuels.
3. **No forecast.** The yearly cooking figures already come from a fitted model.

## Reproduce it

Python 3.13.

```
pip install -r requirements.txt
python src/build.py
python src/check.py
```

`build.py` rebuilds every table and the dashboard data from the files in `data/raw`. `check.py` recalculates the published figures with separate code and confirms they match. To refresh the data, run `python src/download_data.py` first; newer files will change the results. [`notebooks/main.ipynb`](notebooks/main.ipynb) walks through the analysis.

## Future improvements

- Split both measures into villages and towns.
- Add the price of cooking gas and electricity.

Author: Clarence Karanja
