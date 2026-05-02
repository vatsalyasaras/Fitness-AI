# 🏋️‍♂️ Fitness AI Planner

An intelligent full-stack **MERN (MongoDB, Express, React, Node.js)** application that helps users generate personalized workout and diet plans using AI, track their fitness progress, and receive smart recommendations.

---

## 🚀 Live Overview

Fitness AI Planner is designed to act like a **virtual fitness coach** — combining user data, structured plans, and AI insights to guide users toward their goals efficiently.

---

## ✨ Key Features

### 👤 Authentication & Security

* Secure user registration and login
* JWT-based authentication
* Protected routes for dashboard access

### 🧠 AI-Powered Fitness Coach

* Generate personalized workout & diet plans
* AI analyzes:

  * Goal (muscle gain, fat loss, etc.)
  * Height & weight
* Get smart suggestions and improvements via chatbot

### 🏋️ Workout Plan Generator

* Structured weekly workout plans
* Muscle group targeting (day-wise split)
* Easy-to-follow format

### 🥗 Diet Plan System

* BMI calculation
* Daily calorie estimation
* Goal-based nutrition planning

### 📊 Progress Tracking & Analytics

* Visual progress charts (Recharts)
* Track:

  * Weight
  * Strength
  * Stamina
  * Muscle gain
* AI-generated insights based on progress

### 💬 Chatbot Assistant

* Interactive AI chatbot
* Ask fitness-related queries anytime
* Context-aware suggestions

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Recharts (for analytics)
* Custom CSS (Dark UI)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

### AI Integration

* API-based AI chat system for fitness suggestions

---

## 📂 Project Structure

```
Fitness-AI/
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── utils/
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/vatsalyasaras/Fitness-AI.git
cd Fitness-AI
```

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
GROQ_API_KEY=your_ai_key
```

Run backend:

```
npm start
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🔐 Environment Variables

| Variable     | Description               |
| ------------ | ------------------------- |
| MONGO_URI    | MongoDB connection string |
| JWT_SECRET   | Token encryption key      |
| GROQ_API_KEY | AI API key                |

---

## 📸 Future Improvements

* 🔥 Advanced AI recommendations
* 📱 Mobile responsiveness upgrade
* 🧑‍🤝‍🧑 Social fitness sharing
* 🥇 Gamification (badges & streaks)
* 🧾 Export plans as PDF

---

## 💡 What Makes This Project Stand Out

* Combines **AI + Fitness + Full Stack**
* Real-world use case (not just CRUD)
* Clean modular architecture
* Interactive UI with analytics
* Resume-ready + scalable idea

---

## 👨‍💻 Author

**Vatsalya Saras**

---

## ⭐ Support

If you like this project:

* ⭐ Star the repo
* 🍴 Fork it
* 🛠️ Contribute

---

## 📌 Final Note

This project demonstrates how modern applications can integrate **AI with real-world problem solving**, making fitness planning smarter, personalized, and data-driven.

---
