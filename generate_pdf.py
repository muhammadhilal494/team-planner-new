import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Preformatted, Spacer, PageBreak
)
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from xml.sax.saxutils import escape

OUTPUT = "Muhammad-Hilal-Team-Planner-Source-Code.pdf"

EXTENSIONS = {
    ".ts", ".tsx", ".js", ".jsx", ".css", ".scss",
    ".json", ".html", ".md", ".mjs", ".cjs",
    ".yml", ".yaml", ".svg"
}

EXCLUDE_DIRS = {
    "node_modules", ".next", ".git", ".vercel",
    "dist", "build", "coverage", "__pycache__"
}

EXCLUDE_FILES = {
    "package-lock.json", "pnpm-lock.yaml",
    "yarn.lock", ".env", ".env.local"
}

doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    rightMargin=15*mm,
    leftMargin=15*mm,
    topMargin=15*mm,
    bottomMargin=15*mm
)

styles = getSampleStyleSheet()

title = ParagraphStyle(
    "TitleCustom", parent=styles["Title"],
    alignment=TA_CENTER, fontSize=19, spaceAfter=10
)

heading = ParagraphStyle(
    "FileHeading", parent=styles["Heading2"],
    fontSize=10, spaceBefore=12, spaceAfter=5
)

story = [
    Paragraph("TEAM PLANNER", title),
    Paragraph("Complete Project Source Code", styles["Heading2"]),
    Paragraph("Developer: Muhammad Hilal", styles["Normal"]),
    Spacer(1, 15)
]

for root, dirs, files in os.walk("."):
    dirs[:] = sorted(
        d for d in dirs
        if d not in EXCLUDE_DIRS and not d.startswith(".")
    )

    for filename in sorted(files):
        if filename in EXCLUDE_FILES or filename.startswith(".env"):
            continue

        ext = os.path.splitext(filename)[1].lower()
        if ext not in EXTENSIONS:
            continue

        path = os.path.join(root, filename)

        try:
            with open(path, "r", encoding="utf-8") as f:
                content = f.read()
        except (UnicodeDecodeError, OSError):
            continue

        story.append(Paragraph(escape(path), heading))

        lines = []
        for line in content.splitlines():
            while len(line) > 105:
                lines.append(line[:105])
                line = line[105:]
            lines.append(line)

        story.append(Preformatted(
            escape("\n".join(lines)),
            ParagraphStyle(
                "Code",
                fontName="Courier",
                fontSize=6.5,
                leading=8,
                leftIndent=4,
                rightIndent=4
            )
        ))
        story.append(Spacer(1, 8))

doc.build(story)
print(f"PDF created successfully: {OUTPUT}")
