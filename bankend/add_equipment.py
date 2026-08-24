from database import get_connection, create_tables


# Make sure all tables exist
create_tables()

connection = get_connection()
cursor = connection.cursor()


equipment_data = [
    (
        "Mahindra Tractor",
        "Tractor",
        "Ramesh Kumar",
        "Guntur",
        700,
        4.8,
        "Excellent",
        "45 HP tractor suitable for ploughing and general farm work"
    ),
    (
        "Rotavator",
        "Soil Preparation",
        "Suresh Reddy",
        "Vijayawada",
        500,
        4.6,
        "Good",
        "Useful for preparing soil before sowing"
    ),
    (
        "Seed Drill",
        "Sowing",
        "Lakshmi Farms",
        "Tenali",
        400,
        4.7,
        "Excellent",
        "Machine for accurate and efficient seed sowing"
    ),
    (
        "Combine Harvester",
        "Harvesting",
        "Krishna Agriculture",
        "Guntur",
        1200,
        4.9,
        "Excellent",
        "Suitable for large-scale crop harvesting"
    ),
    (
        "Power Tiller",
        "Tillage",
        "Ravi Farmers Group",
        "Mangalagiri",
        450,
        4.5,
        "Good",
        "Compact machine suitable for small farms"
    ),
    (
        "Battery Sprayer",
        "Crop Protection",
        "Green Fields",
        "Amaravati",
        250,
        4.4,
        "Good",
        "Battery-powered sprayer for pesticides and fertilizers"
    )
]


for equipment in equipment_data:

    cursor.execute("""
        INSERT INTO equipment
        (
            name,
            category,
            owner,
            location,
            price_per_hour,
            rating,
            condition,
            description
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, equipment)


connection.commit()
connection.close()

print("Equipment added successfully! 🚜🌾")