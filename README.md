# 🛡️ CyberAI V1.0

**CyberAI** is an AI-powered cybersecurity assistant designed to help users learn cybersecurity, understand security concepts, analyze security information, review code, develop cybersecurity projects, and safely experiment with cybersecurity simulations.

The project combines:

- **Python**
- **FastAPI**
- **Google Gemini API**
- **HTML**
- **CSS**
- **JavaScript**

The current repository separates the application into a Python backend and a browser-based frontend.

---

## 📌 Project Status

CyberAI is currently under active development.

The current implementation provides:

- FastAPI backend
- Gemini AI integration
- Cybersecurity-focused AI system prompt
- REST API endpoint for chat
- Browser-based frontend
- CORS configuration
- Environment-variable API-key management

Future development can extend the platform with security analysis tools, simulations, logging, authentication, dashboards, and additional cybersecurity modules.

---

# 📁 Project Structure

```text
CyberAI/
│
└── CyberAI/
    │
    ├── backend/
    │   ├── __init__.py
    │   │
    │   ├── ai/
    │   │   ├── __init__.py
    │   │   ├── engine.py
    │   │   └── prompts.py
    │   │
    │   └── main.py
    │
    ├── frontend/
    │   ├── index.html
    │   ├── app.js
    │   └── style.css
    │
    ├── requirements.txt
    ├── .env
    └── README.md
```

The repository currently contains the backend AI engine and frontend files shown above.

---

# ⚙️ Technologies Used

## Backend

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| FastAPI | Backend/API framework |
| Uvicorn | ASGI development server |
| Google Gemini API | AI model |
| `google-genai` | Gemini Python SDK |
| `python-dotenv` | Environment variable management |

The current `requirements.txt` contains FastAPI, Uvicorn, `google-genai`, and `python-dotenv`.

## Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | User interface styling |
| JavaScript | Frontend functionality and API communication |

The current frontend consists of `index.html`, `app.js`, and `style.css`.

---

# 🖥️ Requirements

Before installing CyberAI, make sure you have:

- Windows, Linux, or macOS
- Python 3.9 or newer
- `pip`
- Git
- A Google account
- A Gemini API key
- A modern web browser

Python 3.9+ is supported by the Google GenAI Python SDK.

---

# 1. Clone the Repository

Open PowerShell, Command Prompt, or a terminal.

```powershell
git clone https://github.com/ADRIAN-ESE/CyberAI.git
```

Move into the repository:

```powershell
cd CyberAI
```

The project application is located inside the nested `CyberAI` directory:

```powershell
cd CyberAI
```

You should now be inside:

```text
CyberAI/CyberAI
```

Verify the contents:

```powershell
Get-ChildItem
```

You should see something similar to:

```text
backend
frontend
requirements.txt
```

---

# 2. Open the Project in PyCharm

If you are using PyCharm:

1. Open PyCharm.
2. Select **Open**.
3. Select the `CyberAI` project directory.
4. Make sure you open the directory containing:

```text
backend/
frontend/
requirements.txt
```

Your PyCharm project should look similar to:

```text
CyberAI
├── backend
├── frontend
└── requirements.txt
```

---

# 3. Create a Python Virtual Environment

Using a virtual environment is recommended so that CyberAI's dependencies do not interfere with other Python projects.

From the project directory:

