from pypdf import PdfReader
import os

pdf_path = r"d:\vignesh's\VIGNESH N RESUME .pdf"
print("path:", pdf_path)
print("exists:", os.path.exists(pdf_path))
reader = PdfReader(pdf_path)
print("pages:", len(reader.pages))
text = "\n".join(page.extract_text() or "" for page in reader.pages)
print(text[:20000])
