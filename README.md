# 💰 SpendSense

SpendSense is a smart financial insights application that analyzes bank statements and helps users understand their spending patterns through an interactive UI and conversational interface.

The application combines structured financial analytics with intelligent insights to provide a clear view of expenses, top merchants, and saving opportunities.

---

## 🚀 Features

### 📂 Upload Bank Statement

* Upload PDF bank statements
* Extract and process transactions automatically

### 💬 Chat Interface

* Ask questions like:

  * "How much did I spend on food?"
  * "What are my top expenses?"
* Powered by intelligent backend (RAG + embeddings)

### 📊 Financial Insights

* Category-wise spending breakdown
* Top merchants detection
* Rule-based insights (e.g., high spending alerts)
* AI-generated financial suggestions

### 🧠 Smart Analysis

* Hybrid RAG (semantic + rule-based)
* Merchant detection
* Category classification

---

## 🏗️ Tech Stack

### Frontend

* React (TypeScript)
* Vite
* CSS (custom styling)

### Backend (Separate Service)

* Java + Spring Boot
* Spring AI
* Ollama (local LLM)
* PDFBox (PDF parsing)

---

## 📁 Project Structure

```text
src/
 ├── api/                # API integration layer
 ├── components/         # UI components (Upload, Chat, Insights)
 ├── pages/              # Page-level components
 ├── App.tsx             # Root component
 ├── main.tsx            # Entry point
```

---

## ⚙️ Setup & Run

### 1️⃣ Install dependencies

```bash
npm install
```

---

### 2️⃣ Start development server

```bash
npm run dev
```

---

### 3️⃣ Open in browser

```text
http://localhost:5173
```

---

## 🔗 Backend Integration

Make sure backend is running on:

```text
http://localhost:8080
```

### Required APIs:

| API                                        | Description            |
| ------------------------------------------ | ---------------------- |
| POST `/api/v1/finSight/upload/pdf`         | Upload statement       |
| POST `/api/v1/finSight/embedded-model/ask` | Ask questions          |
| GET `/api/v1/insights`                     | Get financial insights |
| GET `/api/v1/insights/summary`             | Get summary            |

---

## ⚠️ Important Configuration

### CORS (Backend)

Ensure backend allows:

```text
http://localhost:5173
```

---

## 🧪 Example Questions

* How much did I spend on food?
* What are my top merchants?
* Where am I spending too much?
* How can I save money?

---

## 🎯 Key Highlights

* Clean separation of UI and backend
* Type-safe API integration (TypeScript)
* Structured API responses using DTOs
* Real-world financial insights use case
* Local AI setup (no external dependency)

---

## 🔥 Future Enhancements

* 📊 Charts (category-wise spending visualization)
* 📱 Responsive mobile UI
* 📅 Monthly trend analysis
* 💾 Persistent storage (database)
* 🔔 Smart alerts & notifications
* 🌐 Deployment (Docker / Cloud)

---

## 🧠 Design Principles

* Simple and user-friendly (non-technical users)
* Clean API contracts (DTO-based responses)
* Scalable architecture (modular components)
* Hybrid intelligence (rule-based + AI)

---

## 📌 Note

This project is part of a full-stack system where the backend performs:

* Transaction parsing
* Categorization
* Embedding-based retrieval
* AI-driven insights

---

## 👨‍💻 Author

**Avdhut Parab**

---

## ⭐ Final Thought

SpendSense focuses on making financial understanding simple, intuitive, and accessible — without exposing technical complexity to end users.