```powershell
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

If activation succeeds, your terminal should show something similar to:

```text
(.venv) PS C:\...\CyberAI>
```

### If PowerShell blocks activation

You may receive an execution-policy error.

You can use Command Prompt instead:

```cmd
.venv\Scripts\activate
```

Or configure PowerShell's execution policy appropriately for your environment.

---

# 4. Upgrade pip

Run:

```powershell
python -m pip install --upgrade pip
```

---

# 5. Install Project Dependencies

Install the dependencies from `requirements.txt`:

```powershell
pip install -r requirements.txt
```

The current project dependencies are:

```text
fastapi
uvicorn
google-genai
python-dotenv
```



You can verify the installation:

```powershell
pip list
```

---

# 6. Get a Gemini API Key

CyberAI currently uses Google's Gemini API.

Google AI Studio can create an API key for new users, and additional keys can be created from the API keys page.

Open:

**Google AI Studio API Keys**

https://aistudio.google.com/apikey

Then:

1. Sign in with your Google account.
2. Open the API Keys section.
3. Create an API key.
4. Copy the key.
5. Keep the key private.

### ⚠️ NEVER publish your API key

Do not put the API key directly into:

- `engine.py`
- `main.py`
- `app.js`
- `index.html`
- GitHub
- screenshots
- public documentation

---

# 7. Create the `.env` File

Create the `.env` file in the same directory as `backend`, `frontend`, and `requirements.txt`.

Correct:

```text
CyberAI/
├── backend/
├── frontend/
├── .env
└── requirements.txt
```

Incorrect:

```text
CyberAI/
└── backend/
    └── .env
```

Incorrect:

```text
CyberAI/
└── frontend/
    └── .env
```

---

# 8. Configure `.env`

Inside `.env`, add:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Replace:

```text
YOUR_GEMINI_API_KEY
```

with your actual Gemini API key.

Example:

```env
GEMINI_API_KEY=your_actual_key_here
```

**Do not copy the example key above as a real key.**

Google's documentation recommends supplying the Gemini API key through an environment variable.

---

# 9. Protect the `.env` File

Create a `.gitignore` file in the project root if one does not already exist.

Add:

```gitignore
.env
.venv/
__pycache__/
*.pyc
```

This prevents sensitive environment variables and Python-generated files from being committed.

### Check Git

Run:

```powershell
git status
```

`.env` should **not** appear as a file that Git wants to commit.

---

# 10. Understand the Backend

The backend is built using FastAPI.

The main application is:

```text
backend/main.py
```

The current backend creates a FastAPI application called `CyberAI` and exposes a root endpoint and a chat endpoint.

The architecture is:

```text
Browser
   │
   │ HTTP
   ▼
FastAPI
   │
   ▼
CyberAIEngine
   │
   ▼
Gemini API
   │
   ▼
AI Response
   │
   ▼
FastAPI
   │
   ▼
Browser
```

---

# 11. Understand the AI Engine

The Gemini integration is located at:

```text
backend/
└── ai/
    ├── __init__.py
    ├── engine.py
    └── prompts.py
```

`engine.py` creates the `CyberAIEngine` class and initializes the Gemini client using:

```text
GEMINI_API_KEY
```

The engine also attempts several configured Gemini models if a previous model fails.

---

# 12. Understand the Cybersecurity Prompt

The CyberAI system instructions are located in:

```text
backend/ai/prompts.py
```

The prompt defines CyberAI as a cybersecurity assistant and instructs it to help with areas including:

- Cybersecurity education
- Cybersecurity projects
- Networking
- Security technologies
- Security-log analysis
- Secure code review
- Cybersecurity simulations
- Research and documentation

It also instructs CyberAI to distinguish defensive/educational activity from unauthorized or harmful activity.

---

# 13. Start the Backend

There are two important things to remember:

- Your terminal must be in the correct project directory.
- Your Python import path must match the way the application is being started.

From the directory containing `backend`:

```powershell
uvicorn backend.main:app --reload
```

If successful, you should see:

```text
Uvicorn running on http://127.0.0.1:8000
```

The `--reload` option automatically reloads the server when Python files are changed during development.

---

# 14. Test the Backend

Open your browser and visit:

```text
http://127.0.0.1:8000
```

You should receive:

```json
{
  "status": "online",
  "message": "CyberAI backend is running"
}
```

This response is implemented by the current `/` endpoint.

---

# 15. Test the API Documentation

FastAPI automatically provides interactive API documentation.

Open:

```text
http://127.0.0.1:8000/docs
```

You should see the Swagger UI.

This allows you to test the API without using the frontend.

You can also open:

```text
http://127.0.0.1:8000/redoc
```

for the alternative API documentation interface.

---

# 16. Test the Chat API

CyberAI exposes:

```text
POST /api/chat
```

The endpoint expects a JSON object containing a `message`.

Example:

```json
{
  "message": "What is phishing?"
}
```

The backend passes the message to `CyberAIEngine`, which sends it to Gemini and returns the AI response.

---

# 17. Test Using Swagger

Go to:

```text
http://127.0.0.1:8000/docs
```

Find:

```text
POST /api/chat
```

Click:

```text
Try it out
```

Enter:

```json
{
  "message": "Explain phishing attacks and how to defend against them."
}
```

Click:

```text
Execute
```

If everything is configured correctly, CyberAI should return an AI-generated response.

---

# 18. Run the Frontend

The frontend is a standard HTML/CSS/JavaScript application.

The files are:

```text
frontend/
├── index.html
├── app.js
└── style.css
```



You can open `index.html` directly in a browser for basic frontend testing.

For development, however, it is preferable to serve the frontend through a local HTTP server.

---

# 19. Run the Frontend With Python

From the project directory:

```powershell
cd frontend
```

Then:

```powershell
python -m http.server 5500
```

Open:

```text
http://localhost:5500
```

Keep the FastAPI server running in another terminal.

---

# 20. Full Development Setup

You should eventually have two terminals running.

### Terminal 1 — Backend

```powershell
cd CyberAI
.\.venv\Scripts\Activate.ps1
uvicorn backend.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

