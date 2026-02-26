# 📊 AnantNetra Analytics Dashboard

A professional MERN stack analytics dashboard that visualizes data using interactive charts. Built for performance and clean UI/UX.

## 🚀 Features
* **Interactive Dashboard:** 5 types of charts (Bar, Line, Area, Pie, and Composed) using Recharts.
* **Real-time Filtering:** Filter data by categories (Electronics, Clothing, Home) with instant UI updates.
* **Authentication:** Secure login/logout functionality for authorized access.
* **Responsive Design:** Fully optimized for mobile, tablet, and desktop views.
* **REST API Integration:** Data fetched from a Node.js/Express backend.

---

## 📸 Screenshots

### 1. Analytics Dashboard
![Dashboard](./screenshots/dashboard.png)
<img width="1874" height="955" alt="Screenshot 2026-02-26 233312" src="https://github.com/user-attachments/assets/46254adc-454a-452a-ac61-7d3b297d9e8e" />
<img width="1875" height="954" alt="Screenshot 2026-02-26 233325" src="https://github.com/user-attachments/assets/46ed35fd-f108-4e01-bc67-d3017a732e27" />


---

## 🛠️ Tech Stack
* **Frontend:** React.js, Tailwind CSS, Recharts, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Local/Atlas)

---

## 🏃‍♂️ How to Run Locally

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd anantnetra-dashboard
```

### 2. SetUp Backend
```bash
cd backend
npm install
node seed.js  # To seed initial data into DB
npm start     # Runs on http://localhost:5000
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start     # Runs on http://localhost:3000
```
## 📁 Project Structure

```text
anantnetra-dashboard/
├── backend/                # Node.js & Express Server
│   ├── config/             # Database connection (db.js)
│   ├── controllers/        # Route logic (analytics & auth)
│   ├── models/             # Mongoose Schemas (Data & User)
│   ├── routes/             # API Endpoints (analytics & auth)
│   ├── seed.js             # Initial data script
│   └── server.js           # Backend entry point
└── frontend/               # React Frontend
    ├── public/             # Static assets
    └── src/                # React source code
        ├── components/     # UI Components (Login.js)
        ├── services/       # API calling functions
        ├── App.js          # Main Application Logic
        ├── Dashboard.js    # Visualization Components
        └── index.js        # Frontend entry point
