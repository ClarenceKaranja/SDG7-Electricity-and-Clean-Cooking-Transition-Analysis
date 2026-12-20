"""Check the published figures against the raw files, without using build.py.

Run:  python src/check.py
"""
import sys

from checklib import claims, expect, finish, headline, opening, points_match, read


def main():
    """Run every check."""
    head, data = opening()
    power, cook = ({c: {y: v for y, v in line.items() if y >= 2000} for c, line in read(code).items()} for code in ("EG.ELC.ACCS.ZS", "EG.CFT.ACCS.ZS"))
    points_match(data, {"power": (power, 1), "cook": (cook, 1)})
    expect(max(power["WLD"]) == max(cook["WLD"]) == 2024, "2024 is the latest year for both")
    both = [c for c in data["countries"] if 2024 in power.get(c, {}) and 2024 in cook.get(c, {})]
    truth = {"first": 2000, "last": 2024, "countries": len(both), "lit_not_cooking": sum(power[c][2024] >= 50 and cook[c][2024] < 50 for c in both)}
    for name, code in (("africa", "SSF"), ("world", "WLD"), ("kenya", "KEN"), ("uganda", "UGA")):
        truth |= {f"{name}_power": power[code][2024], f"{name}_cook": cook[code][2024]}
    truth |= {"africa_power_rise": power["SSF"][2024] - power["SSF"][2000], "africa_cook_rise": cook["SSF"][2024] - cook["SSF"][2000]}
    headline(head, truth, dict.fromkeys(head, 0.5001) | {"countries": 0, "lit_not_cooking": 0})
    claims(f"{head['africa_power']} of every 100 people have electricity, but only {head['africa_cook']} cook mainly with clean fuels.",
           f"In {head['lit_not_cooking']} of {head['countries']} countries, at least half the people have electricity but fewer than half cook with clean fuels.")
    return finish()


if __name__ == "__main__":
    sys.exit(main())
