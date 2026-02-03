# Digital Library Platform

A full-stack MERN application for managing and lending digital books. Users can browse, add, borrow, and lend books within the community.

## 🚀 Features

- **User Authentication** - JWT-based auth with secure password hashing
- **Role-Based Access** - Admin and User roles with different permissions
- **Book Management** - Full CRUD with cover image upload to Cloudinary
- **Lending System** - Borrow, return, and track due dates
- **Activity Logs** - Track all lending/return events
- **Responsive Design** - Mobile-first Material UI implementation
- **Search & Filters** - Find books by title, author, genre, availability

## 📁 Project Structure

```
digital-library/
├── backend/
│   ├── config/          # Database and Cloudinary config
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, error handling, file upload
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── utils/           # Helper functions
│   ├── server.js        # Express app entry point
│   └── seed.js          # Database seeding script
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth context provider
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── App.jsx      # Main app with routing
│   │   └── theme.js     # Material UI theme
│   ├── index.html
│   └── vite.config.js
│
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **Cloudinary** - Image storage
- **bcryptjs** - Password hashing

### Frontend
- **React 18** + **Vite** - UI framework
- **Material UI v5** - Component library
- **React Router v6** - Navigation
- **Axios** - HTTP client

## 📋 Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd digital-library
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file (copy from `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital-library
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

Server runs at: `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at: `http://localhost:3000`

## 🌱 Database Seeding

To populate the database with sample data:

```bash
cd backend
npm run seed
```

This creates:
- **Admin user**: admin@example.com / password123
- **Sample users**: john@example.com, jane@example.com, bob@example.com
- **Sample books** across various genres

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Create book (auth) |
| PUT | `/api/books/:id` | Update book (owner) |
| DELETE | `/api/books/:id` | Delete book (owner) |

### Lending
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/lending/borrow/:bookId` | Borrow book |
| POST | `/api/lending/return/:transactionId` | Return book |
| GET | `/api/lending/my-borrowed` | User's borrowed books |
| GET | `/api/lending/my-lent` | User's lent books |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/stats/dashboard` | Dashboard stats |
| GET | `/api/lending/transactions` | All transactions |

## 🎨 Screenshots

The application features:
- Dark theme with gradient accents
- Responsive design for all screen sizes
- Animated transitions and hover effects
- Clean, modern UI with Material Design

## 📄 License

MIT License
