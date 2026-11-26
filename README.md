# Osumare Full-Stack Assignment: Task Manager API & Responsive Landing Page

This repository contains the complete full-stack assignment submission for the backend development and front-end design project at **Osumare Marketing Solutions Pvt. Ltd.** Both layers are built from scratch, optimized for performance, and hosted on cloud environments.

🔗 Live Production Resource Links
Live Frontend Website UI:https://osumare-real-estate-landing-37oc.vercel.app/
Live Backend API Gateway:https://osumare-task-api.onrender.com/tasks
GitHub Repository: https://osumare-real-estate-landing-37oc.vercel.app/

---

 🛠️ Project Architecture Report & Algorithm Selections

1. Backend RESTful Engine
Framework: Node.js paired with Express.js to facilitate lightning-fast HTTP request filtering routes.
In-Memory Data Store: Uses an un-indexed linear array structure. This choice provides instantaneous $O(1)$ lookups and operations for standard collection payloads, keeping execution light and database overhead at zero.
Data Sanitization & Safeguards:Strict conditional logic guards the `POST` and `PUT` endpoints. If parameters contain malicious formatting or whitespace voids, it intercepts them early and issues an appropriate `400 Bad Request` status code.

 2. Frontend Layout & Accessibility
* **Framework:** React 18 using functional architecture hooks (`useState`, `useEffect`) and the modern `createRoot` rendering client pipeline.
* **Responsive Fluid Design:** Styled with absolute raw CSS Flexbox wraps and auto-fitting Grid structures. The container completely shifts shapes based on mobile, tablet, or high-definition desktop monitor viewports without clipping text elements.
* **WCAG Accessibility Compliance:** Outfitted with standard explicit layout roles and structural elements (`<header>`, `<main>`, `<section>`) to support screen readers flawlessly.

---

## 💾 System Setup & Local Installation

Ensure you have **Node.js (v18 or higher)** installed on your machine.

### Clone the Repository
```bash
git clone https://github.com.git
cd osumare-real-estate-landing
```

### 1. Initialize the Backend Gateway
```bash
cd Backend
npm install
node server.js
```
*The terminal will display: `Backend server running on port 5000`*

### 2. Initialize the Frontend UI
Open a separate, secondary terminal window and run:
```bash
cd frontend
npm install
npm start
```
*Your browser will automatically open the responsive client on `http://localhost:3000`*

---

## 📊 API Documentation & Endpoints

All data payloads are formatted using standardized, strict JSON structures.

### 1. Fetch All Tasks (With Pagination/Filtering Bonus Options)
* **Route:** `GET /tasks`
* **Query Parameters (Optional):**
  * `completed` (boolean): Filters results (`true` or `false`)
  * `sort` (string): Orders creation dates (`asc` or `desc`)
  * `page` (number): Target offset window index (defaults to `1`)
  * `limit` (number): Item batch ceiling footprint (defaults to `10`)

* **Sample Curl Request:**
```bash
curl -X GET "http://localhost:5000/tasks?completed=false&sort=desc&page=1&limit=2"
```

* **Sample JSON Response Output:**
```json
{
  "meta": {
    "totalItems": 2,
    "currentPage": 1,
    "totalPages": 1
  },
  "data": [
    {
      "id": 3,
      "title": "Optimize Landing Page Elements",
      "description": "Configure lazy loading and compress images",
      "completed": false,
      "createdAt": "2026-11-26T09:15:00.000Z"
    },
    {
      "id": 2,
      "title": "Build React App Shell",
      "description": "Setup modular semantic layout structures",
      "completed": false,
      "createdAt": "2026-11-25T14:30:00.000Z"
    }
  ]
}
```

### 2. Fetch Single Task By Unique ID
* **Route:** `GET /tasks/:id`
* **Sample Curl Request:**
```bash
curl -X GET http://localhost:5000/tasks/2
```
* **Success Response (200 OK):**
```json
{
  "id": 2,
  "title": "Build React App Shell",
  "description": "Setup modular semantic layout structures",
  "completed": false,
  "createdAt": "2026-11-25T14:30:00.000Z"
}
```

### 3. Create a New Task Objective
* **Route:** `POST /tasks`
* **Headers:** `Content-Type: application/json`
* **Sample Curl Request:**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Deploy Fullstack App", "description": "Launch projects onto Render and Vercel cloud"}'
```
* **Success Response (201 Created):**
```json
{
  "id": 4,
  "title": "Deploy Fullstack App",
  "description": "Launch projects onto Render and Vercel cloud",
  "completed": false,
  "createdAt": "2026-11-27T00:05:00.000Z"
}
```

### 4. Update an Existing Task Matrix
* **Route:** `PUT /tasks/:id`
* **Headers:** `Content-Type: application/json`
* **Sample Curl Request:**
```bash
curl -X PUT http://localhost:5000/tasks/2 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```
* **Success Response (200 OK):**
```json
{
  "id": 2,
  "title": "Build React App Shell",
  "description": "Setup modular semantic layout structures",
  "completed": true,
  "createdAt": "2026-11-25T14:30:00.000Z"
}
```

### 5. Remove Task Target Objective
* **Route:** `DELETE /tasks/:id`
* **Sample Curl Request:**
```bash
curl -X DELETE http://localhost:5000/tasks/1
```
* **Success Response (200 OK):**
```json
{
  "message": "Task 1 has been successfully deleted."
}
```

---

## 🚫 Standard Error Mappings & Mismatches

| HTTP Status Code | Scenario Trigger | Fixed JSON Error Output Payload |
| :--- | :--- | :--- |
| **`400 Bad Request`** | Title or Description fields are missing / blank strings. | `{"error": "Validation Error: Title and Description are required parameters."}` |
| **`404 Not Found`** | Targeted specific unique ID number does not exist inside memory arrays. | `{"error": "Task not found."}` |
| **`404 Not Found`** | Misspelled or undefined endpoint paths query the route entry gateway. | `{"error": "Route not found."}` |
| **`500 Server Error`** | Unhandled core parsing runtime exceptions block active memory cycles. | `{"error": "An internal server error occurred."}` |

---
Developed with absolute care by **Vaishali Kale** for the Osumare Fullstack Evaluation Board.
