# 🚀 Task Manager Application

A modern **Angular-based Task Manager application** built through a structured **10-day advanced Angular training program**, focusing on **real-world frontend architecture, state management, and scalable HTTP handling patterns**.

This project is a **frontend-focused application**, with APIs simulated using **json-server**, designed to demonstrate production-level Angular concepts without backend dependency.

---

# 📌 Project Overview

The application allows:

* Creating and managing tasks
* Viewing tasks in a dynamic data grid
* Performing CRUD operations
* Managing global state using NgRx
* Handling API communication using a **robust interceptor pipeline**
* Providing seamless UX with loading, retry, and error handling

---

# 🎯 Training-Based Implementation (Day 1 → Day 10)

---

## 🟢 Day 1–2: Angular Fundamentals

* Project setup using Angular CLI
* Understanding components, templates, and data binding
* Event binding and basic UI interactions
* Introduction to Angular project structure

---

## 🟢 Day 3–4: Forms & Component Communication

* Template-driven and reactive forms
* Form validation and error handling
* Parent-child communication using `@Input` and `@Output`
* Structuring reusable components

---

## 🟢 Day 5: Services & Dependency Injection

* Creating Angular services
* Using Dependency Injection
* Centralizing business logic
* Sharing data across components

---

## 🟢 Day 6: Routing & Navigation

* Configuring Angular Router
* Route navigation between views
* Lazy loading concepts
* Structuring feature-based modules

---

## 🟢 Day 7: State Management (NgRx)

* Implementing NgRx Store
* Creating:

  * Actions
  * Reducers
  * Selectors
  * Effects
* Managing global state for tasks
* Handling async API calls via Effects

---

## 🟢 Day 8: UI Enhancements (Angular Material)

* Using Angular Material components
* Dialogs for Add/Edit tasks
* Snackbar for notifications
* Improved form UI/UX
* Responsive layouts

---

## 🟢 Day 9: Data Grid Integration (AG Grid)

* Displaying tasks using **AG Grid**
* Sorting and filtering
* Custom cell rendering
* Handling large datasets efficiently

---

## 🟢 Day 10: Advanced HTTP Handling

### 🔥 Complete Interceptor Pipeline

```text
Request:
Logging → Offline → Auth → Loading → Retry → Backend

Response:
Backend → Error → Retry → Loading → Logging
```

---

### ✅ Interceptors Implemented

#### 📊 LoggingInterceptor

* Logs request & response
* Measures API response time

---

#### 🌐 OfflineInterceptor

* Detects internet availability
* Blocks API calls when offline
* Prevents unnecessary failures

---

#### 🔐 AuthInterceptor

* Attaches JWT token to requests
* Handles token expiry
* Implements **refresh token logic**
* Queues concurrent requests during refresh

---

#### ⏳ LoadingInterceptor

* Global loading spinner
* Handles multiple concurrent requests using counter
* Uses RxJS `finalize()`

---

#### 🔁 RetryInterceptor

* Retries failed API calls
* Exponential backoff strategy
* Avoids retry for client errors (4xx)

---

#### ❌ ErrorInterceptor

* Centralized error handling
* Handles:

  * 401 → redirect/login flow
  * 404 → resource not found
  * 500 → server error

---

# 🧠 Core Architecture Concepts

---

## 🔄 Middleware-Based HTTP Design

* Angular interceptors used as **middleware pipeline**
* Clean separation of concerns
* Reusable and scalable request handling

---

## 🧠 Reactive Programming (RxJS)

* Used operators:

  * `switchMap`
  * `retryWhen`
  * `scan`
  * `delayWhen`
  * `finalize`
* Built resilient async workflows

---

## 🧱 State Management (NgRx)

* Centralized state store
* Predictable data flow
* Separation of UI and business logic

---

## 📡 Network Awareness

* Detect online/offline status
* Prevent API failures proactively

---

## 🛡 Global Error Handling

* Captures runtime (non-HTTP) errors
* Prevents app crashes
* Displays user-friendly messages

---

# 🧱 Project Structure

```id="taskmanagerstruct2"
src/app/
│
├── core/
│   ├── interceptors/     # Logging, Auth, Retry, Error, Offline, Loading
│   ├── services/         # Auth, Loading, Network
│   ├── global-error-handler/
│
├── features/
│   ├── tasks/            # Task feature module
│
├── store/
│   ├── tasks/            # NgRx (actions, reducers, effects)
│
├── shared/               # Reusable UI components
│
├── app.config.ts         # Providers & interceptor configuration
├── app.routes.ts         # Routing
```

---

# ⚙️ Setup Instructions

---

## 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd task-manager
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Start Mock Backend (json-server)

```bash
npx json-server --watch db.json --port 3000
```

---

## 4️⃣ Run Angular App

```bash
ng serve
```

---

## 5️⃣ Access Application

* Frontend: http://localhost:4200
* Mock API: http://localhost:3000

---

# 🧪 Features Implemented

---

## 📋 Task Management

* Create, view, delete tasks
* AG Grid integration for data display
* Real-time UI updates via NgRx

---

## 🔐 Authentication (Simulated)

* JWT-like token stored in localStorage
* Token expiry simulation
* Automatic logout on expiry
* Token refresh mechanism

---

## ⚡ UI Enhancements

* Angular Material components
* Snackbar notifications
* Dialog-based forms
* Global loading spinner

---

# 🚀 Advanced Features

---

## 🔁 Token Refresh System

* Prevents multiple refresh calls
* Queues pending requests
* Replays requests after token refresh

---

## 📡 Offline Handling

* Detects network disconnection
* Blocks API calls
* Displays offline banner

---

## ⚡ Resilience Mechanism

* Retry failed API calls
* Exponential backoff strategy

---

# 🚀 Future Improvements

* Real backend integration (Node.js / FastAPI)
* Role-based authentication (RBAC)
* WebSocket real-time updates
* Docker deployment
* Unit & integration testing
* Server-side pagination & filtering
* Enhanced UI/UX

---

# 🧠 Key Learnings

* Angular architecture (core, shared, feature modules)
* HTTP interceptor design patterns
* RxJS advanced operators
* NgRx state management
* Error handling strategies
* Real-world frontend system design

---

# 👨‍💻 Author

**Nitin Alex Vaidyan**

---
