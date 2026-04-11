Task Manager App

A full-stack Task Manager application built with:

Frontend: React Native (runs on Android/iOS emulator)
Backend: Django REST API
Database: Firebase (Firestore / Realtime DB assumed)

Features
Frontend (React Native)
Displays list of tasks
Add new tasks via form
Mark tasks as completed
Delete tasks
Loading & error states handling
Backend (Django REST API)
RESTful API endpoints for task operations
Input validation for task data
JSON-based responses
Clean modular structure


Setup Instructions
1. Clone Repository
git clone <your-repo-url>
cd project-root

2. Backend Setup (Django)
   
Step 1: Create Virtual Environment
cd backend
python -m venv venv

Activate:
Windows:
venv\Scripts\activate

Step 2: Install Dependencies
pip install -r requirements.txt

Step 3: Run Migrations
python manage.py migrate

Step 4: Start Server
python manage.py runserver

Backend will run at:

http://127.0.0.1:8000/

3. Frontend Setup (React Native)
Step 1: Install Dependencies
cd frontend
npm install

Step 2: Configure API URL

Update your API base URL in:

src/services/api.js

Example:

const BASE_URL = "http://10.0.2.2:8000/api/";

Use 10.0.2.2 for Android emulator instead of localhost

Step 3: Run App

For Android:

npx react-native run-android

For iOS (Mac only):

npx react-native run-ios
🔥 Firebase Setup

If using Firebase Firestore:

Create Firebase project
Enable Firestore Database
Download config file:
google-services.json (Android)
GoogleService-Info.plist (iOS)
Place files in respective native folders:
android/app/
ios/
Add Firebase config in:
frontend/src/config/firebase.js


Assumptions & Trade-offs
This project assumes a simple task schema (e.g., id, title, completion status, timestamp) and does not include user authentication, 
meaning all tasks are treated as globally accessible rather than user-specific. Firebase is used as the database layer while Django 
exposes a REST API, introducing a hybrid architecture where data handling may overlap between services.

A trade-off of this design is increased system complexity due to using both Firebase and Django instead of a single backend
source of truth. This was done to demonstrate flexibility and integration skills but may not be optimal for production scalability. 
Additionally, state management on the frontend is kept lightweight (React state/Context) instead of using advanced solutions like Redux,
prioritizing simplicity over scalability. Backend validation is intentionally minimal to keep the API straightforward, and the application
is primarily optimized for emulator-based testing rather than production deployment environments.
