import json
import psycopg2
from pathlib import Path


INPUT_FILE = Path("output/embedded_documents.json")


DB_HOST = "localhost"
DB_PORT = 5432
DB_NAME = "SmartServiceAI"
DB_USER = "postgres"
DB_PASSWORD = "nithish@01"


DOCUMENT_VERSION = "1.0"


def get_connection():

    return psycopg2.connect(
        host=DB_HOST,
        port=DB_PORT,
        database=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD
    )


def main():

    if not INPUT_FILE.exists():

        raise FileNotFoundError(
            f"File not found: {INPUT_FILE}"
        )

    with open(
        INPUT_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        chunks = json.load(file)

    if not chunks:

        print("No embeddings found.")

        return

    connection = get_connection()

    try:

        cursor = connection.cursor()

        # -------------------------------------------------
        # Group chunks by document type
        # -------------------------------------------------

        documents_by_type = {
            "Guest": [],
            "User": [],
            "Provider": []
        }

        for item in chunks:

            document_type = item["document_type"]

            if document_type not in documents_by_type:

                raise ValueError(
                    f"Unknown document type: {document_type}"
                )

            documents_by_type[
                document_type
            ].append(item)

        # -------------------------------------------------
        # Insert each document
        # -------------------------------------------------

        for document_type, document_chunks in documents_by_type.items():

            if not document_chunks:
                continue

            file_name = document_chunks[0]["file_name"]

            # Create document record
            cursor.execute(
                """
                INSERT INTO "Documents"
                (
                    "FileName",
                    "DocumentType",
                    "Version",
                    "Status",
                    "UploadedAt",
                    "ChunkCount"
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s,
                    NOW(),
                    %s
                )
                RETURNING "Id";
                """,
                (
                    file_name,
                    document_type,
                    DOCUMENT_VERSION,
                    "Active",
                    len(document_chunks)
                )
            )

            document_id = cursor.fetchone()[0]

            print()
            print(
                f"{document_type} document created."
            )

            print(
                f"Document Id: {document_id}"
            )

            print(
                f"File: {file_name}"
            )

            print(
                f"Chunks: {len(document_chunks)}"
            )

            # -------------------------------------------------
            # Insert chunks
            # -------------------------------------------------

            for index, item in enumerate(
                document_chunks
            ):

                embedding = item["embedding"]

                cursor.execute(
                    """
                    INSERT INTO "DocumentChunks"
                    (
                        "DocumentId",
                        "Section",
                        "Content",
                        "ChunkOrder",
                        "CreatedAt",
                        "Embedding"
                    )
                    VALUES
                    (
                        %s,
                        %s,
                        %s,
                        %s,
                        NOW(),
                        %s::vector
                    );
                    """,
                    (
                        document_id,
                        item["section"],
                        item["content"],
                        index + 1,
                        str(embedding)
                    )
                )

                print(
                    f"  Inserted chunk "
                    f"{index + 1}: "
                    f"{item['section']}"
                )

        # -------------------------------------------------
        # Commit everything
        # -------------------------------------------------

        connection.commit()

        print()
        print(
            "========================================"
        )
        print(
            "Knowledge ingestion completed successfully."
        )
        print(
            "========================================"
        )

        print(
            f"Total chunks inserted: {len(chunks)}"
        )

        cursor.close()

    except Exception as error:

        connection.rollback()

        print()
        print(
            "Error while inserting data:"
        )

        print(error)

    finally:

        connection.close()


if __name__ == "__main__":
    main()