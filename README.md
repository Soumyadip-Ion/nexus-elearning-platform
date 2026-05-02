# Nexus E-Learning Platform 🚀
A modern, full-stack MERN (MongoDB, Express, React, Node.js) application designed to provide a seamless learning experience with AI-powered assistance.

---

## 🌟 Key Features

### **Core Features**
*   **Dynamic Course Catalog**: Browse and search for courses across various categories (Programming, Data Science, Humanities).
*   **Secure Authentication**: Fully functional Login and Signup system with JWT-based protection.
*   **Student Dashboard**: A personalized overview of enrolled courses and learning progress.
*   **Responsive UI**: Optimized for all devices with a sleek **Dark/Light Mode** toggle.
*   **Shopping Cart**: Add-to-cart functionality for premium courses with a persistent storage system.

### **Advanced Features**
*   **🤖 AI Tutor (Doubt Solver)**: Integrated AI assistant powered by Groq (LLama-3) to help students solve programming and academic doubts in real-time.
*   **🎓 Automated Certificate Generation**: Students can generate and view professional certificates for completed or free courses.
*   **🔔 Real-time Notifications**: Custom notification system for promotional offers and portal updates.
*   **🎬 Interactive Demos**: Video demo integration for every course card.

---

## 🛠️ How to Make it Work (Setup Instructions)

To run this project locally, follow these steps to ensure the database and AI features are active:

### **1. Prerequisites**
*   Node.js installed
*   MongoDB Atlas account (or local MongoDB)
*   Groq API Key (for the AI Tutor)

### **2. Environment Configuration**
For security, the secret keys are not included in this repository. 
1.  Navigate to the `elearning-backend` folder.
2.  Find the file named `.env.example`.
3.  **Rename** it to `.env`.
4.  Fill in your credentials:
    
```text
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    GROQ_API_KEY=your_groq_api_key
    JWT_SECRET=any_random_secret_string
    ```

### **3. Installation**
Open two terminals:

**Backend:**
```bash
cd elearning-backend
npm install
npm run dev

**Frontend**
cd elearning-frontend
npm install
npm run dev
