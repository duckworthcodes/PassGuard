# PassGuard

**Intelligent Password Strength and Security Analyzer**

PassGuard is a cybersecurity application designed to help users understand password security through password strength analysis, secure password generation, entropy calculations, and password hashing.

## Features

- **Password Analyzer:** Evaluates password strength and provides security feedback.
- **Password Generator:** Generates strong passwords.
- **Entropy & Guessing:** Explores password entropy and theoretical guessing complexity.
- **Password Hashing:** Uses Argon2 for secure password hashing.
- **Hash Verification:** Verifies passwords against stored hashes.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Axios
- Recharts
- Lucide React

### Backend
- Python
- FastAPI
- Pydantic
- zxcvbn
- Argon2

## Project Structure

```text
PassGuard/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   └── security/
│   ├── data/
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
└── .gitignore
```

## Run Locally

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd PassGuard
```

### 2. Start the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

Backend API: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Start the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Security Notes

- Password hashing is implemented using Argon2.
- Password generation uses cryptographically secure randomness.
- Local environment files and virtual environments are excluded from version control.
- Do not store real user passwords or secrets in source code.

## Project Status

Developed as an academic cybersecurity project.

---
**PassGuard — Think Strong. Stay Secure.**
