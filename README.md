# Todo Management Application

A full-stack Todo Management Application built using React, TypeScript, NestJS, PostgreSQL and Docker. The application supports secure user authentication and complete CRUD operations for managing tasks.

## 🚀 Live Demo

- **Frontend:** [(https://todo-app-1-yc52.onrender.com/)]
- **Backend API:** https://todo-app-gifu.onrender.com
- **API Documentation:** https://todo-app-gifu.onrender.com/api-docs

## ✨ Features

- User registration and login.
- JWT-based authentication.
- Create new todos.
- View and manage todos.
- Update todo details.
- Mark todos as completed.
- Delete todos.
- PostgreSQL database integration.
- Responsive user interface.
- Automated testing and CI pipeline.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend |
| TypeScript | Programming language |
| Vite | Frontend build tool |
| NestJS | Backend framework |
| TypeORM | Database ORM |
| PostgreSQL | Database |
| JWT | Authentication |
| Docker | Containerization |
| Docker Compose | Multi-container setup |
| Vitest | Frontend unit testing |
| Playwright | End-to-end testing |
| GitHub Actions | CI automation |
| Render | Deployment |
| Neon | Cloud PostgreSQL database |

## 📁 Project Structure

```text
Todo-App/
│
├── todo-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── ...
│   ├── .env
│   └── package.json
│
├── todo-backend/
│   ├── src/
│   │   ├── users/
│   │   ├── todos/
│   │   └── app.module.ts
│   ├── .env
│   └── package.json
│
├── docker-compose.yml
└── .github/
    └── workflows/
        └── ci.yml
```

## ⚙️ Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/Tejaswini1631/Todo-App.git
cd Todo-App
```

### 2. Backend setup

```bash
cd todo-backend
npm install
```

Create a `.env` file and configure:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run start:dev
```

Backend runs locally on port 3001.

### 3. Frontend setup

Open another terminal:

```bash
cd todo-frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3001
```

Start the frontend:

```bash
npm run dev
```

The frontend runs locally on port 5173.

## 🧪 Testing

Frontend unit tests:

```bash
npm run test
```

Frontend end-to-end tests:

```bash
npm run test:e2e
```

Backend build:

```bash
npm run build
```

## 🐳 Docker

Docker Compose is configured for running the application services and PostgreSQL database.

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

## ☁️ Deployment

The application is deployed using:

- **Render:** Frontend static site and backend web service.
- **Neon:** Cloud-hosted PostgreSQL database.
- **GitHub Actions:** Automated CI workflow.

Production environment variables are configured through the hosting platform. Never commit secret keys or database credentials to GitHub.

## 👩‍💻 Author

**K. Tejaswini**

GitHub: [Tejaswini1631](https://github.com/Tejaswini1631)

LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/kummaratejaswini/)

---

⭐ If you find this project useful, consider giving it a star!
