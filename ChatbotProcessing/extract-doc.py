from docx import Document
from pathlib import Path
import json
import re


INPUT_FOLDER = Path("input")
OUTPUT_FILE = Path("output/document_sections.json")


DOCUMENT_TYPES = {
    "Guest.docx": "Guest",
    "User.docx": "User",
    "Provider.docx": "Provider"
}


def clean_text(text):

    text = text.replace("\xa0", " ")

    text = re.sub(
        r"\s+",
        " ",
        text
    )

    return text.strip()


def is_section_heading(text):

    # Examples:
    # 1. About Smart Services
    # 2. User Account
    # 3. Booking a Service
    # 10. Payments

    pattern = r"^\d+(?:\.\d+)?\.?\s+.+$"

    return re.match(
        pattern,
        text
    ) is not None


def extract_document(file_path, document_type):

    document = Document(file_path)

    sections = []

    current_section = None
    current_content = []

    for paragraph in document.paragraphs:

        text = clean_text(
            paragraph.text
        )

        if not text:
            continue

        if is_section_heading(text):

            # Save previous section
            if current_section is not None:

                content = "\n".join(
                    current_content
                ).strip()

                if content:

                    sections.append({
                        "document_type": document_type,
                        "file_name": file_path.name,
                        "section": current_section,
                        "content": content
                    })

            # Start new section
            current_section = text
            current_content = []

        else:

            if current_section is None:

                current_section = "Introduction"

            current_content.append(text)

    # Save final section
    if current_section is not None:

        content = "\n".join(
            current_content
        ).strip()

        if content:

            sections.append({
                "document_type": document_type,
                "file_name": file_path.name,
                "section": current_section,
                "content": content
            })

    return sections


def main():

    if not INPUT_FOLDER.exists():

        raise FileNotFoundError(
            f"Input folder not found: {INPUT_FOLDER}"
        )

    all_sections = []

    for file_name, document_type in DOCUMENT_TYPES.items():

        file_path = INPUT_FOLDER / file_name

        if not file_path.exists():

            raise FileNotFoundError(
                f"Document not found: {file_path}"
            )

        print()
        print(
            f"Processing: {file_name}"
        )

        sections = extract_document(
            file_path,
            document_type
        )

        print(
            f"Sections extracted: {len(sections)}"
        )

        all_sections.extend(
            sections
        )

    OUTPUT_FILE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            all_sections,
            file,
            ensure_ascii=False,
            indent=2
        )

    print()
    print(
        "Document extraction completed."
    )

    print(
        f"Total sections extracted: "
        f"{len(all_sections)}"
    )

    print(
        f"Output: {OUTPUT_FILE}"
    )

    print()

    for document_type in DOCUMENT_TYPES.values():

        count = sum(
            1
            for section in all_sections
            if section["document_type"] == document_type
        )

        print(
            f"{document_type}: {count} sections"
        )


if __name__ == "__main__":
    main()