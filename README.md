# 💼 Full-Stack Job Management System

A multi-role web application designed to connect job seekers (Users) with job posting entities (Vendors) and provide administrative oversight. The project follows a **monorepo structure**, utilizing a **Spring Boot** backend for a REST API and a **React/Vite** frontend for the user interface.

---

## 🚀 Key Features

The application supports three distinct user roles (`USER`, `VENDOR`, `ADMIN`).

### User (Applicant) Functionality
* **Job Viewing:** Applicants can view a list of all available jobs (retrieved from `/users/jobs`).
* **Job Application:** Users can apply for jobs via the dedicated `/apply/{userId}/{jobId}` endpoint, which creates an application with a default `PENDING` status.
* **User Registration:** New accounts can be created with the `USER` role via the `/register` route.

### Vendor (Job Poster) Functionality
* **Vendor Registration:** Can register an account with the `VENDOR` role.
* **Job Creation:** Vendors can create new job listings by first resolving their `userId` via email and then submitting the job to `/vendors/{vendorId}/jobs`.
* **Job Management:** Vendors have dedicated endpoints to retrieve, update, or delete only the jobs they have created.

### Admin Functionality
* **Full CRUD:** The `/admin` controller exposes endpoints for full Create, Read, Update, and Delete operations on Users, Vendors, Jobs, and Applications.
* **Application Status Update:** Admins (or other authorized parties) can update an application's status (e.g., to `ACCEPTED` or `REJECTED`) via `PUT /applications/{id}/status`.

---

## 🛠️ Technology Stack

| Component | Technology | Details |
| :--- | :--- | :--- |
| **Backend** | **Spring Boot** | Version 3.5.5, built with Java 17 and Maven. |
| | **Spring Security** | Used for form-based authentication, CORS, and CSRF disabling for API compatibility. |
| | **Spring Data JPA** | Utilizes models like `User`, `Job`, and `Application` for persistence. |
| **Database** | **MySQL** | Configured via `application.properties` with `jobsdb` schema and `ddl-auto=update` for automatic table creation. |
| **Frontend** | **React** | User interface library. |
| | **Vite** | Development server and build tool. |
| | **Axios** | HTTP client configured with `withCredentials: true` for session-based security cookies. |

---

## ⚙️ Local Setup and Installation

### 1. Prerequisites

You must have the following installed on your machine:
* Java Development Kit (JDK) 17 or higher
* Maven
* Node.js (LTS recommended) and npm
* A running **MySQL** database instance.

### 2. Backend Setup (`job-management-project/backend`)

1.  **Database Configuration:**
    * Create a MySQL database named `jobsdb`.
    * Open `job-management-project/backend/src/main/resources/application.properties` and update the `spring.datasource.password` property with your actual MySQL password.
2.  **Build and Run:** Navigate to the `backend` directory and run the Spring Boot application.
    ```bash
    cd job-management-project/backend
    mvn clean install
    mvn spring-boot:run
    ```
    The application will start on `http://localhost:8080`.

### 3. Frontend Setup (`job-management-project/frontend`)

1.  **Install Dependencies:** Navigate to the `frontend` directory and install dependencies.
    ```bash
    cd job-management-project/frontend
    npm install
    ```
2.  **Run Development Server:** Start the Vite development server. It is configured to automatically proxy all API calls from `/api` to the backend running on port 8080.
    ```bash
    npm run dev
    ```
    The frontend will be accessible at `http://localhost:5173`.

### 4. Authentication
* **Testing Hint:** The included `Login.jsx` suggests trying default credentials: `user / 12345`. You will need to **manually insert a user** with these details (email, password, and appropriate `ROLE_ID`) into your database.
    * *Note: Since the backend uses `NoOpPasswordEncoder` for development, the password should be stored as plain text (`12345`) in the database.*
* **Registration:** New users can be created at the `/register` route.

---

## 🌐 API Endpoints Summary

All endpoints are accessed via the `/api` proxy.

| Endpoint | Method | Controller | Description |
| :--- | :--- | :--- | :--- |
| `/api/users` | `POST` | `UserController` | Creates a new User (Applicant). |
| `/api/users/jobs` | `GET` | `UserController` | Retrieve all available Jobs. |
| `/api/users/apply/{userId}/{jobId}`| `POST` | `UserController` | Submit a job application. |
| `/api/vendors` | `POST` | `VendorController` | Creates a new Vendor (Job Poster). |
| `/api/vendors/{vendorId}/jobs` | `POST` | `VendorController` | Creates a new Job assigned to the vendor. |
| `/api/applications/user/{userId}`| `GET` | `ApplicationController` | Retrieve all applications submitted by a specific user. |
| `/api/admin/users`| `GET` | `AdminController` | Retrieve all Users (general access for Admin). |
| `/api/admin/jobs/{id}`| `DELETE` | `AdminController` | Delete any job from the system (Admin privilege). |