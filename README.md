# Vehicle Rental System

**Live Demo:** [https://vehicle-rental-system-alpha-flame.vercel.app](https://vehicle-rental-system-alpha-flame.vercel.app)

## Features

-   **User Authentication & Authorization**
-   **User Management**
-   **Vehicle Management**
-   **Booking System**

---

## Technology Stack

### Backend

-   **Runtime:** Node.js
-   **Framework:** Express.js 5.0.6
-   **Language:** TypeScript 5.9.3
-   **Database:** PostgreSQL

### Authentication & Security

-   **JWT:** JSON Web Tokens for authentication
-   **bcrypt:** Password hashing

### Deployment

-   **Platform:** Vercel

---

## Setup and Usage Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/srdo96/vehicle-rental-system.git
cd vehicle-rental-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
CONNECTION_STR=postgresql_connection_string
SECRET=your_secret_key_for_jwt
```

### 4. Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`
You should see the message: `Welcome to the Vehicle Rental System`
