# PrimeTrade.ai Backend Engineering Assessment

A secure, scalable, and modular REST API ecosystem built with **Node.js**, **Express.js**, and **SQLite**. The application implements industry-standard backend engineering practices including authentication, authorization, protected resource management, centralized error handling, and layered architecture.

The project also includes a lightweight Single Page Application (SPA) client for quick testing and demonstration of API workflows.

---

## 🚀 Key Features

* JWT-based Authentication
* Role-Based Access Control (RBAC)
* Secure Password Hashing with bcryptjs
* RESTful API Design
* Layered Architecture
* SQLite Relational Database
* Centralized Error Handling
* Protected Routes & Middleware
* API Versioning (`/api/v1`)
* Interactive Frontend Test Client
* Scalable Project Structure

---

## 🏗️ Architecture Overview

The application follows a layered architecture pattern that separates routing, business logic, middleware, and data access responsibilities.

```text
📦 primetrade-backend-assignment
┣ 📂 config
┃ ┗ 📜 db.js
┣ 📂 controllers
┃ ┣ 📜 authController.js
┃ ┗ 📜 taskController.js
┣ 📂 middleware
┃ ┗ 📜 authMiddleware.js
┣ 📂 models
┃ ┣ 📜 User.js
┃ ┗ 📜 Task.js
┣ 📂 routes
┃ ┗ 📂 v1
┃   ┣ 📜 authRoutes.js
┃   ┗ 📜 taskRoutes.js
┣ 📜 .env
┣ 📜 .gitignore
┣ 📜 index.html
┗ 📜 server.js
```

### Layer Responsibilities

| Layer       | Responsibility                                     |
| ----------- | -------------------------------------------------- |
| Routes      | Maps HTTP requests to controllers                  |
| Controllers | Contains business logic and request handling       |
| Models      | Handles database operations and queries            |
| Middleware  | Authentication, authorization, and security checks |
| Config      | Database initialization and environment setup      |

---

## 🛠️ Technology Stack

### Backend

* Node.js
* Express.js

### Database

* SQLite

### Authentication & Security

* JSON Web Tokens (JWT)
* bcryptjs

### Development Tools

* Git
* GitHub
* VS Code

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/srinithi10052005/primetrade-backend-assignment.git

cd primetrade-backend-assignment
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
DATABASE_FILE=./database.sqlite
JWT_SECRET=super_secret_crypto_key_123
```

### 4. Start the Server

```bash
node server.js
```

Expected output:

```text
💾 SQLite Database initialized and synced successfully.
🚀 Server running on port 5000
```

### 5. Launch Frontend Client

Open the provided `index.html` file directly in your browser or serve it using the VS Code Live Server extension.

---

## 🔐 Authentication Flow

### Register User

**POST** `/api/v1/auth/register`

Registers a new user account.

#### Request Body

```json
{
  "username": "john",
  "password": "password123",
  "role": "user"
}
```

#### Supported Roles

* user
* admin

---

### Login User

**POST** `/api/v1/auth/login`

Validates credentials and returns a signed JWT token.

#### Response

```json
{
  "token": "jwt_token_here"
}
```

#### Token Details

* Contains User ID
* Contains User Role
* Expires after 1 hour

---

## 📝 Task Management APIs

### Get Tasks

**GET** `/api/v1/tasks`

Authentication Required

Behavior:

* Users can view only their own tasks
* Admins can view all tasks

---

### Create Task

**POST** `/api/v1/tasks`

Authentication Required

#### Request Body

```json
{
  "title": "Finish Assessment",
  "description": "Complete PrimeTrade backend challenge"
}
```

---

### Update Task

**PUT** `/api/v1/tasks/:id`

Authentication Required

Users can only update tasks they own.

#### Request Body

```json
{
  "title": "Updated Task",
  "description": "Updated Description",
  "status": "completed"
}
```

Supported Status Values:

* pending
* completed

---

### Delete Task

**DELETE** `/api/v1/tasks/:id`

Admin Access Only

Returns:

```json
{
  "message": "Task deleted successfully"
}
```

Regular users receive:

```json
{
  "message": "Forbidden"
}
```

---

## 🔒 Security Features

### Password Protection

Passwords are securely hashed using bcryptjs with 10 salt rounds before storage.

### JWT Authentication

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

### Role-Based Authorization

| Action           | User | Admin |
| ---------------- | ---- | ----- |
| Create Tasks     | ✅    | ✅     |
| View Own Tasks   | ✅    | ✅     |
| View All Tasks   | ❌    | ✅     |
| Update Own Tasks | ✅    | ✅     |
| Delete Tasks     | ❌    | ✅     |

---

## 📌 API Versioning

All endpoints are versioned under:

```text
/api/v1
```

This allows seamless future upgrades without breaking existing integrations.

---

## 📈 Scalability Roadmap

While SQLite was intentionally chosen for rapid deployment and evaluation, the architecture is designed for future production scaling.

### Planned Enhancements

#### Containerization

* Docker
* Kubernetes (K8s)
* Auto-scaling infrastructure

#### Distributed Caching

* Redis Cluster
* JWT Blacklisting
* High-speed cache layer

#### Enterprise Database Layer

* PostgreSQL
* AWS RDS
* Read Replicas
* PgBouncer Connection Pooling

#### Security Hardening

* Helmet.js
* express-rate-limit
* express-validator
* Request Sanitization
* DDoS Protection

---

## 🧪 Testing

Use tools such as:

* Postman
* Thunder Client
* Insomnia

to validate all API workflows.

---

## 👨‍💻 Author

**Sri Nithi B**

GitHub:
https://github.com/srinithi10052005

---

## 📄 License

This project was developed as part of the PrimeTrade.ai Backend Engineering Assessment and is intended for evaluation and educational purposes.
