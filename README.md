# Resident Management System (MVP)

## Overview

This is a full-stack web application designed to replace the inefficient Zalo/Excel-based system for managing apartment residents and their complaints. This MVP provides a centralized platform for residents to submit complaints and for the management board to track and resolve them.

## Key Features

- **User Authentication:** Secure JWT-based login for Residents and Admins.
- **Role-Based Access:** Distinct dashboards and permissions for Residents and Admins.
- **Complaint Submission:** Residents can create new complaints with a title and description.
- **Complaint Tracking:** Both Residents and Admins can track the status of complaints (Pending, In Progress, Resolved).
- **Admin Dashboard:** A centralized view for the management board to view all complaints and update their status.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Axios, Ant Design
- **Backend:** Node.js, Express, TypeScript, Prisma
- **Database:** PostgreSQL (run via Docker)

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- Docker Desktop

### Setup & Installation

1.  **Clone the repository:**

    ```bash
    git clone [your-github-repo-url]
    cd resident-management
    ```

2.  **Start the database:**

    ```bash
    docker-compose up -d
    ```

3.  **Set up the Backend:**

    ```bash
    cd server
    npm install
    # Create a .env file from .env.example and fill in your database URL
    cp .env.example .env
    npx prisma migrate dev
    npm run dev
    ```

    The server will be running on `http://localhost:5000`.

4.  **Set up the Frontend:**
    ```bash
    cd client
    npm install
    npm run dev
    ```
    The client will be running on `http://localhost:5173`.
