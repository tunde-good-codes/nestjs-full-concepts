

# NestJS Mini Blog API

This project marks my **first complete course project in NestJS**, where I learned the fundamentals of backend development using the **NestJS framework**.
It’s a **mini blog application** built with a modular architecture featuring **User**, **Post**, and **Auth** modules.

---

## 🚀 Features

* 🔐 **Authentication Module** — JWT-based authentication with guards and custom decorators
* 👤 **User Module** — Handles user registration and management and profile 
* 📝 **Post Module** — Enables users to create, update, and manage blog posts
* 🧩 **Modular Architecture** — Each feature is encapsulated in its own module
* 🧾 **Validation & DTOs** — Type-safe data transfer using `class-validator` and `class-transformer`
* ⚙️ **TypeORM Integration** — Database management with TypeORM and PostgreSQL
* ☁️ **Cloudinary Support (optional)** — For handling media uploads

---

## 🛠️ Tech Stack

* **Framework:** NestJS (TypeScript)
* **Database:** PostgreSQL (via TypeORM and Prisma)
* **Authentication:** JWT & Passport
* **Validation:** class-validator
* **Environment Management:** @nestjs/config
* **Testing:** Jest & Super test for testing 

---

## 🧑🏽‍💻 Getting Started

### 1. Clone the repository

```bash
git clone  https://github.com/tunde-good-codes/nestjs-full-concepts.git
cd nestjs-full-concepts
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add:

```bash
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_secret_key
PORT=3000
```

### 4. Run the app

```bash
npm run start:dev
```

The app will start on [http://localhost:3000](http://localhost:3000).

---

##  What I Learned

* Core NestJS concepts: modules, providers, controllers, and dependency injection
* Creating reusable guards and decorators for authentication
* Working with TypeORM entities and repositories
* Implementing DTOs and request validation
* Setting up Swagger for API documentation
* Writing modular, maintainable backend code

---

##  Project Structure

```
src/
 ├── auth/         # Authentication logic (JWT, guards, decorators)
 ├── user/         # User module
 ├── post/         # Post module
 ├── common/       # Shared utilities and constants
 └── main.ts       # Application entry point
```

