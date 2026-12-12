from .config import notion

def create_database(parent_page_id: str, db_title: str, properties: dict) -> str:
    db = notion.databases.create(
        parent={"type": "page_id", "page_id": parent_page_id},
        title=[{"type": "text", "text": {"content": db_title}}],
        properties=properties
    )
    print(f"Database '{db_title}' created: {db['id']}")
    return db["id"]
