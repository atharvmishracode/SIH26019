"""
Seeds the database with everything needed for the demo:
  - 8 districts (stats from CSV + geometry from GeoJSON)
  - 3 demo login users, one per role
  - a handful of static innovation-portal challenges

Run once after setting up the DB:
    python seed.py

Safe to re-run — it clears and re-inserts each table.
"""
import json
import csv

from database import SessionLocal, Base, engine
from models import District, User, InnovationChallenge
from auth import hash_password

Base.metadata.create_all(bind=engine)
db = SessionLocal()


def seed_districts():
    with open("./data/districts.geojson") as f:
        geo = json.load(f)
    geometry_by_id = {
        feat["properties"]["district_id"]: feat["geometry"]
        for feat in geo["features"]
    }

    db.query(District).delete()

    with open("./data/districts_stats.csv") as f:
        reader = csv.DictReader(f)
        for row in reader:
            did = int(row["district_id"])
            district = District(
                id=did,
                name=row["district_name"],
                geometry=geometry_by_id.get(did, {}),
                land_use_pct=float(row["land_use_pct"]),
                agri_to_urban_rate=float(row["agri_to_urban_rate"]),
                dispute_score=float(row["dispute_score"]),
                climate_risk=float(row["climate_risk"]),
                population_density=float(row["population_density"]),
            )
            db.add(district)
    db.commit()
    print(f"Seeded {db.query(District).count()} districts")


def seed_users():
    db.query(User).delete()
    demo_users = [
        {"name": "Demo Researcher", "email": "researcher@demo.gov", "password": "demo123", "role": "researcher"},
        {"name": "Demo Policymaker", "email": "policymaker@demo.gov", "password": "demo123", "role": "policymaker"},
        {"name": "Demo Public User", "email": "public@demo.gov", "password": "demo123", "role": "public"},
    ]
    for u in demo_users:
        user = User(
            name=u["name"],
            email=u["email"],
            password_hash=hash_password(u["password"]),
            role=u["role"],
        )
        db.add(user)
    db.commit()
    print(f"Seeded {len(demo_users)} demo users (password for all: demo123)")


def seed_innovation_challenges():
    db.query(InnovationChallenge).delete()
    challenges = [
        {
            "title": "Predictive land dispute modeling",
            "description": "Use historical dispute records + land-use change data to predict dispute hotspots before they escalate.",
            "tags": "ml,research",
        },
        {
            "title": "Satellite-based encroachment detection",
            "description": "Apply change-detection on satellite imagery to flag unauthorized land-use changes near protected/agricultural zones.",
            "tags": "remote-sensing,cv",
        },
        {
            "title": "ULPIN-linked dispute resolution tracker",
            "description": "Build a public dashboard tracking dispute resolution timelines linked to Unique Land Parcel Identification Numbers.",
            "tags": "policy,transparency",
        },
        {
            "title": "Climate-risk-adjusted land valuation",
            "description": "Research how climate risk scores should factor into official land valuation and insurance models.",
            "tags": "research,climate",
        },
    ]
    for c in challenges:
        db.add(InnovationChallenge(**c))
    db.commit()
    print(f"Seeded {len(challenges)} innovation challenges")


if __name__ == "__main__":
    seed_districts()
    seed_users()
    seed_innovation_challenges()
    db.close()
    print("\nSeed complete. Demo login credentials (password: demo123):")
    print("  researcher@demo.gov")
    print("  policymaker@demo.gov")
    print("  public@demo.gov")
