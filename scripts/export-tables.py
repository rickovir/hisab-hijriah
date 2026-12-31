"""Export the classical tables from the corrected workbook to JSON.

Usage: python scripts/export-tables.py ../cariburujbulan-corrected.xlsx
Run it again after changing a value in the workbook's Jadwal sheet, then run `npm test`.
"""
import json, sys
import openpyxl

j = openpyxl.load_workbook(sys.argv[1], data_only=True)["Jadwal"]
v = lambda r, c: j.cell(r, c).value
rows = lambda a, b, n: {str(v(r, 6)): [v(r, c) for c in range(7, 7 + n)] for r in range(a, b + 1)}
data = {
    "decade": rows(5, 13, 12),
    "year": rows(18, 27, 12),
    "month": rows(34, 45, 9),
    # Tables 4-6: one row per degree, columns run through the 12 signs.
    "moon": [[v(r, c) for c in range(7, 31)] for r in range(51, 81)],
    "sun": [[v(r, c) for c in range(7, 31)] for r in range(87, 117)],
    "time": [[v(r, c) for c in range(7, 19)] for r in range(123, 129)],
    # Table 7: "degree-sign" -> seconds, minutes, hours.
    "hourShare": {f"{v(r, 6)}-{v(r, 7)}": [v(r, 8), v(r, 9), v(r, 10)] for r in range(136, 203)},
}
with open("src/classical/tables.json", "w", encoding="utf8", newline="\n") as f:
    json.dump(data, f, separators=(",", ":"))
    f.write("\n")
