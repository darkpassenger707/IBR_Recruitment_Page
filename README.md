# Imperial Recruitment Bureau (IBR) Portal

A full-stack web application designed to streamline the enlistment and recruitment enrollment process. The platform features a responsive React-based user interface connected to a secure Node.js/Express backend, storing recruit profiles seamlessly within a MySQL database.

## 🚀 Project Architecture

The application is structured into two main components:
*   **Frontend**: Built with React and Vite for rapid development and high-performance static rendering.
*   **Backend**: A Node.js and Express REST API that handles database interactions, request validation, and environment security.

---

## 🛠️ Tech Stack

*   **Frontend**: React.js, Vite, Modern CSS / Tailwind CSS
*   **Backend**: Node.js, Express.js
*   **Database**: MySQL
*   **Environment Management**: Dotenv

---

## 📦 Directory Structure

```text
IBR Recruitment Page/
├── public/              # Frontend static assets
├── src/                 # React source code (components, styles, etc.)
├── server/              # Node.js backend environment
│   ├── .env             # Database & server credentials (git-ignored)
│   ├── index.js         # Express app entry point
│   └── package.json     # Backend dependencies & scripts
├── index.html           # Frontend entry point
├── package.json         # Frontend dependencies & scripts
└── README.md            # Project documentation
