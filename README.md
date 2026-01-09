# Event Management Dashboard

A comprehensive Full Stack Event Management Dashboard application. This project enables users to browse events, book tickets, and allows organizers to manage their events effectively with real-time updates.

## 📋 Project Overview

The **Event Management Dashboard** is designed to streamline the process of event organization and participation. It features a role-based system (User/Organizer) where:
- **Organizers** can create, update, and manage events, and view bookings.
- **Users** can browse available events, view details, and book tickets.
- **Real-time updates** are provided for bookings using Socket.io.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Real-time:** Socket.io Client
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (with Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT) & Bcryptjs
- **Real-time:** Socket.io
- **Validation:** Express Validator

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local URI or Atlas Connection String)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Event_Management_Dashboard
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:

```bash
# for development (with hot-reload)
npm run dev

# or standard start
npm start
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd Frontend
npm install
```

Start the development server:

```bash
npm run dev
```
The application will be accessible at `http://localhost:5173`.

## 📂 Project Structure

```
Event_Management_Dashboard/
├── Backend/                # Node.js/Express Backend
│   ├── src/
│   │   ├── config/         # DB configuration
│   │   ├── middlewares/    # Auth middlewares
│   │   ├── models/         # Mongoose models (User, Event, Booking)
│   │   ├── routes/         # API routes (auth, events, bookings)
│   │   └── index.js        # Entry point
│   ├── .env                # Environment variables
│   └── package.json
│
└── Frontend/               # React Frontend
    ├── src/
    │   ├── context/        # Auth Context
    │   ├── pages/          # Application Pages (Dashboard, Login, Register, etc.)
    │   └── App.jsx         # Main Component
    └── package.json
```

## 🔑 Key Features
- **User Authentication:** Secure Login and Registration for Users and Organizers.
- **Event Management:** Create, Edit, and Delete events (Organizer).
- **Booking System:** Easy booking flow for users.
- **Real-time Dashboard:** Live updates for event bookings.
- **Responsive Design:** specific UI for mobile and desktop using Tailwind CSS.

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event (Organizer only)
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event (Organizer only)
- `DELETE /api/events/:id` - Delete event (Organizer only)

### Bookings
- `POST /api/bookings` - Book an event
- `GET /api/bookings` - Get user bookings or event bookings
