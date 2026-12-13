"""Join a local crawl graph to one historical GSC Pages.csv export by path."""
import argparse
import csv
import json
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

parser = argparse.ArgumentParser()
parser.add_argument("graph", type=Path)
parser.add_argument("pages", type=Path)
parser.add_argument("report", type=Path)
args = parser.parse_args()
crawl = json.loads(args.graph.read_text(encoding="utf8"))
with args.pages.open(encoding="utf-8-sig", newline="") as source:
    performance = {}
    for row in csv.DictReader(source):
        route = urlsplit(row["Top pages"]).path
        if route in performance:
            raise ValueError("Conflicting history for path " + route)
        performance[route] = row

def classify(route):
    if route == "/":
        return "Home"
    if route == "/services/":
        return "Service directory"
    if route.startswith("/services/"):
        return "Service"
    if route in {"/terms/", "/privacy-policy/", "/about/", "/contact/"}:
        return "Information"
    return "City" if route.count("/") == 3 else "State or DC"

book = Workbook()
summary = book.active
summary.title = "Read first"
sheet = book.create_sheet("All paths")
sheet.append(["Path", "Page type", "Clicks from home", "Linking pages", "City peer links",
              "Old GSC status", "Old clicks", "Old impressions", "Old CTR", "Old avg position",
              "Review group", "Local source"])
counts = Counter()
depths = Counter()
for page in crawl:
    route = page["path"]
    data = performance.get(route)
    clicks = impressions = ctr = rank = None
    group = "Collect new data"
    if data:
        clicks, impressions = int(data["Clicks"]), int(data["Impressions"])
        ctr = clicks / impressions if impressions else None
        rank = float(data["Position"])
        group = "Monitor"
        if impressions >= 100:
            group = "Review search intent" if rank > 20 else "Review CTR" if rank <= 10 else "Review positions 11-20"
    counts[group] += 1
    depths[page["depth"]] += 1
    sheet.append([route, classify(route), page["depth"], page["inbound"], page["cityLinks"],
                  "Reported" if data else "Absent from export", clicks, impressions, ctr, rank,
                  group, page["officialGuide"] or None])
    if data:
        sheet.cell(sheet.max_row, 9).number_format = "0.00%"
        sheet.cell(sheet.max_row, 10).number_format = "0.00"
summary.append(["Local crawl and historical performance", "How to interpret this report"])
summary.append(["Scope", "The crawl checks local HTML. Google indexing, live rankings and AI citations are unknown."])
summary.append(["Historical source", args.pages.parent.name + " / Pages.csv"])
summary.append(["Matching", "Only paths are compared. All GSC numbers refer to the old property. Empty metrics indicate no exported row."])
summary.append(["Clicks from home", "Smallest number of HTML links needed to reach the page from the homepage."])
summary.append(["Linking pages", "Distinct other pages linking to this path, including site navigation. City peer links count only other city pages."])
summary.append(["Suggested review", "Use current data before making ranking decisions. Groups use historical impressions of at least 100 and average position bands of up to 10, over 10 through 20, and over 20."])
summary.append(["Total paths", len(crawl)])
for depth, total in sorted(depths.items()):
    summary.append([f"Depth {depth}", total])
for group, total in counts.items():
    summary.append([group, total])
for tab, widths in [(summary, [42, 98]), (sheet, [48, 21, 21, 19, 19, 24, 15, 21, 15, 22, 29, 66])]:
    for idx, width in enumerate(widths, 1):
        tab.column_dimensions[get_column_letter(idx)].width = width
    for cell in tab[1]:
        cell.font = Font(color="FFFFFF", bold=True)
        cell.fill = PatternFill("solid", fgColor="104C63")
    tab.row_dimensions[1].height = 26
for row in summary.iter_rows(min_row=2):
    summary.row_dimensions[row[0].row].height = 40
    for cell in row:
        cell.alignment = Alignment(wrap_text=True, vertical="center")
sheet.freeze_panes = "C2"
sheet.auto_filter.ref = sheet.dimensions
book.save(args.report)
with args.report.open("rb") as source:
    assert load_workbook(source, read_only=True)["All paths"].max_row == len(crawl) + 1
print(depths, counts)
