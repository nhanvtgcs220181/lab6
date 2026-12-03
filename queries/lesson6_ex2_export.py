import csv
import json
import os

input_csv = "/Users/anhquan/Documents/mongo-lab/lab6/data/british_pubs.csv"
output_json = "/Users/anhquan/Documents/mongo-lab/lab6/exports/scottish_pubs.json"

scottish_pubs = []
with open(input_csv, mode="r", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for row in reader:
        if row.get("address.Region") == "Scotland":
            doc = {
                "_id": row.get("_id"),
                "fsa_id": int(row["fsa_id"]) if row.get("fsa_id") and row["fsa_id"].isdigit() else row.get("fsa_id"),
                "name": row.get("name"),
                "address": {
                    "address": row.get("address.address"),
                    "city": row.get("address.city"),
                    "Postcode": row.get("address.Postcode"),
                    "Region": row.get("address.Region")
                },
                "local_authority": row.get("local_authority"),
                "contact": {
                    "phone": row.get("contact.phone"),
                    "fax": row.get("contact.fax")
                },
                "location": {
                    "latitude": float(row["location.latitude"]) if row.get("location.latitude") else None,
                    "longitude": float(row["location.longitude"]) if row.get("location.longitude") else None,
                    "easting": int(row["location.easting"]) if row.get("location.easting") and row["location.easting"].lstrip('-').isdigit() else None,
                    "northing": int(row["location.northing"]) if row.get("location.northing") and row["location.northing"].lstrip('-').isdigit() else None
                }
            }
            scottish_pubs.append(doc)

with open(output_json, mode="w", encoding="utf-8") as f:
    json.dump(scottish_pubs, f, indent=2)

file_size_kb = os.path.getsize(output_json) / 1024
print(f"Successfully exported {len(scottish_pubs)} Scottish pubs to {output_json} ({file_size_kb:.1f} KB)")

