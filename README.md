# User Feedback Platform with AI Sentiment Analysis

A full-stack application built with **Django (backend)** and **React (frontend)** to collect and analyze user feedback using AI sentiment analysis.

## 🚀 Features
- **User SignUp & SignIn** – Register and authenticate users securely.
- **Feedback Form** – Submit ratings and comments.
- **AI Sentiment Analysis** – Detect emotions and sentiment using a sample dataset.
- **Admin Dashboard** – Static login (`admin/admin123`) with feedback sentiment reports and summary.
- **Responsive UI** – Modern interface built with React & Tailwind CSS.

## 🛠 Tech Stack
- **Backend:** Django, Django REST Framework
- **Frontend:** React, CSS,Bootstrap
- **Database:** SQLite/MySQL
- **ML:** Python sentiment analysis (NLTK/TextBlob/Scikit-learn)

## 📦 Installation
### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

Frontend
cd frontend
npm install
npm start

📊 Admin Login
Username: admin
Password: admin123
