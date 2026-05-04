"""Run a sample query against the persistent ChromaDB."""

import chromadb

client = chromadb.PersistentClient("./chroma_db")
collection = client.get_collection("roster_2026")

results = collection.query(
    query_texts=["Who is the backup quarterback?"],
    n_results=2,
)

print(results)