### Terminal 2 — Frontend

```powershell
cd CyberAI\frontend
python -m http.server 5500
```

Frontend:

```text
http://localhost:5500
```

Architecture:

```text
┌─────────────────────────────┐
│        Web Browser          │
│                             │
│ HTML + CSS + JavaScript     │
└─────────────┬───────────────┘
              │
              │ POST /api/chat
              ▼
┌─────────────────────────────┐
│       FastAPI Backend       │
│        Port 8000            │
└─────────────┬───────────────┘
              │
              ▼
┌─────────────────────────────┐
│       CyberAIEngine         │
│                             │
│ Gemini API integration      │
└─────────────┬───────────────┘
              │
              ▼
┌─────────────────────────────┐
│        Google Gemini        │
└─────────────────────────────┘
```

---

# 21. Common Errors

## Error: `Could not import module "backend.main"`

This usually means that the command is being executed from the wrong directory or that the Python package structure is incorrect.

First check:

```powershell
Get-Location
```

Then:

```powershell
Get-ChildItem
```

You should be able to see:

```text
backend
frontend
requirements.txt
```

Then run:

```powershell
uvicorn backend.main:app --reload
```

---

## Error: `Cannot find path ... backend`

This means PowerShell is looking for a `backend` folder in the current directory but cannot find one.

Run:

```powershell
pwd
```

Then:

```powershell
Get-ChildItem
```

Navigate to the directory that actually contains:

```text
backend/
frontend/
requirements.txt
```

Do not create another `backend` folder simply because PowerShell cannot find the existing one.

---

## Error: `Unresolved reference 'backend'`

This is usually a PyCharm project/source-root issue.

Make sure:

```text
backend/
├── __init__.py
└── main.py
```

exists.

Also make sure you opened the correct project directory in PyCharm.

Avoid marking multiple conflicting directories as Python source roots.

---

## Error: `Unresolved reference 'CyberAIEngine'`

Check that:

```text
backend/
└── ai/
    ├── __init__.py
    └── engine.py
```

exists.

Also verify that `engine.py` contains:

```python
class CyberAIEngine:
```

The current repository does contain this class.

---

# 22. Error: `GEMINI_API_KEY was not found`

Check that `.env` exists at:

```text
CyberAI/
├── .env
├── backend/
├── frontend/
└── requirements.txt
```

And contains:

```env
GEMINI_API_KEY=YOUR_KEY
```

Make sure the variable name is exactly:

```text
GEMINI_API_KEY
```

not:

```text
GEMINI_KEY
```

or:

```text
GEMINI_API
```

Also make sure you have installed:

```powershell
pip install python-dotenv
```

---

# 23. Error: Gemini API Authentication Failure

If Gemini returns an authentication or API-key error:

