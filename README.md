 # 📝 NoteMaster AI – AI-Powered Smart Notes & Learning Assistant

<p align="center">
  <strong>Transform your ideas into organized, intelligent learning notes with AI.</strong>
</p>

<p align="center">
  🌐 **Live Application:** https://notemaster-ai.onrender.com/
</p>

---

## 📌 1. Project Overview

**NoteMaster AI** is an AI-powered web application designed to help students and users create, organize, manage, and understand their notes more efficiently.

The application combines modern web technologies with Artificial Intelligence to provide an intelligent note-taking experience. It uses the Google Gemini API to support AI-powered content generation and processing, while Supabase PostgreSQL provides online database storage.

The main goal of this project is to make learning, organizing information, and managing study materials easier through an interactive and intelligent platform.

## 🎯 2. Problem Statement

Students often manage their study materials across multiple applications, documents, and notebooks. Organizing information, preparing summaries, and revising important concepts can become time-consuming.

Traditional note-taking applications mainly provide manual storage and organization, with limited intelligent assistance.

NoteMaster AI aims to address these challenges by combining digital note management with AI-powered assistance in one platform.

## 🎯 3. Project Objectives

- Develop an interactive and responsive note-taking application.
- Integrate Artificial Intelligence for intelligent content assistance.
- Provide a centralized platform to organize learning materials.
- Store and retrieve user data using Supabase PostgreSQL.
- Implement secure user authentication.
- Develop backend APIs using Python Flask.
- Improve productivity and simplify the learning process.

## ✨ 4. Key Features

- **User Authentication:** Registration and login functionality.
- **Smart Note Management:** Create, view, edit, and delete notes.
- **AI Integration:** Use Google Gemini API for intelligent content assistance.
- **Note Organization:** Keep learning materials organized.
- **Online Database:** Store and retrieve application data using Supabase.
- **Responsive Interface:** Designed for desktop and mobile devices.
- **Backend API:** Flask-based server-side application.
- **User-Friendly Dashboard:** Access application features through an organized interface.

*Note: Feature descriptions should match the functionality actually implemented in the deployed application.*

## ⚙️ 5. Working Process

The application follows a frontend–backend–database architecture with AI integration.

### Step 1: User Registration and Login
Users create an account and log in to access the application. Authentication is used to manage access to user-specific information.

### Step 2: Access the Dashboard
After successful authentication, users access the application dashboard and its available note-management features.

### Step 3: Create and Manage Notes
Users can create notes and manage their saved content. Note operations are handled through backend requests.

### Step 4: AI-Powered Assistance
Users provide text or a topic to the AI feature. The backend communicates with the Google Gemini API and processes the response before returning it to the frontend.

### Step 5: Database Storage
Application data is stored in Supabase PostgreSQL. The backend communicates with Supabase to save, retrieve, update, and delete relevant records.

### Step 6: Display Results
The frontend displays the generated AI content and saved notes through an interactive interface.

## 🏗️ 6. System Architecture

The application uses the following architecture:

```text
             USER
               |
               v
       FRONTEND INTERFACE
       HTML / CSS / JavaScript
               |
               v
          FLASK BACKEND
          Python / Flask
               |
        +------+------+
        |             |
        v             v
   SUPABASE       GEMINI API
   PostgreSQL     Online AI Model
        |             |
        v             v
   Store and      Generate AI
   Retrieve Data  Responses
        |             |
        +------+------+
               |
               v
       RESPONSE TO USER
```

### Architecture Components

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Database | Supabase PostgreSQL |
| AI Integration | Google Gemini API |
| API Communication | HTTP / REST |
| Deployment | Render |
| Version Control | Git and GitHub |

## 🖥️ 7. Frontend Architecture

The frontend provides the user interface and communicates with the Flask backend.

Technologies used:

- HTML5 – Application structure.
- CSS3 – Styling and responsive layouts.
- Vanilla JavaScript – Dynamic interactions and API communication.

The frontend is responsible for displaying the dashboard, collecting user input, sending requests, and displaying application responses.

## 🔧 8. Backend Architecture

The backend is developed using Python Flask.

Responsibilities include:

- Processing frontend requests.
- Handling application logic.
- Managing authentication-related operations.
- Communicating with Supabase.
- Integrating the Gemini API.
- Returning appropriate responses.
- Handling errors and validating user inputs.

## 🗄️ 9. Supabase Database Integration

NoteMaster AI uses **Supabase PostgreSQL** as its online relational database.

Supabase provides database services and supports the storage and retrieval of application information.

Database responsibilities include:

