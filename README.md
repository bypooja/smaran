# 🌿 SMARAN (स्मरण) — AI-Driven Cognitive Wellness Platform

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-black.svg?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg?logo=react&logoColor=black)](https://react.dev)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB.svg?logo=python&logoColor=white)](https://www.python.org)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **SMARAN** is an intelligent, culturally attuned cognitive sanctuary and clinical monitoring platform designed for seniors living with Mild Cognitive Impairment (MCI) and early-to-mid stage dementia, paired with real-time oversight for family caregivers.

---

## 📌 Table of Contents
1. [Project Overview & Purpose](#-project-overview--purpose)
2. [Key Features & User Portals](#-key-features--user-portals)
3. [Technology Stack & Architecture](#-technology-stack--architecture)
4. [Project Directory Structure](#-project-directory-structure)
5. [Prerequisites](#-prerequisites)
6. [Step-by-Step Installation & Run Guide](#-step-by-step-installation--run-guide)
7. [User Journeys & Workflow](#-user-journeys--workflow)
8. [API Endpoints Overview](#-api-endpoints-overview)
9. [Environment Variables Reference](#-environment-variables-reference)

---

## 🎯 Project Overview & Purpose

Cognitive decline and dementia create immense emotional and physical challenges for both seniors and their family caregivers. Most existing apps are either overly complex, clinical and cold, or lack accessibility tailored for older adults in multi-generational households.

**SMARAN solves this by providing:**
- **For Seniors**: A gentle, dignity-first sanctuary with high-contrast text scaling (+0.0D to +2.5D), native voice audio feedback, multi-language support (English, Hindi, Kannada, Telugu, Tamil), and adaptive cognitive stimulation games.
- **For Caregivers**: A centralized clinical dashboard to track daily cognitive scores, reaction times, medication adherence, and adjust difficulty remotely.

---

## 🌟 Key Features & User Portals

### 1. 👴 Senior Sanctuary Portal (`/patient`)
- **Direct PIN-based Access**: Simple 4-digit safety PIN and unique Patient ID (`PAT-XXXXXX`) without complex email/password friction.
- **Visual & Audio Accessibility**:
  - Diopter text scale presets (+0.0D to +2.5D) for varying visual acuity.
  - Native script & audio in 5 Indian languages (English, हिंदी, ಕನ್ನಡ, తెలుగు, தமிழ்).
- **4 Adaptive Cognitive Stimulation Games**:
  1. **Memory Match**: Card matching with Indian cultural icons (Diyas, Flutes, Peacocks, Lotus, Elephants).
  2. **Daily Routine Sequencer**: Temporal reasoning and step ordering (Morning Chai, Prayer, Walking, Lunch).
  3. **Object Recognition**: Semantic recall identifying daily household items.
  4. **Pattern Tap**: Visuospatial working memory and attention testing.
- **Family Nostalgia Vault**: Photo and memory recall gallery with caregiver notes.
- **Voice & Visual Reminders**: Medication and hydration alarms.

### 2. 👩‍⚕️ Caregiver Oversight Portal (`/caregiver`)
- **Cognitive Wellness Index**: Real-time aggregate score computed from recent game accuracy and reaction latency.
- **Live Analytics & Trends**: Day-by-day score graphs, completion rates, and streak tracking.
- **Reminders Management**: Create, edit, and schedule daily medication and routine tasks.
- **Remote Game Configuration**: Fine-tune grid sizes, card counts, and assistance modes.
- **Family Memory Album Uploads**: Add treasured family pictures with spoken captions.

### 3. 🔐 Self & Caregiver Registration (`/register`)
- **For Senior (Self)**: Generates a unique Patient ID, sets vision diopter, language, and emergency phone.
- **For Family Caregiver**: Creates caregiver login credentials and simultaneously links or registers the senior loved one.

---

## 🛠 Technology Stack & Architecture

### Frontend Architecture
| Technology | Version / Purpose |
| :--- | :--- |
| **Next.js** | `v16.3.4` (App Router, Turbopack, SSR/SSG) |
| **React** | `v19.0.0` (Component-driven UI, Hooks, Context API) |
| **TailwindCSS** | `v4.0.0` (Modern warm sand & emerald design system) |
| **Axios** | HTTP Client with automated JWT bearer interceptors |
| **React Hot Toast** | Toast notifications & feedback |
| **Canvas Confetti** | Celebration visual feedback on game completion |
| **Web Audio API** | Subtle affirmative sound effects & auditory feedback |

### Backend Architecture
| Technology | Version / Purpose |
| :--- | :--- |
| **FastAPI** | High-performance Python web framework for REST APIs |
| **Uvicorn** | Lightning-fast ASGI web server |
| **SQLite3** | Embedded relational database with WAL (Write-Ahead Logging) mode |
| **PyJWT** | Secure JSON Web Token authentication (`HS256`) |
| **Scikit-learn** | Machine Learning model for dynamic cognitive difficulty scaling |
| **Pydantic v2** | Strict data validation & schema enforcement |
| **Python-Dotenv** | Safe local environment variable loading |

---

## 📁 Project Directory Structure

```text
smaran/
├── backend/                        # FastAPI Backend Service
│   ├── api_server.py               # Main FastAPI server & REST API endpoints
│   ├── smaran_db.py                # Database models, schema migrations, and SQLite helpers
│   ├── demo.py                     # Demo seeding and test utilities
│   ├── requirements.txt            # Python dependencies
│   ├── .env                        # Local backend environment file
│   ├── .env.example                # Backend environment template
│   ├── data/
│   │   ├── smaran.db               # SQLite database file
│   │   ├── difficulty_config.json  # Cognitive game baseline configs
│   │   ├── objects_catalog.json    # Cultural object recognition dataset
│   │   └── routine_sequences.json  # Daily sequence routines
│   ├── ml/
│   │   └── difficulty_model.pkl    # Pre-trained adaptive difficulty model
│   └── smaran/                     # Core domain logic modules
│       ├── memory_game.py          # Memory Match game logic
│       ├── routine_game.py         # Daily Routine Sequencer logic
│       ├── object_game.py          # Object Recognition game logic
│       ├── attention_game.py       # Pattern Tap game logic
│       ├── difficulty_engine.py    # Adaptive game difficulty calculator
│       └── reminder_bot.py         # Scheduled reminder engine
│
├── frontend/                       # Next.js 16 Frontend Application
│   ├── package.json                # Frontend dependencies & scripts
│   ├── next.config.mjs             # Next.js configuration
│   ├── tailwind.config.mjs         # Tailwind styling tokens
│   ├── .env.local                  # Local frontend environment variables
│   ├── .env.example                # Frontend environment template
│   ├── public/                     # Static assets (Logos, Icons, Web Manifest)
│   └── src/
│       ├── app/                    # Next.js App Router pages
│       │   ├── (auth)/             # Authentication routes (/login, /register)
│       │   ├── (patient)/          # Senior Sanctuary routes (/patient, /games, /memories)
│       │   ├── (caregiver)/        # Caregiver Portal routes (/caregiver, /analytics, /reminders)
│       │   ├── (onboarding)/       # Vision & calibration wizard
│       │   └── layout.js           # Root layout & global metadata
│       ├── components/             # Reusable UI components
│       │   ├── layout/             # Header, Navigation, and Footer components
│       │   ├── games/              # Cognitive game modules
│       │   ├── dashboard/          # Caregiver metrics cards & graphs
│       │   └── ui/                 # Buttons, Cards, Badges, and SVG Icons
│       ├── context/                # Global React Contexts (AuthContext, AccessibilityContext)
│       └── lib/                    # API clients (api.js) and Web Audio helpers (sound.js)
│
├── .gitignore                      # Master Git Ignore file
└── README.md                       # Comprehensive Project Documentation
```

---

## 💻 Prerequisites

Ensure the following tools are installed on your machine:
- **Python**: `3.10` or higher ([Download Python](https://www.python.org/downloads/))
- **Node.js**: `18.18` or higher / `20.x` LTS ([Download Node.js](https://nodejs.org/))
- **Git**: ([Download Git](https://git-scm.com/))

---

## 🚀 Step-by-Step Installation & Run Guide

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/smaran.git
cd smaran
```

---

### 2. Set Up & Start Backend Server

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. *(Recommended)* Create and activate a Python virtual environment:
   ```bash
   # Windows (PowerShell)
   python -m venv venv
   .env\Scripts\Activate.ps1

   # macOS / Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Configure environment variables:
   ```bash
   # Copy example template to .env if not already present
   cp .env.example .env
   ```

5. Start the FastAPI development server:
   ```bash
   python -m uvicorn api_server:app --host 127.0.0.1 --port 8000 --reload
   ```
   > 🚀 Backend API will be live at: **`http://127.0.0.1:8000`**  
   > 📖 Interactive Swagger API Docs: **`http://127.0.0.1:8000/docs`**

---

### 3. Set Up & Start Frontend Application

1. Open a **second terminal window** and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Verify or create `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   *(Ensure `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`)*

4. Launch the Next.js development server:
   ```bash
   npm run dev
   ```
   > 🌐 Open your browser and navigate to: **`http://localhost:3000`**

---

## 🧭 User Journeys & Workflow

```mermaid
flowchart TD
    A[Landing Page http://localhost:3000] --> B{User Type}
    
    B -->|Senior Individual| C[Register: For Myself]
    C --> D[Auto-Generated PAT-XXXXXX & 4-Digit PIN]
    D --> E[Senior Sanctuary /patient]
    
    B -->|Family Caregiver| F[Register: For Loved One]
    F --> G[Creates CG Email/Password + Links Senior]
    G --> H[Caregiver Dashboard /caregiver]
    
    E --> I[Play Cognitive Games]
    E --> J[View Nostalgia Memories]
    E --> K[Check Medication Reminders]
    
    I --> L[Cognitive Scores Synced to SQLite Backend]
    L --> H
```

---

## 🔌 API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/patient/register` | Direct senior self-registration with auto PAT ID |
| `POST` | `/api/v1/auth/patient/login` | Patient sign-in using Patient ID + 4-digit PIN |
| `POST` | `/api/v1/auth/caregiver/register` | Caregiver sign-up with optional patient linking |
| `POST` | `/api/v1/auth/caregiver/login` | Caregiver sign-in using Email + Password |
| `GET` | `/api/v1/patient/{id}/dashboard` | Real-time sanctuary summary for senior |
| `GET` | `/api/v1/caregiver/dashboard` | Aggregated analytics, latency graphs, & alerts |
| `POST` | `/api/v1/games/submit-score` | Submit game metrics & dynamically scale difficulty |
| `GET` | `/api/v1/reminders` | Fetch scheduled daily reminders & medication list |
| `POST` | `/api/v1/reminders` | Create new reminder (Caregiver action) |
| `GET` | `/api/v1/memories` | Retrieve nostalgia photos and caregiver captions |

---

## ⚙️ Environment Variables Reference

### Backend (`backend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `HOST` | `127.0.0.1` | Host interface to bind server |
| `PORT` | `8000` | Port for FastAPI service |
| `SECRET_KEY` | `smaran-secret-key` | Cryptographic secret for signing JWT tokens |
| `ALGORITHM` | `HS256` | JWT signing algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `10080` (7 days) | Token validity duration |
| `ALLOWED_ORIGINS` | `http://localhost:3000` | CORS origins for frontend requests |

### Frontend (`frontend/.env.local`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `http://127.0.0.1:8000` | Base URL of the FastAPI backend server |
| `NEXT_PUBLIC_APP_NAME` | `SMARAN` | Application branding name |
| `NEXT_PUBLIC_ENVIRONMENT` | `development` | Deployment environment indicator |

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
