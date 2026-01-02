# 🚀 Dynamic Flow Form Builder

A powerful **Server-Driven UI (SDUI)** platform that enables you to visually design and manage dynamic forms for your mobile and web applications. 

Stop rebuilding your app just to add a field. Use the **Flow Editor** to drag-and-drop form elements, define logic, and instantly push updates to your users.

![Project Status](https://img.shields.io/badge/status-prototype-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Key Features

- **🎨 Visual Flow Editor**: Built with React Flow, allowing you to drag, drop, and connect form nodes (Input, Email, Password, Select, etc.).
- **⚡ Instant Updates**: Changes made in the editor are saved as JSON and served via API. Your client apps render these changes instantly without a new release.
- **🛠️ Dashboard Management**: Create, update, and delete different form flows ("Questions") from a central dashboard.
- **💾 SQLite Persistence**: Lightweight and fast data storage for both form metadata and the visual graph structure.
- **🌗 Modern UI**: Clean, responsive interface built with React, Tailwind CSS, and Lucide Icons.

## 🏗️ Architecture

The project is structured as a monorepo-style full-stack application:

- **Frontend (`/src`)**: 
  - **React 18** + **Vite** for a blazing fast dev experience.
  - **Zustand** for state management.
  - **@xyflow/react** for the node-based editor.
  - **Tailwind CSS** for styling (following a strict design system).
  
- **Backend (`/backend`)**:
  - **Node.js** + **Express** REST API.
  - **SQLite** (`better-sqlite3`) for data storage.
  - Serves flow configurations via JSON endpoints.

## 🚀 Getting Started

Follow these steps to get the project running locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/dynamic-flow-form-builder.git
cd dynamic-flow-form-builder
```

### 2. Setup Backend

The backend runs on port `5000` and handles the database.

```bash
cd backend
npm install
node server.js
```
*You should see: ✨ Server started at http://localhost:5000*

### 3. Setup Frontend

Open a new terminal window, go back to the root directory, and start the React app.

```bash
# From the root directory
npm install
npm run dev
```
*The app will typically run at http://localhost:5173*

## 📖 Usage Guide

1.  **Create a Form**: Go to the "Questions" tab and click "Create New Question".
2.  **Edit Flow**: Click the "Edit" (pencil) icon on a question to open the **Flow Editor**.
3.  **Design**: 
    - Drag nodes from the palette on the left.
    - Connect them to define the flow order.
    - Click a node to edit its properties (Label, Placeholder, Required, etc.).
4.  **Save**: Click "Save Form" to persist changes to the database.
5.  **Integrate**: Your mobile/web app can now fetch the flow configuration:
    ```http
    GET http://localhost:5000/flows/{questionId}
    ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
