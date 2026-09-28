import json
import os
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT

root = Path(__file__).resolve().parents[1] / "public" / "catalog"
for data_path in root.rglob("specifications.json"):
    data = json.loads(data_path.read_text(encoding="utf-8"))
    if os.environ.get("PRODUCT_ONLY") and data.get("id") != os.environ["PRODUCT_ONLY"]:
        continue
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.65)
    section.bottom_margin = Inches(0.6)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)
    normal = doc.styles["Normal"]
    normal.font.name = "Aptos"
    normal.font.size = Pt(9)
    normal.font.color.rgb = RGBColor(44, 61, 57)
    title = doc.add_paragraph(style="Title")
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    title.add_run(data["title"])
    subtitle = doc.add_paragraph()
    subtitle.paragraph_format.space_after = Pt(8)
    run = subtitle.add_run(f"{data['category']}  |  {data['capacity']}")
    run.bold = True
    run.font.size = Pt(11)
    run.font.color.rgb = RGBColor(8, 112, 102)
    p = doc.add_paragraph(f"This specification sheet describes the {data['capacity']} model, its listed operating specifications, and the equipment included in the machine range. Confirm final configuration, utility requirements, price, and delivery details with the supplier before ordering.")
    p.paragraph_format.space_after = Pt(8)
    if data.get("dimensionNotice"):
        note = doc.add_paragraph()
        note.paragraph_format.space_after = Pt(8)
        run = note.add_run(data["dimensionNotice"])
        run.bold = True
        run.font.color.rgb = RGBColor(150, 89, 37)
    doc.add_heading("Product details", level=1)
    doc.add_paragraph(data["shortDescription"])
    doc.add_paragraph(data["details"])
    doc.add_heading("Specifications", level=1)
    table = doc.add_table(rows=1, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Light Shading Accent 1"
    table.rows[0].cells[0].text = "Specification"
    table.rows[0].cells[1].text = "Value"
    for key, value in data["specifications"]:
        cells = table.add_row().cells
        cells[0].text = key
        cells[1].text = value
        for cell in cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    doc.add_heading("Main components", level=1)
    doc.add_paragraph("  •  ".join(data["components"]))
    doc.add_heading("Product image gallery", level=1)
    doc.add_paragraph(f"The website model page contains a carousel with {len(data['gallery'])} images for this capacity. The image files are stored beside this document in the images folder.")
    for image in data["gallery"]:
        doc.add_paragraph(image["alt"], style="List Bullet")
    if data.get("imageNote"):
        note = doc.add_paragraph()
        note.paragraph_format.space_before = Pt(3)
        r = note.add_run(f"Image note: {data['imageNote']}")
        r.italic = True
        r.font.color.rgb = RGBColor(133, 94, 43)
    doc.add_heading("Price and enquiry", level=1)
    doc.add_paragraph(f"Listed price: {data['price']}. Confirm final configuration, delivery charges, and applicable taxes with the supplier before ordering.")
    output = data_path.parent / "specification.docx"
    doc.save(output)
    print(output)
