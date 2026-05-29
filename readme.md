# 🏋️ Workout Buddy

![MERN](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Express](https://img.shields.io/badge/Backend-Express-black)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

A full-stack MERN application to manage workout routines.

---

# 🚀 Tech Stack

## Frontend

* React JS

## Backend

* Node.js
* Express.js

## Database

* MongoDB

---

# 📁 Project Structure

```bash
WORKOUT-BUDDY/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Backend Setup

## Initialize Backend

```bash
npm init -y
```

## Install Express

```bash
npm i express
```

## Install Nodemon

```bash
npm i -g nodemon
```

## Run Backend

```bash
nodemon server.js
```

or

```bash
npm run dev
```

## Install dotenv

```bash
npm i dotenv
```

## Install Mongoose

```bash
npm i mongoose
```

## Install date-fns

```bash
npm i date-fns
```

---

# ⚛️ Frontend Setup

## Create React App

```bash
npx create-react-app frontend
```

## Start Frontend

```bash
cd frontend
npm start
```

---

# 🔗 API Endpoints

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| GET    | `/workouts`     | Get all workout documents |
| POST   | `/workouts`     | Create new workout        |
| PUT    | `/workouts/:id` | Update workout            |
| DELETE | `/workouts/:id` | Delete workout            |

---

# 🌐 Environment Variables

Create `.env` file inside backend:

```env
PORT=4000
MONGO_URI=your_mongodb_connection
```

---

# ▶️ Run Project

## Backend

```bash
cd backend
npm run dev
```

## Frontend

```bash
cd frontend
npm start
```

---

# 📸 Features

* Add workouts
* Delete workouts
* Update workouts
* MongoDB integration
* REST API
* Responsive UI

---

# 🛠️ Future Improvements

* Authentication
* JWT Security
* Dark Mode
* Exercise Categories
* Progress Tracking

---

# 🤝 Contributing

Pull requests are welcome.

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.
