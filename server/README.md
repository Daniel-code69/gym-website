# IronForge Fitness - Backend API

REST API for IronForge Fitness Gym Management System built with Node.js, Express, and MongoDB.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (access + refresh tokens), bcrypt
- **Validation:** express-validator
- **Security:** Helmet, CORS, Rate Limiting, Cookie Parser
- **File Uploads:** Multer (local storage)
- **Email:** Nodemailer
- **Docs:** Swagger UI

## Project Structure

```
server/
├── config/           # Database, env, swagger config
├── controllers/      # Route handlers
├── middleware/        # Auth, admin, error handling, validation, upload
├── models/           # Mongoose schemas
├── routes/           # Express routers
├── services/         # Business logic (auth, email, upload)
├── utils/            # Error classes, token generation, helpers
├── validators/       # express-validator rules
├── uploads/          # Uploaded images (gitignored)
├── logs/             # Application logs (gitignored)
├── app.js            # Express app setup
├── server.js         # Entry point
├── seed.js           # Database seeder
├── Dockerfile        # Docker build
├── docker-compose.yml
└── package.json
```

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run seed
npm run dev
```

Server starts at `http://localhost:5000`

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_REFRESH_SECRET` | Refresh token secret | Required |
| `JWT_EXPIRE` | Access token expiry | `7d` |
| `JWT_REFRESH_EXPIRE` | Refresh token expiry | `30d` |
| `JWT_COOKIE_EXPIRE` | Cookie expiry (days) | `7` |
| `SMTP_HOST` | SMTP server host | `smtp.mailtrap.io` |
| `SMTP_PORT` | SMTP port | `2525` |
| `SMTP_USER` | SMTP username | |
| `SMTP_PASS` | SMTP password | |
| `SMTP_FROM` | From email address | |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |
| `UPLOAD_PATH` | File upload directory | `uploads` |
| `MAX_FILE_SIZE` | Max upload size (bytes) | `5242880` (5MB) |
| `RATE_LIMIT_WINDOW` | Rate limit window (min) | `15` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |

## Scripts

```bash
npm start          # Production start
npm run dev        # Development with nodemon
npm run seed       # Seed database with sample data
npm run seed:destroy  # Destroy all data
```

## API Endpoints

### Health

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | - | Server health check |

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | - | Register new user |
| POST | `/api/auth/login` | - | Login |
| POST | `/api/auth/logout` | - | Logout |
| POST | `/api/auth/refresh` | - | Refresh access token |
| POST | `/api/auth/forgot-password` | - | Send password reset email |
| PUT | `/api/auth/reset-password/:token` | - | Reset password with token |
| GET | `/api/auth/me` | User | Get current profile |
| PUT | `/api/auth/profile` | User | Update profile (multipart) |
| PUT | `/api/auth/change-password` | User | Change password |

### Users (Admin)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users` | Admin | List all users |
| GET | `/api/users/:id` | Admin | Get user by ID |
| PUT | `/api/users/:id` | Admin | Update user |
| DELETE | `/api/users/:id` | Admin | Delete user |
| PUT | `/api/users/:id/approve-membership` | Admin | Approve membership |

### Trainers

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/trainers` | - | List all trainers |
| GET | `/api/trainers/:id` | - | Get trainer by ID |
| POST | `/api/trainers` | Admin | Create trainer |
| PUT | `/api/trainers/:id` | Admin | Update trainer |
| DELETE | `/api/trainers/:id` | Admin | Delete trainer |

### Classes

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/classes` | - | List classes (`?day=monday`) |
| GET | `/api/classes/:id` | - | Get class by ID |
| POST | `/api/classes` | Admin | Create class |
| PUT | `/api/classes/:id` | Admin | Update class |
| DELETE | `/api/classes/:id` | Admin | Delete class |

### Memberships

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/memberships` | - | List membership plans |
| GET | `/api/memberships/:id` | - | Get plan by ID |
| POST | `/api/memberships` | Admin | Create plan |
| PUT | `/api/memberships/:id` | Admin | Update plan |
| DELETE | `/api/memberships/:id` | Admin | Delete plan |

### Bookings

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/bookings` | User | List user's bookings |
| GET | `/api/bookings/:id` | User | Get booking by ID |
| POST | `/api/bookings` | User | Create booking |
| PUT | `/api/bookings/:id` | User | Update booking |
| PUT | `/api/bookings/:id/cancel` | User | Cancel booking |
| DELETE | `/api/bookings/:id` | User | Delete booking |

### Contact

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/contact` | - | Send contact message |
| GET | `/api/contact` | Admin | List messages |
| GET | `/api/contact/:id` | Admin | Get message |
| PUT | `/api/contact/:id/read` | Admin | Mark as read |
| DELETE | `/api/contact/:id` | Admin | Delete message |

### Gallery

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/gallery` | - | List gallery items |
| GET | `/api/gallery/:id` | - | Get gallery item |
| POST | `/api/gallery` | Admin | Create item (multipart) |
| PUT | `/api/gallery/:id` | Admin | Update item |
| DELETE | `/api/gallery/:id` | Admin | Delete item |

### Announcements

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/announcements` | - | List announcements |
| GET | `/api/announcements/:id` | - | Get announcement |
| POST | `/api/announcements` | Admin | Create announcement |
| PUT | `/api/announcements/:id` | Admin | Update announcement |
| DELETE | `/api/announcements/:id` | Admin | Delete announcement |

### Dashboard (Admin)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/dashboard/stats` | Admin | Dashboard statistics |
| GET | `/api/dashboard/recent-activity` | Admin | Recent activity |

## Authentication

### Register

```json
POST /api/auth/register
{
  "name": "John Smith",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1-555-0101"
}
```

### Login

```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Response Format

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "eyJ..."
    }
  }
}
```

### Using Tokens

```http
Authorization: Bearer <accessToken>
```

Tokens are also set as httpOnly cookies.

## Response Format

### Success

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Pagination

```json
{
  "success": true,
  "message": "Items fetched",
  "data": { ... },
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### Error

```json
{
  "success": false,
  "message": "Error description"
}
```

## Seed Data

Run the seeder to populate the database with sample data:

```bash
npm run seed
```

### Pre-seeded Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@ironforge.com | admin123 |
| User | john@example.com | password123 |
| User | sarah@example.com | password123 |
| User | mike@example.com | password123 |

## Docker

```bash
cd server
docker compose up -d
```

## Swagger Documentation

When the server is running, visit:

```
http://localhost:5000/api-docs
```

## License

MIT