1. Verify the key.
2. Confirm the key has not been revoked.
3. Confirm that the API project is configured correctly.
4. Generate a new key if necessary.
5. Restart the FastAPI server after changing `.env`.

Google's documentation states that the Gemini API requires an API key for authentication.

---

# 24. Error: `ModuleNotFoundError`

If Python reports something such as:

```text
ModuleNotFoundError: No module named 'google'
```

install the Gemini SDK:

```powershell
pip install -U google-genai
```

Google currently recommends the `google-genai` package for Python Gemini API development.

If FastAPI is missing:

```powershell
pip install fastapi uvicorn
```

If dotenv is missing:

```powershell
pip install python-dotenv
```

---

# 25. Verify the Environment

You can check the Python version:

```powershell
python --version
```

Check pip:

```powershell
pip --version
```

Check FastAPI:

```powershell
pip show fastapi
```

Check Gemini:

```powershell
pip show google-genai
```

Check dotenv:

```powershell
pip show python-dotenv
```

---

# 26. Security Guidelines

CyberAI handles an API credential, so security is important.

## Never commit `.env`

Your `.gitignore` should contain:

```gitignore
.env
```

## Never hard-code API keys

Do not do this:

```python
api_key = "YOUR_SECRET_KEY"
```

Use environment variables instead.

## Never put API keys in frontend JavaScript

Do not put:

```javascript
const API_KEY = "YOUR_SECRET_KEY";
```

inside:

```text
frontend/app.js
```

Anything placed in frontend JavaScript can potentially be viewed by users.

The API key should remain on the backend.

---

# 27. API Flow

When a user submits a cybersecurity question:

```text
User
 │
 ▼
Frontend
 │
 │ JSON request
 ▼
POST /api/chat
 │
 ▼
FastAPI
 │
 ▼
CyberAIEngine
 │
 ▼
Gemini API
 │
 ▼
AI response
 │
 ▼
FastAPI
 │
 ▼
Frontend
 │
 ▼
User
```

The current backend implements `/api/chat` for this workflow.

---

# 28. Example Questions

After CyberAI is running, try:

```text
What is phishing?
```

```text
Explain the difference between TCP and UDP from a security perspective.
```

```text
What is a firewall?
```

```text
How does ransomware work at a high level?
```

```text
Explain SQL injection and how developers can prevent it.
```

```text
What is the difference between IDS and IPS?
```

```text
Explain the CIA triad.
```

```text
How can I secure a Python web application?
```

For cybersecurity testing, use systems and environments that you own or are explicitly authorized to test.

---

# 29. Development Workflow

When modifying CyberAI:

### Step 1 — Start the virtual environment

