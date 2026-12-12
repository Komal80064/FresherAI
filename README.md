# 🚀 FresherAI – AI-Powered Career Preparation Platform

FresherAI is an AI-powered career preparation platform designed to help students and freshers prepare for technical interviews, evaluate their resumes, and create personalized career roadmaps.

## 🌐 Live Demo

**Frontend:** https://fresher-ai-rosy.vercel.app

## 📸 Screenshots

| Dashboard | AI Mock Interview |
|-----------|-------------------|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Interview](docs/screenshots/interview.png) |

| Resume Scorer | Career Roadmap |
|---------------|----------------|
| ![Resume Scorer](docs/screenshots/resume-scorer.png) | ![Roadmap](docs/screenshots/roadmap.png) |

## ✨ Features

- **AI Mock Interviews:** Practice Technical and HR interviews with AI-generated questions and feedback.
- **Resume Scorer:** Analyze resumes and get AI-powered suggestions to improve them.
- **AI Career Roadmap:** Generate personalized learning roadmaps based on career goals.
- **Learning Resources:** Get relevant documentation and YouTube learning resources.
- **User Authentication:** Secure login and signup functionality.
- **Dashboard:** Manage interview activity, roadmaps, and career preparation progress.

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- Motion

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- JWT Authentication
- Microservices Architecture

### AI & Integrations
- LangChain
- LangGraph
- Groq API
- GPT-OSS-120B
- YouTube Data API

### Payments
- Razorpay (Test Mode)


## 🏗️ Architecture

FresherAI follows a microservices-based architecture.

- **Gateway Service:** Handles incoming API requests and routes them to the appropriate services.
- **Auth Service:** Manages user authentication and sessions.
- **Resume Service:** Handles resume-related operations and scoring.
- **Interview Service:** Manages AI-powered mock interviews and feedback.
- **Roadmap Service:** Generates personalized career roadmaps and learning resources.
- **Billing Service:** Handles payments and billing using Razorpay, currently running in **test mode** (no real transactions).

### Architecture Diagram

```mermaid
flowchart TD
    Client["React Frontend (Vercel)"] --> Gateway["API Gateway"]

    Gateway --> Auth["Auth Service"]
    Gateway --> Resume["Resume Service"]
    Gateway --> Interview["Interview Service"]
    Gateway --> Roadmap["Roadmap Service"]
    Gateway --> Billing["Billing Service"]

    Auth --> DB[("MongoDB")]
    Resume --> DB
    Interview --> DB
    Roadmap --> DB
    Billing -->DB

    Gateway -.-> Redis[("Redis")]
    Auth -.-> Redis
    Interview -.-> Redis
    Roadmap -.-> Redis
    Resume  -.-> Redis

    Resume --> AI["LangChain + LangGraph\nGroq API (GPT-OSS-120B)"]
    Interview --> AI
    Roadmap --> AI
    Roadmap --> YT["YouTube Data API"]
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- Redis (local or cloud)
- Groq API key and YouTube Data API key

### 1. Clone the repository

```bash
git clone https://github.com/Komal80064/FresherAI.git
cd FresherAI
```

### 2. Install dependencies

```bash
cd frontend && npm install && cd ..
cd gateway && npm install && cd ..
cd auth-service && npm install && cd ..
cd resume-service && npm install && cd ..
cd interview-service && npm install && cd ..
cd roadmap-service && npm install && cd ..
cd billing-service && npm install && cd ..
```

### 3. Configure environment variables

In each service folder, copy `.env.example` to `.env` and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Used by | Description |
|----------|---------|-------------|
| `MONGO_URI` | All backend services | MongoDB connection string |
| `REDIS_URL` | Gateway / Auth | Redis connection details |
| `JWT_SECRET` | Auth, Gateway | Secret for signing tokens |
| `GROQ_API_KEY` | Resume, Interview, Roadmap | Groq API key |
| `YOUTUBE_API_KEY` | Roadmap | YouTube Data API key |
| `FIREBASE_*` | Auth | Firebase service account credentials |
| `RAZORPAY_KEY_ID` | Billing | Razorpay test mode key ID |
| `RAZORPAY_KEY_SECRET` | Billing | Razorpay test mode key secret |

> ⚠️ Never commit `.env` files or real keys to GitHub.

### 4. Run the application

Start each service in a separate terminal:

| Service | Folder | Port | Command |
|---------|--------|------|---------|
| Gateway | `gateway` | 5000 | `npm run dev` |
| Auth | `auth-service` | 5001 | `npm run dev` |
| Resume | `resume-service` | 5002 | `npm run dev` |
| Interview | `interview-service` | 5003 | `npm run dev` |
| Roadmap | `roadmap-service` | 5004 | `npm run dev` |
| Billing | `billing-service` | 5005 | `npm run dev` |
| Frontend | `frontend` | 5173 | `npm run dev` |

Then open `http://localhost:5173` in your browser.

## 🔐 Security

- Environment variables are used for sensitive configuration.
- Authentication is handled through backend services.
- Private credentials are excluded from version control.

## 👩‍💻 Developer

**Komal Panwar**

B.Tech Information Technology Student | Frontend Developer

- GitHub: https://github.com/Komal80064
- LinkedIn: https://www.linkedin.com/in/komal-panwar800

---

⭐ If you find this project interesting, consider giving it a star!