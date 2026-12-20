"""Turn the raw World Bank files into the results tables and the dashboard data.

Run from anywhere:  python src/build.py
"""
import pandas as pd

import worldbank as wb

POWER, COOK = "EG.ELC.ACCS.ZS", "EG.CFT.ACCS.ZS"
FIRST, LAST = 2000, 2024


def compare(power, cook, people):
    """Both figures for the latest year, and the gap between them."""
    table = pd.DataFrame({"country": people["name"], "power": power[LAST], "cook": cook[LAST]}).reindex(people.index).dropna()
    table["gap"] = table["power"] - table["cook"]
    return table


def main():
    """Build everything."""
    power, cook = wb.load(POWER).loc[:, FIRST:], wb.load(COOK).loc[:, FIRST:]
    people = wb.countries(POWER)
    table = compare(power, cook, people)
    head = {"first": FIRST, "last": LAST, "countries": len(table), "lit_not_cooking": int(((table["power"] >= 50) & (table["cook"] < 50)).sum())}
    for name, code in (("africa", "SSF"), ("world", "WLD"), ("kenya", "KEN"), ("uganda", "UGA")):
        head |= {f"{name}_power": round(power.loc[code, LAST]), f"{name}_cook": round(cook.loc[code, LAST])}
    head |= {f"africa_{k}_rise": round(t.loc["SSF", LAST] - t.loc["SSF", FIRST]) for k, t in (("power", power), ("cook", cook))}
    wb.write_table("gaps", table.round(1).rename_axis("code").reset_index())
    wb.publish(7, head, {"power": power, "cook": cook}, people)
    return table


if __name__ == "__main__":
    main()