```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 2 — Start the backend

```powershell
uvicorn backend.main:app --reload
```

### Step 3 — Start the frontend

In another terminal:

```powershell
cd frontend
python -m http.server 5500
```

### Step 4 — Test the backend

Open:

```text
http://127.0.0.1:8000
```

### Step 5 — Test the API

Open:

```text
http://127.0.0.1:8000/docs
```

### Step 6 — Test the application

Open:

```text
http://localhost:5500
```

---

# 30. Updating Dependencies

If dependencies change, update:

```text
requirements.txt
```

Then reinstall:

```powershell
pip install -r requirements.txt
```

To generate a complete list from your environment:

```powershell
pip freeze > requirements.txt
```

However, avoid blindly committing every globally installed package. Ideally, `requirements.txt` should contain only the dependencies CyberAI actually needs.

---

# 31. Git Workflow

Check your changes:

```powershell
git status
```

Add files:

```powershell
git add .
```

Commit:

```powershell
git commit -m "Update CyberAI"
```

Push:

```powershell
git push origin main
```

Before pushing, verify that `.env` is not included:

```powershell
git status
```

---

# 32. Recommended Future Features

CyberAI can be expanded into a more complete cybersecurity platform.

Potential modules include:

## 🔎 Security Analysis

- Log analysis
- IOC analysis
- IP reputation
- Hash analysis
- URL analysis
- Email analysis
- Phishing detection
- Malware analysis assistance

## 🧪 Cybersecurity Simulations

- Phishing simulations
- Brute-force simulations
- Network attack simulations
- Incident-response scenarios
- SOC alert simulations
- Log-generation simulations

## 🛡️ SOC Features

- Alert dashboard
- Severity classification
- Incident tracking
- IOC extraction
- Threat categorization
- MITRE ATT&CK mapping
- Security event timelines

## 🌐 Network Security

- IP analysis
- Port information
- Protocol analysis
- Packet-analysis assistance
- Firewall-rule analysis
- Network topology visualization

## 🤖 AI Features

- Conversational cybersecurity assistant
- Security report generation
- Code-security review
- Log summarization
- Threat explanation
- Incident-response recommendations
- Structured security reports

---

# 33. Responsible Use

CyberAI is intended for:

- Education
- Research
- Defensive security
- Authorized security testing
- Cybersecurity development
- CTFs
- Laboratory environments
- Security analysis

Only test systems when you have permission to do so.

Do not use CyberAI to gain unauthorized access to systems, steal credentials, deploy malware, disrupt services, or compromise systems that you do not own or have explicit authorization to test.

The project's system prompt is explicitly designed to distinguish authorized/defensive activity from potentially harmful or unauthorized activity.

---

# 34. Troubleshooting Checklist

If CyberAI does not work, check the following in order:

- [ ] Python is installed.
- [ ] Python version is supported.
- [ ] Virtual environment is activated.
- [ ] Dependencies are installed.
- [ ] `.env` exists.
- [ ] `GEMINI_API_KEY` is correctly configured.
- [ ] The API key is valid.
- [ ] `backend/__init__.py` exists.
- [ ] `backend/ai/__init__.py` exists.
- [ ] `backend/ai/engine.py` exists.
- [ ] `backend/ai/prompts.py` exists.
- [ ] `backend/main.py` exists.
- [ ] Uvicorn starts without errors.
- [ ] `http://127.0.0.1:8000` responds.
- [ ] `/docs` loads.
- [ ] `/api/chat` responds.
- [ ] Frontend files exist.
- [ ] Frontend is being served over HTTP.
- [ ] Browser developer tools show no JavaScript errors.
- [ ] `.env` is not committed to Git.

---

# 35. Quick Start

For experienced developers, the complete setup is:

```powershell
git clone https://github.com/ADRIAN-ESE/CyberAI.git
cd CyberAI
cd CyberAI

python -m venv .venv
.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

Create:

```text
.env
```

Add:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start the backend:

```powershell
uvicorn backend.main:app --reload
```

Then open:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

In another terminal:

```powershell
cd CyberAI\frontend
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

---

# 36. Official Documentation

### Google Gemini API

Google's official Gemini API documentation:

https://ai.google.dev/gemini-api/docs

### Gemini API Getting Started

https://ai.google.dev/gemini-api/docs/get-started

Google's current Python setup uses:

```powershell
pip install -U google-genai
```



### CyberAI Repository

https://github.com/ADRIAN-ESE/CyberAI

### CyberAI Application Directory

https://github.com/ADRIAN-ESE/CyberAI/tree/main/CyberAI

---

# 👨‍💻 Author

**ADRIAN-ESE**

GitHub:

https://github.com/ADRIAN-ESE

Project:

**CyberAI — AI-Powered Cybersecurity Assistant**

---

# 📄 License

Add your chosen open-source license here.

For example:

```text
MIT License
```

If this project is intended for academic submission, research, or a final-year project, ensure the license and attribution requirements match your institution's requirements.

---

# ⭐ Contributing

Contributions, suggestions, bug reports, and improvements are welcome.

Recommended workflow:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the backend and frontend.
5. Commit your changes.
6. Open a pull request.

Example:

```powershell
git checkout -b feature/new-security-module
```

Make your changes, then:

```powershell
git add .
git commit -m "Add new security module"
git push origin feature/new-security-module
```

---

# 🛡️ CyberAI

**Learn. Analyze. Defend. Build.**

CyberAI is being developed as an educational and defensive cybersecurity platform that combines artificial intelligence with practical security engineering.
