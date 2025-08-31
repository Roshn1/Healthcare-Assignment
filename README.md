# 🏥 Healthcare Management System (MERN)

A full-stack **Healthcare Management System** built with the **MERN stack (MongoDB, Express.js, React, Node.js)**.
This project provides authentication (JWT), patient and doctor management, and secure API routes for healthcare applications.

---

## ✨ Features

* 🔐 **Authentication** (Register & Login with JWT)
* 👨‍⚕️ **Doctors Management** (CRUD operations)
* 🧑‍🤝‍🧑 **Patients Management** (CRUD operations)
* 📅 **Appointments** between doctors and patients
* ⚡ Built with **MERN stack**
* 🛠️ API tested using **Postman**

---

## 🚀 Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Authentication:** JWT (JSON Web Tokens)
* **API Testing:** Postman

---

## 📂 Project Structure

```
Healthcare/
│
├── client/             # React frontend
│   └── src/
│       ├── components/ # UI Components
│       └── pages/      # Pages (Login, Register, Dashboard)
│
├── server/             # Express backend
│   ├── controllers/    # Business logic
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── middleware/     # Auth & Validation
│   └── server.js       # App entry point
│
└── README.md           # Documentation
```


---

## 🧪 API Testing with Postman

* **Register User:** `POST /api/auth/register`
* **Login User:** `POST /api/auth/login`
* **Patients CRUD:** `/api/patients`
* **Doctors CRUD:** `/api/doctors`
* **Appointments:** `/api/appointments`



