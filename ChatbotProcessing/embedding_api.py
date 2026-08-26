from flask import Flask, request, jsonify
from sentence_transformers import SentenceTransformer


app = Flask(__name__)

MODEL_NAME = "all-MiniLM-L6-v2"

print("Loading embedding model...")
model = SentenceTransformer(MODEL_NAME)
print("Embedding model loaded.")


@app.route("/embed", methods=["POST"])
def generate_embedding():

    data = request.get_json()

    if not data or "text" not in data:
        return jsonify({
            "error": "Text is required"
        }), 400

    text = data["text"].strip()

    if not text:
        return jsonify({
            "error": "Text cannot be empty"
        }), 400

    embedding = model.encode(
        text,
        normalize_embeddings=True
    )

    return jsonify({
        "dimensions": len(embedding),
        "embedding": embedding.tolist()
    })


@app.route("/health", methods=["GET"])
def health():

    return jsonify({
        "status": "Embedding service is running"
    })


if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5001,
        debug=False
    )