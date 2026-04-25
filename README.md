# 📚 Content Broadcasting System (Backend)

A backend system where **teachers upload subject-based content**, **principals approve it**, and **students access it via a public API with time-based scheduling and rotation**.

---

## 🚀 Tech Stack

* Node.js
* Express.js
* MySQL
* Sequelize ORM
* JWT Authentication
* Multer (File Upload)

---

## 🎯 Features

* 🔐 Authentication (JWT-based)
* 👥 Role-Based Access Control (Teacher / Principal)
* 📤 Content Upload (Images only: JPG, PNG, GIF)
* ✅ Approval Workflow (Principal only)
* ⏱️ Time-based Scheduling (start_time, end_time)
* 🔁 Rotation Logic (duration-based content switching)
* 🌐 Public API for live content
* ⚠️ Edge Case Handling (no content, invalid subject, etc.)

---

## 📁 Project Structure

```
src/
├── controllers/
├── routes/
├── models/
├── middlewares/
├── config/
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/content-broadcasting-system.git
cd content-broadcasting-system
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Create `.env` File

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=content_system
DB_PORT=3306

JWT_SECRET=your_secret_key
PORT=3000
```

### 4️⃣ Run Server

```bash
nodemon index.js
```

---

## 🔐 Authentication APIs

### Register

```
POST /auth/register
```

### Login

```
POST /auth/login
```

---

## 📤 Content APIs

### Upload Content (Teacher only)

```
POST /content/upload
```

### Get Pending Content (Principal)

```
GET /content/pending
```

### Approve Content

```
PATCH /content/:id/approve
```

### Reject Content

```
PATCH /content/:id/reject
```

---

## 🌐 Public API (Core Feature)

### Get Live Content

```
GET /content/live/:teacherId
GET /content/live/:teacherId?subject=Maths
```

---

## 🧠 Scheduling & Rotation Logic

* Only **approved content** is considered
* Content must be within **start_time and end_time**
* Each content has a **duration (default: 5 mins)**
* System calculates active content using:

  * total duration cycle
  * elapsed time
* No cron jobs used → fully **dynamic & scalable**

---

## ⚠️ Edge Cases Handled

* No approved content → `"No content available"`
* Outside time window → not shown
* Invalid subject → empty response
* Missing duration → default applied

---

## 📌 Assumptions

* Only image files are supported
* Default rotation duration = 5 minutes
* Single teacher-based broadcasting endpoint

---

## ❌ Limitations

* Files stored locally (no S3)
* No caching (Redis not implemented)
* No pagination/filters (basic version)

---

## 🚀 Future Improvements

* Redis caching for `/live` API
* AWS S3 file storage
* Rate limiting
* Subject-wise analytics

---

## 👨‍💻 Author

Vijay Rajput
