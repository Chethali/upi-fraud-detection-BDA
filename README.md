# UPI Fraud Detection BDA Project

## 🚀 Overview
This project detects fraudulent UPI transactions using **Apache Spark** and a **Machine Learning pipeline**. It features a **React frontend** for file upload and visualization, and a **Flask backend** for processing large CSV datasets.

---

## 🛠 Technologies Used
- **Backend:** Python, Flask, Pandas, NumPy
- **Frontend:** React, Bootstrap, Recharts
- **Big Data:** Apache Spark
- **Other:** Axios (HTTP requests), Flask-CORS, UUID

---

## ⚙️ Features
- Upload large CSV files of UPI transactions
- Calculate basic statistics:
  - Total transactions
  - Total transaction amount
  - Average transaction amount
- Detect anomalies (top 5% transaction amounts)
- Display frauds with charts and tables
- Dynamic frontend with React + Recharts
- BDA pipeline performance stats

---

## 🗂 Project Structure

upi-fraud-detection-bda/
├─ backend/
│ ├─ app.py
│ ├─ requirements.txt
│ └─ uploads/ # empty, do not include CSVs
├─ frontend/
│ ├─ src/
│ ├─ package.json
│ └─ package-lock.json
├─ .gitignore
└─ README.md

---

## 💻 How to Run

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py

cd frontend
npm install
npm start
