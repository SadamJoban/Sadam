import html
import json
import sys
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


def register_fonts():
    font_dir = Path(r"C:\Windows\Fonts")
    candidates = {
        "ResumeBody": font_dir / "arial.ttf",
        "ResumeBodyBold": font_dir / "arialbd.ttf",
        "ResumeDisplay": font_dir / "georgia.ttf",
        "ResumeDisplayBold": font_dir / "georgiab.ttf",
    }
    for name, path in candidates.items():
        if path.exists():
            try:
                pdfmetrics.registerFont(TTFont(name, str(path)))
            except Exception:
                pass
    if "ResumeBody" not in pdfmetrics.getRegisteredFontNames():
        pdfmetrics.registerFontFamily("Helvetica", normal="Helvetica", bold="Helvetica-Bold")
        return "Helvetica", "Helvetica-Bold", "Helvetica", "Helvetica-Bold"
    return (
        "ResumeBody",
        "ResumeBodyBold" if "ResumeBodyBold" in pdfmetrics.getRegisteredFontNames() else "ResumeBody",
        "ResumeDisplay" if "ResumeDisplay" in pdfmetrics.getRegisteredFontNames() else "ResumeBody",
        "ResumeDisplayBold" if "ResumeDisplayBold" in pdfmetrics.getRegisteredFontNames() else "ResumeBodyBold",
    )


def normalize_text(value):
    text = str(value or "")
    replacements = {
        "–": "-", "—": "-", "−": "-", "·": " | ", "•": "-",
        "’": "'", "‘": "'", "“": '"', "”": '"', "…": "...",
        "↗": ">", "↓": "", "₹": "INR", "\u00a0": " ",
    }
    for source, target in replacements.items():
        text = text.replace(source, target)
    return text


def paragraph(value, style):
    return Paragraph(html.escape(normalize_text(value), quote=False), style)


def on_page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#D4AF37"))
    canvas.setLineWidth(1.2)
    canvas.line(15 * mm, A4[1] - 10 * mm, A4[0] - 15 * mm, A4[1] - 10 * mm)
    canvas.setStrokeColor(colors.HexColor("#D7DFE9"))
    canvas.setLineWidth(0.5)
    canvas.line(15 * mm, 12 * mm, A4[0] - 15 * mm, 12 * mm)
    canvas.setFillColor(colors.HexColor("#687280"))
    canvas.setFont(doc.body_font, 7)
    canvas.drawString(15 * mm, 7.5 * mm, "SADAMHUSEN JOBAN  |  MR. CAPITAL")
    canvas.drawRightString(A4[0] - 15 * mm, 7.5 * mm, f"{doc.page}")
    canvas.restoreState()


