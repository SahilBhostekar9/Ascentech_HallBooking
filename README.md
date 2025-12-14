# Ascentech Hall Booking System

This project is a Hall Booking Data Entry website developed using a modern full-stack architecture, adhering to the requirements outlined in the Ascentech Interview Exercise.

**Architecture:**
* **Backend:** Python (Django) + Django REST Framework
* **Frontend:** React.js
* **Database:** PostgreSQL (PgSQL)
* **Configuration:** All credentials and sensitive data are loaded from a separate `.env` file, ensuring no hardcoding in the source code.
* **Operations:** All CRUD operations are performed via Django ORM.

## Prerequisites

Ensure you have the following installed on your system:

1.  **Python 3.8+**
2.  **Node.js / npm** (Node Package Manager)
3.  **PostgreSQL** (Self-hosted instance)
4.  **Git**

## Setup and Installation

Follow these steps to set up the backend and frontend components.

### Step 1: Database Setup

First, set up the PostgreSQL database instance.

1.  Open your PostgreSQL client (e.g., pgAdmin or psql).
2.  Create the database and a dedicated user:

    ```sql
    CREATE DATABASE hall_booking_db;
    CREATE USER myuser WITH PASSWORD 'mypassword';
    GRANT ALL PRIVILEGES ON DATABASE hall_booking_db TO myuser;
    ```
    *(Note: The credentials above must match those specified in your `.env` file.)*

### Step 2: Backend Setup (Django)

Navigate to the `backend/` directory in your terminal.

1.  **Create and Activate Virtual Environment:**
    ```bash
    # Create
    python -m venv venv
    
    # Activate (Windows)
    venv\Scripts\activate
    
    # Activate (Mac/Linux)
    source venv/bin/activate
    ```

2.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
    *(This installs Django, DRF, PostgreSQL adapter, and config readers.)*

3.  **Create `.env` Configuration File:**
    Create a file named **`.env`** inside the `backend/` directory (next to `manage.py`) and populate it with your specific database credentials.

    ```env
    # .env file content
    DEBUG=True
    SECRET_KEY=your-random-secret-key-here
    DB_NAME=hall_booking_db
    DB_USER=myuser
    DB_PASSWORD=mypassword
    DB_HOST=localhost
    DB_PORT=5432
    ```

4.  **Apply Migrations:**
    This creates the necessary tables (including the `Booking` model) in the PostgreSQL database.

    ```bash
    python manage.py makemigrations
    python manage.py migrate
    ```

5.  **Run Backend Server:**
    ```bash
    python manage.py runserver
    ```
    The API will be available at `http://127.0.0.1:8000`. Keep this terminal running.

### Step 3: Frontend Setup (React)

Open a **new** terminal window and navigate to the `frontend/` directory.

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Frontend Application:**
    ```bash
    npm start
    ```
    The frontend application will open in your browser at `http://localhost:3000`.

---

## Project Execution & Objectives

The application successfully meets all core objectives:

1.  **Display List of Bookings:** The root `/` path displays the table structure based on the provided reference image.
2.  **Accept Booking (Create):** The `/add` route provides a form to create new hall bookings.
3.  **Update/Delete Existing Booking (CRUD):** The list view provides **Edit** and **Delete** actions for existing entries.
4.  **Technology Stack:** Built using React, Python (Django), DRF, and PostgreSQL, leveraging Django ORM for all database interactions.
## 🎥 Loom Video Walkthrough

A complete walkthrough of the project explaining:

- Project structure
- Backend implementation using Django REST Framework
- REST API CRUD operations
- React frontend execution
- PostgreSQL data persistence

📌 Watch the video here:
👉 https://www.loom.com/share/ea928f3a007b431ba29c595a91a65f09
