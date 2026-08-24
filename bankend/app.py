from flask import Flask, jsonify
from database import get_connection, create_tables

app = Flask(__name__)
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return response

# Create database tables when the backend starts
create_tables()


@app.route("/")
def home():
    return "KrishYatra Backend is Running! 🚜🌾"


@app.route("/api/test")
def test():
    return {
        "success": True,
        "message": "KrishYatra API is working!"
    }


# ================= EQUIPMENT API =================

@app.route("/api/equipment", methods=["GET"])
def get_equipment():

    connection = get_connection()

    cursor = connection.cursor()

    cursor.execute("""
        SELECT *
        FROM equipment
        WHERE available = 1
    """)

    equipment = cursor.fetchall()

    connection.close()

    equipment_list = []

    for item in equipment:

        equipment_list.append({
            "id": item["id"],
            "name": item["name"],
            "category": item["category"],
            "owner": item["owner"],
            "location": item["location"],
            "price_per_hour": item["price_per_hour"],
            "rating": item["rating"],
            "condition": item["condition"],
            "description": item["description"],
            "available": bool(item["available"])
        })

    return jsonify(equipment_list)


if __name__ == "__main__":
    app.run(debug=True)