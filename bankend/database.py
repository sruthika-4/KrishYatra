import sqlite3


DATABASE = "krishyatra.db"


def get_connection():
    connection = sqlite3.connect(DATABASE)

    # Allows us to access columns by name
    connection.row_factory = sqlite3.Row

    return connection


def create_tables():

    connection = get_connection()

    cursor = connection.cursor()

    # ================= FARMERS =================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS farmers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            mobile TEXT UNIQUE NOT NULL
        )
    """)


    # ================= EQUIPMENT =================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS equipment (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            owner TEXT NOT NULL,
            location TEXT NOT NULL,
            price_per_hour REAL NOT NULL,
            rating REAL DEFAULT 0,
            condition TEXT,
            description TEXT,
            available INTEGER DEFAULT 1
        )
    """)


    # ================= BOOKINGS =================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            farmer_id INTEGER NOT NULL,
            equipment_id INTEGER NOT NULL,
            rental_date TEXT NOT NULL,
            duration INTEGER NOT NULL,
            total_amount REAL NOT NULL,
            status TEXT DEFAULT 'Confirmed',

            FOREIGN KEY (farmer_id)
                REFERENCES farmers(id),

            FOREIGN KEY (equipment_id)
                REFERENCES equipment(id)
        )
    """)


    # ================= PAYMENTS =================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS payments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id INTEGER NOT NULL,
            payment_method TEXT NOT NULL,
            amount REAL NOT NULL,
            transaction_id TEXT,
            status TEXT DEFAULT 'Completed',

            FOREIGN KEY (booking_id)
                REFERENCES bookings(id)
        )
    """)


    # ================= RATINGS =================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS ratings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id INTEGER NOT NULL,
            rating INTEGER NOT NULL,
            review TEXT,

            FOREIGN KEY (booking_id)
                REFERENCES bookings(id)
        )
    """)


    connection.commit()

    connection.close()


if __name__ == "__main__":

    create_tables()

    print("KrishYatra database created successfully! 🌾")