- Managing user-related records where applicable.
- Storing notes and their associated information.
- Retrieving saved notes.
- Updating existing records.
- Deleting records when requested.
- Supporting user-specific data access through appropriate security policies.

**Database Platform:** Supabase PostgreSQL

**Official Documentation:** https://supabase.com/docs

*Add your actual database table names and schema here before final submission.*

## 🤖 10. AI Integration

NoteMaster AI integrates the **Google Gemini API** to provide AI-powered functionality.

**AI Integration Details:**

| Property | Details |
|---|---|
| AI Provider | Google |
| AI Service | Gemini API |
| Model | Add the exact Gemini model ID used in your code |
| Integration Type | Online AI API |
| Backend Integration | Python Flask |
| Communication | API requests and responses |

### AI Working Process

1. The user enters a topic or content.
2. The frontend sends the input to the Flask backend.
3. The backend prepares the request for the Gemini API.
4. Gemini processes the input and generates a response.
5. The backend receives and processes the response.
6. The generated result is returned to the frontend.

**Official Documentation:** https://ai.google.dev/gemini-api/docs

## 🔐 11. Authentication and Security

The application is designed to provide user authentication and controlled access.

Security considerations include:

- User registration and login.
- Session management.
- Server-side validation.
- Secure environment variable configuration.
- Protection of API credentials.
- Appropriate Supabase database access policies.

Sensitive credentials must never be committed to a public GitHub repository.

## 📡 12. API Documentation

The Flask backend acts as the communication layer between the frontend, Supabase, and Gemini API.

The API layer is responsible for:

- Authentication requests.
- Note management operations.
- AI generation requests.
- Database communication.
- Error handling and response processing.

Add the actual implemented API routes, HTTP methods, request formats, and response examples from your Flask backend here.

## 📁 13. Project Folder Structure

```text
NoteMaster-AI/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
│
├── backend/
│   ├── app.py
│   ├── routes/
│   ├── requirements.txt
│   └── ...
│
├── database/
│   └── ...
│
├── .env.example
├── .gitignore
└── README.md
```

*Update this example to match your actual GitHub repository folder structure.*

## 💻 14. Installation and Setup

### Prerequisites

- Python 3.11 or above.
- Git.
- A Supabase account.
- A Google Gemini API key.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project

```bash
cd NoteMaster-AI
```

### Step 3: Create a Virtual Environment

```bash
python -m venv .venv
```

### Step 4: Activate the Environment

For Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### Step 5: Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 6: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Add the required credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key
GEMINI_API_KEY=your_gemini_api_key
SECRET_KEY=your_secret_key
```

Use the exact variable names expected by your application. Never publish real credentials.

### Step 7: Run the Application

```bash
python backend/app.py
```

### Step 8: Open the Application

Visit:

http://127.0.0.1:5000

## 🚀 15. Deployment

The application is deployed using Render.

**Live Application:**

https://notemaster-ai.onrender.com/

The deployed application can be accessed through a web browser.

Deployment configuration should include the required environment variables and backend dependencies.

## 📸 16. Application Screenshots

Add screenshots of your actual application in this section.

Suggested screenshots:

1. Home Page
2. Registration Page
3. Login Page
4. Dashboard
5. Note Creation Page
6. AI Generation Interface
7. Saved Notes
8. Supabase Database Tables

Example:

```markdown
![Home Page](screenshots/home.png)
![Dashboard](screenshots/dashboard.png)
![AI Feature](screenshots/ai-feature.png)
```

## 🔮 17. Future Enhancements

- AI-powered automatic note summarization.
- PDF and document upload support.
- Export notes as PDF.
- Voice-to-text note creation.
- Improved note categorization.
- Personalized AI learning assistance.
- Enhanced dashboard analytics.
- Collaborative note sharing.

## 📚 18. References and Documentation

- Google Gemini API: https://ai.google.dev/gemini-api/docs
- Supabase Documentation: https://supabase.com/docs
- Flask Documentation: https://flask.palletsprojects.com/
- Python Documentation: https://docs.python.org/3/
- MDN Web Docs: https://developer.mozilla.org/
- Render Documentation: https://render.com/docs

## 👩‍💻 19. Project Information

**Project Name:** NoteMaster AI

**Project Type:** AI Integration-Based Full Stack Web Application

**Frontend:** HTML, CSS, JavaScript

**Backend:** Python Flask

**Database:** Supabase PostgreSQL

**AI Integration:** Google Gemini API

**Deployment:** Render

---

<p align="center">
  <strong>NoteMaster AI – Making Learning Smarter with Artificial Intelligence! 🚀</strong>
</p>
