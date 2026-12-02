# Journal App – Frontend

\<p align="center">   A responsive journal application frontend built with React, TypeScript, and Material UI. It connects to a Spring Boot backend to provide user authentication and journal management. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-Frontend-blue?logo=react](https://img.shields.io/badge/React-Frontend-blue?logo=react)" alt="React" />   \<img src="[https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)" alt="Vite" />   \<img src="[https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript](https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript)" alt="TypeScript" />   \<img src="[https://img.shields.io/badge/Material%20UI-Components-007FFF?logo=mui](https://img.shields.io/badge/Material%20UI-Components-007FFF?logo=mui)" alt="Material UI" /> \</p>

---

## Overview

The Journal App frontend provides a user-friendly interface for interacting with the Journal App backend.

Users can register, log in, and manage their personal journal entries through a responsive interface. The frontend communicates with the Spring Boot backend using HTTP requests and JWT-based authentication.

## Architecture

```mermaid
flowchart LR
    A[User] --> B[React Frontend]
    B -->|HTTP Requests / JWT| C[Spring Boot Backend]
    C --> D[(Database)]
```

The frontend handles the user interface and communicates with the backend for authentication and journal-related operations.

## Features

- **User Authentication** – Signup and login functionality.
- **JWT Authentication** – Token-based authentication for secured requests.
- **Journal Management** – Create, update, and delete journal entries.
- **Responsive UI** – Designed for desktop and mobile screens.

## Tech Stack

| Technology  | Purpose                           |
| ----------- | --------------------------------- |
| React       | UI development                    |
| TypeScript  | Type-safe JavaScript              |
| Vite        | Development server and build tool |
| Material UI | UI components and styling         |
| JWT         | Token-based authentication        |
| npm         | Package management                |

## Getting Started

### Prerequisites

Make sure you have the following installed:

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

\<p align="center">
&#x20; Built as part of a full-stack Journal App project.
\</p>
