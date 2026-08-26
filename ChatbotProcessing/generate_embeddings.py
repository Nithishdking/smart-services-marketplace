from sentence_transformers import SentenceTransformer
from pathlib import Path
import json
import re


INPUT_FILE = Path("output/document_sections.json")
OUTPUT_FILE = Path("output/embedded_documents.json")

MODEL_NAME = "all-MiniLM-L6-v2"


def extract_keywords(document_type, section, content):

    text = f"{document_type} {section} {content}".lower()

    words = re.findall(
        r"\b[a-zA-Z][a-zA-Z]+\b",
        text
    )

    stop_words = {
        "the", "and", "for", "are", "can", "you",
        "your", "with", "from", "this", "that",
        "when", "where", "what", "how", "use",
        "using", "into", "through", "their", "they",
        "will", "should", "about", "available",
        "section", "service", "services"
    }

    keywords = []

    for word in words:

        if len(word) < 4:
            continue

        if word in stop_words:
            continue

        if word not in keywords:
            keywords.append(word)

    return keywords[:25]


def create_embedding_text(
    document_type,
    section,
    content
):

    keywords = extract_keywords(
        document_type,
        section,
        content
    )

    keyword_text = ", ".join(keywords)

    return f"""
Document Type: {document_type}

Section: {section}

Topics and keywords:
{keyword_text}

Content:
{content}
""".strip()


def main():

    if not INPUT_FILE.exists():

        raise FileNotFoundError(
            f"Input file not found: {INPUT_FILE}"
        )

    print("Loading embedding model...")

    model = SentenceTransformer(
        MODEL_NAME
    )

    with open(
        INPUT_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        sections = json.load(file)

    print(
        f"Sections found: {len(sections)}"
    )

    # Remove empty sections
    sections = [
        section
        for section in sections
        if section.get("content", "").strip()
    ]

    embedding_texts = []

    for section in sections:

        embedding_text = create_embedding_text(
            section["document_type"],
            section["section"],
            section["content"]
        )

        embedding_texts.append(
            embedding_text
        )

    print("Generating embeddings...")

    embeddings = model.encode(
        embedding_texts,
        normalize_embeddings=True
    )

    output = []

    for section, embedding, embedding_text in zip(
        sections,
        embeddings,
        embedding_texts
    ):

        output.append({
            "document_type": section["document_type"],
            "file_name": section["file_name"],
            "section": section["section"],
            "content": section["content"],
            "embedding_text": embedding_text,
            "embedding": embedding.tolist()
        })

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
            output,
            file,
            ensure_ascii=False,
            indent=2
        )

    print()
    print(
        "Embedding generation completed."
    )

    print(
        f"Output: {OUTPUT_FILE}"
    )

    print(
        f"Total embeddings: {len(output)}"
    )

    if output:

        print(
            f"Embedding dimensions: "
            f"{len(output[0]['embedding'])}"
        )

    print()
    print("Documents processed:")

    for document_type in [
        "Guest",
        "User",
        "Provider"
    ]:

        count = sum(
            1
            for item in output
            if item["document_type"] == document_type
        )

        print(
            f"{document_type}: {count}"
        )


if __name__ == "__main__":
    main()