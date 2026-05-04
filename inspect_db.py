"""Inspect the persistent ChromaDB built by build_db.py."""

import chromadb

client = chromadb.PersistentClient("./chroma_db")

print(client.list_collections())
