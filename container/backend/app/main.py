from fastapi import FastAPI

app = FastAPI(title="AvitoLoader MVP API")

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/v1/products")
def list_products():
    return {"items": [], "note": "MVP endpoint stub"}

@app.post("/api/v1/publish/avito/{product_id}")
def publish_avito(product_id: int):
    return {"product_id": product_id, "status": "queued_for_avito_publish"}

@app.post("/api/v1/publish/telegram/{product_id}")
def publish_telegram(product_id: int):
    return {"product_id": product_id, "status": "queued_for_telegram_publish"}
