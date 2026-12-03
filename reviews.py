import serpapi
import json
import os
from pathlib import Path

client = serpapi.Client(api_key=os.environ["SERPAPI_KEY"])

params = {
    "engine": "google_maps_reviews",
    "data_id": "0x412a9d9c4fc610c5:0x8441d0e9e9ee6c47",
    "hl": "uk",
    "num": 60,
    "sort_by": "newestFirst"
}

all_reviews = []

while True:
    results = client.search(params).as_dict()

    if "error" in results:
        raise RuntimeError(results["error"])

    all_reviews.extend(results.get("reviews", []))

    print(f"Отримано відгуків: {len(all_reviews)}")

    token = results.get("serpapi_pagination", {}).get("next_page_token")

    if not token:
        break

    params["next_page_token"] = token

# Присвоюємо кожному відгуку унікальний порядковий номер
for index, review in enumerate(all_reviews, start=1):
    review["position"] = index

path = Path(__file__).resolve().parent / "reviews.json"

with open(path, "w", encoding="utf-8") as file:
    json.dump(
        {"reviews": all_reviews},
        file,
        ensure_ascii=False,
        indent=4
    )

print(f"Збережено відгуків: {len(all_reviews)}")