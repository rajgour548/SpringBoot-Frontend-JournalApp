

<div align="center">

# Journal App – Frontend

**A responsive frontend for a personal journal application.**

Built with React, TypeScript, Vite, and Material UI.

[![React](https://img.shields.io/badge/React-Frontend-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Material UI](https://img.shields.io/badge/Material%20UI-Components-007FFF?logo=mui)](https://mui.com/)

</div>

---

## Overview

The Journal App frontend provides a user-friendly interface for interacting with the Journal App backend.

Users can register, log in, and manage their personal journal entries through a responsive interface. The frontend communicates with the Spring Boot backend using HTTP requests and JWT-based authentication.

## Architecture

```mermaid
flowchart LR
    User[User]
    Frontend[React Frontend]
    Backend[Spring Boot Backend]

    User --> Frontend
    Frontend -->|HTTP Requests / JWT| Backend
```

The frontend handles the user interface and communicates with the backend for authentication and journal-related operations.

## Features

- **User Authentication:** Signup and login functionality.
- **JWT Authentication:** Token-based authentication for secured requests.
- **Journal Management:** Create, update, and delete journal entries.
- **Responsive UI:** Designed for desktop and mobile screens.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type-safe JavaScript |
| Vite | Development server and build tool |
| Material UI | UI components and styling |
| JWT | Token-based authentication |
| npm | Package management |

## Local Setup

### Prerequisites

Install or prepare the following:

- Node.js
- npm
- Journal App backend running locally

### 1. Clone the Repository

```bash
git clone https://github.com/rajgour548/SpringBoot-Frontend-JournalApp.git
cd SpringBoot-Frontend-JournalApp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
VITE_BACKEND_URL=http://localhost:8080
```

Update the backend URL if your backend is running on a different host or port.

### 4. Start the Development Server

```bash
npm run dev
```

The frontend will be available at the local URL provided by Vite in the terminal.

## Backend Integration

This frontend requires the Journal App Spring Boot backend to be running for authentication and journal management operations.

**Backend Repository:**

[Spring Boot Journal App](https://github.com/rajgour548/Springboot-journalApp)

---

<div align="center">

**Built as part of a full-stack Journal App project.**

</div>

