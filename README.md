# 🧩 Article Dashboard - React Frontend

This React application connects with the custom WordPress plugin **`article-dashboard`** via secure REST API to display and manage articles.

It demonstrates integration between **WordPress (as a headless backend)** and **React (as a modern frontend)** using **JWT authentication**, with secure data and media handling.

---

## 🚀 Features Implemented

### 🔹 Core Functionality
- **Fetch Articles:** Retrieves data from `/article/v1/list` endpoint with JWT authentication.
- **Display List:** Shows article ID, title, author, and reading time.
- **Secure File Upload:** Uploads JPG/PNG files (under 2MB) and attaches them as the article’s featured image using `/article/v1/upload-thumbnail`.

### 🔹 User Interface
- Clean and responsive layout built with functional React components.
- Dropdown selection to choose article for thumbnail upload.
- Real-time success message and image preview after upload.
- Loading and error handling for all API calls.

### 🔹 Code Architecture
- Modular codebase using **hooks**, **services**, and **reusable components**.
- Centralized API handling via `axios` and JWT authorization headers.
- Configurable `.env` file for API base URL and token.
- Built with scalability in mind — easy to extend with new endpoints.

### 🔹 Authentication
- Uses **JWT (JSON Web Token)** for all authenticated API requests.
- Token is stored locally (in `.env` or `localStorage`) for demo purposes.
- WordPress backend secured via `jwt-auth/v1/token`.

### 🔹 Technologies
- **React (Hooks + Functional Components)**
- **Axios** for REST communication
- **WordPress REST API (Custom endpoints)**
- **JWT Auth** for secure access

---

## ⚙️ Setup & Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Talhahafeezme/article-dashboard-react.git
   cd article-dashboard-react
