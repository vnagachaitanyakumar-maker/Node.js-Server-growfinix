# Node.js-Server-growfinix

# Node.js Local Server

A basic HTTP server created using pure Node.js core modules without Express.js.

---

## 📌 Objective

Create a local server using Node.js that:

- Serves HTML content
- Handles multiple routes
- Uses Node.js `http` module
- Returns proper status codes
- Displays a custom 404 page

---

## 🛠 Tech Stack

- Node.js
- HTTP Core Module
- HTML

---

## 📂 Features

- `http.createServer()`
- `res.writeHead()` for headers and status codes
- `Content-Type: text/html`
- HTML Template Literals
- Routing support
- Home Page (`/`)
- About Page (`/about`)
- 404 Error Handling
- Browser + Curl Testing

---

## 📁 Project Structure

```bash
project-folder/
│
├── server.js
└── README.md
```

---

## 🚀 How to Run

### Step 1: Install Node.js

Download and install Node.js:

https://nodejs.org

---

### Step 2: Open Terminal

Navigate to project folder:

```bash
cd project-folder
```

---

### Step 3: Run Server

```bash
node server.js
```

---

## ✅ Server Running

Output:

```bash
Server running at http://localhost:3000
```

---

## 🌐 Routes

### Home Page

```bash
http://localhost:3000/
```

### About Page

```bash
http://localhost:3000/about
```

### 404 Page

```bash
http://localhost:3000/random
```

---

## 🧪 Testing with Curl

### Home Route

```bash
curl http://localhost:3000
```

### About Route

```bash
curl http://localhost:3000/about
```

### Invalid Route

```bash
curl http://localhost:3000/test
```

---

## 📚 Concepts Used

- Node.js HTTP Module
- HTTP Status Codes
- Routing
- HTML Response
- Template Literals
- Local Server Setup

---

## 👨‍💻 Author

V Naga Chaitanya Kumar

---

## ⭐ GitHub

If you like this project, give it a star ⭐