def build(data, target):
    body_font, bold_font, display_font, display_bold = register_fonts()
    doc = SimpleDocTemplate(
        str(target), pagesize=A4, title=f"{data['personal']['name']} - Resume",
        author=data["personal"]["name"], subject="Professional resume",
        leftMargin=15 * mm, rightMargin=15 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
        allowSplitting=1,
    )
    doc.body_font = body_font
    navy, blue, gold = colors.HexColor("#081A2C"), colors.HexColor("#0B2D68"), colors.HexColor("#B99220")
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Name", fontName=display_bold, fontSize=22, leading=25, textColor=navy, spaceAfter=2))
    styles.add(ParagraphStyle(name="Brand", fontName=bold_font, fontSize=8, leading=10, textColor=gold, spaceAfter=3, uppercase=True))
    styles.add(ParagraphStyle(name="Role", fontName=body_font, fontSize=8.1, leading=11, textColor=blue))
    styles.add(ParagraphStyle(name="Contact", fontName=body_font, fontSize=7.6, leading=10, textColor=colors.HexColor("#405065")))
    styles.add(ParagraphStyle(name="Section", fontName=bold_font, fontSize=9, leading=11, textColor=blue, spaceBefore=8, spaceAfter=4, keepWithNext=True))
    styles.add(ParagraphStyle(name="BodyResume", fontName=body_font, fontSize=8.1, leading=11.2, textColor=colors.HexColor("#283747"), spaceAfter=2))
    styles.add(ParagraphStyle(name="SmallResume", fontName=body_font, fontSize=7.3, leading=9.3, textColor=colors.HexColor("#566477"), spaceAfter=1))
    styles.add(ParagraphStyle(name="RoleTitle", fontName=bold_font, fontSize=8.2, leading=10.3, textColor=navy))
    styles.add(ParagraphStyle(name="DateResume", fontName=body_font, fontSize=7.2, leading=9, textColor=colors.HexColor("#687280"), alignment=TA_RIGHT))
    styles.add(ParagraphStyle(name="BulletResume", parent=styles["BodyResume"], leftIndent=10, firstLineIndent=-7, bulletIndent=0, spaceAfter=1))
    styles.add(ParagraphStyle(name="SkillResume", fontName=body_font, fontSize=7.35, leading=9.4, textColor=colors.HexColor("#344355"), spaceAfter=0))

    story = []
    mark_path = Path("public/images/sj-mark.png")
    if mark_path.exists():
        mark = Image(str(mark_path), width=17 * mm, height=17 * mm)
        identity = [
            paragraph(data["personal"]["name"], styles["Name"]),
            paragraph(data["personal"]["brand"], styles["Brand"]),
            paragraph(data["personal"]["roleLine"], styles["Role"]),
        ]
        header = Table([[mark, identity]], colWidths=[20 * mm, doc.width - 20 * mm])
        header.setStyle(TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 5), ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]))
        story.append(header)
    else:
        story.extend([paragraph(data["personal"]["name"], styles["Name"]), paragraph(data["personal"]["brand"], styles["Brand"]), paragraph(data["personal"]["roleLine"], styles["Role"])])

    email = html.escape(normalize_text(data["personal"]["email"]))
    phone = html.escape(normalize_text(data["personal"]["phone"]))
    contact = f'<link href="mailto:{email}" color="#0B2D68">{email}</link>  |  {phone}  |  {html.escape(normalize_text(data["personal"]["location"]))}'
    story.extend([Spacer(1, 5), Paragraph(contact, styles["Contact"]), Spacer(1, 4), HRFlowable(width="100%", thickness=0.7, color=colors.HexColor("#D4AF37"), spaceAfter=5)])

    story.extend([paragraph("Professional profile", styles["Section"]), paragraph(data["personal"]["summary"], styles["BodyResume"])])
    story.extend([paragraph("Professional experience", styles["Section"])])
    for role in data["experience"]:
        role_table = Table([[
            paragraph(f"{role['organization']} - {role['role']}", styles["RoleTitle"]),
            paragraph(role["period"], styles["DateResume"]),
        ]], colWidths=[doc.width * 0.72, doc.width * 0.28])
        role_table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
        block = [role_table, paragraph(role["summary"], styles["SmallResume"])]
        block.extend(Paragraph(html.escape(normalize_text(item), quote=False), styles["BulletResume"], bulletText="-") for item in role["contributions"])
        story.append(KeepTogether(block))

    story.extend([paragraph("Selected practical and experimental work", styles["Section"])])
    for project in data["projects"]:
        label = project["stage"].title()
        story.append(KeepTogether([
            Paragraph(f'<font name="{bold_font}" color="#081A2C">{html.escape(normalize_text(project["title"]))}</font>  <font size="6.8" color="#B99220">{html.escape(label)}</font>', styles["BodyResume"]),
            paragraph(project["description"], styles["SmallResume"]),
        ]))

    story.extend([paragraph("Skills and capabilities", styles["Section"])])
    skill_cells = []
    priority_skills = data["skills"][:6]
    for index in range(0, len(priority_skills), 2):
        row = []
        for skill in priority_skills[index:index + 2]:
            row.append(Paragraph(
                f'<font name="{bold_font}" color="#081A2C">{html.escape(normalize_text(skill["title"]))}</font><br/>'
                f'<font color="#566477">{html.escape(normalize_text(skill["description"]))}</font>',
                styles["SkillResume"],
            ))
        if len(row) == 1:
            row.append("")
        skill_cells.append(row)
    skill_table = Table(skill_cells, colWidths=[doc.width * 0.5 - 4, doc.width * 0.5 - 4], hAlign="LEFT")
    skill_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7), ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6), ("LINEBELOW", (0, 0), (-1, -1), 0.35, colors.HexColor("#D7DFE9")),
    ]))
    story.extend([skill_table, PageBreak(), paragraph("Additional skills and capabilities", styles["Section"])])

    skill_cells = []
    additional_skills = data["skills"][6:]
    for index in range(0, len(additional_skills), 2):
        row = []
        for skill in additional_skills[index:index + 2]:
            row.append(Paragraph(
                f'<font name="{bold_font}" color="#081A2C">{html.escape(normalize_text(skill["title"]))}</font><br/>'
                f'<font color="#566477">{html.escape(normalize_text(skill["description"]))}</font>',
                styles["SkillResume"],
            ))
        if len(row) == 1:
            row.append("")
        skill_cells.append(row)
    skill_table = Table(skill_cells, colWidths=[doc.width * 0.5 - 4, doc.width * 0.5 - 4], hAlign="LEFT")
    skill_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7), ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6), ("LINEBELOW", (0, 0), (-1, -1), 0.35, colors.HexColor("#D7DFE9")),
    ]))
    story.extend([skill_table, paragraph("Tools and platforms", styles["Section"])])

    tool_rows = []
    for index in range(0, len(data["tools"]), 2):
        row = []
        for group in data["tools"][index:index + 2]:
            title = html.escape(normalize_text(group["group"]))
            items = html.escape(normalize_text(", ".join(group["items"])))
            row.append(Paragraph(f'<font name="{bold_font}" color="#081A2C">{title}</font><br/><font color="#566477">{items}</font>', styles["SmallResume"]))
        if len(row) == 1:
            row.append("")
        tool_rows.append(row)
    tool_table = Table(tool_rows, colWidths=[doc.width * 0.5 - 4, doc.width * 0.5 - 4], hAlign="LEFT")
    tool_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7), ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5), ("LINEBELOW", (0, 0), (-1, -1), 0.35, colors.HexColor("#D7DFE9")),
    ]))
    story.extend([tool_table, paragraph("Education", styles["Section"])])
    for item in data["education"]:
        story.append(KeepTogether([
            Paragraph(f'<font name="{bold_font}" color="#081A2C">{html.escape(normalize_text(item["title"]))}</font>  <font color="#526274">| {html.escape(normalize_text(item["institution"]))}</font>', styles["BodyResume"]),
            paragraph(item["date"], styles["SmallResume"]), paragraph(item["result"], styles["SmallResume"]),
        ]))
    story.append(paragraph("Certification", styles["Section"]))
    for item in data["certifications"]:
        story.append(KeepTogether([
            Paragraph(f'<font name="{bold_font}" color="#081A2C">{html.escape(normalize_text(item["title"]))}</font>  <font color="#526274">| {html.escape(normalize_text(item["issuer"]))}</font>', styles["SmallResume"]),
            paragraph(f'{item["date"]} - {item["result"]}', styles["SmallResume"]),
        ]))
    story.extend([paragraph("Languages", styles["Section"]), paragraph(", ".join(data["personal"]["languages"]), styles["BodyResume"])])

    target.parent.mkdir(parents=True, exist_ok=True)
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)


if __name__ == "__main__":
    payload = json.load(sys.stdin)
    output_path = Path("public/documents/sadam-joban-resume.pdf")
    build(payload, output_path)
    print(f"Generated {output_path}")
