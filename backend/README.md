# LetsDoodleTogether - Backend

Real-time collaborative whiteboard backend service built with Express.js and Socket.IO.

## 🚀 Features

- **JWT Authentication** - Secure user registration and login
- **Real-time Communication** - Socket.IO for live collaboration
- **Board Management** - Create, update, share, and delete boards
- **MongoDB Persistence** - Reliable data storage with Mongoose
- **RESTful API** - Clean API design for board operations

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## ⚙️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your credentials:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/user/signup` - Register new user
- `POST /api/user/signin` - Login user
- `GET /api/user/me` - Get current user info (protected)

### Board Operations
- `POST /api/board/create` - Create new board (protected)
- `GET /api/board/load/:id` - Load board by ID (protected)
- `PUT /api/board/update/:id` - Update board (protected)
- `PUT /api/board/share/:id` - Share board with user (protected)
- `PUT /api/board/unshare/:id` - Revoke board access (protected)
- `DELETE /api/board/delete/:id` - Delete board (protected)

## 🔌 Socket Events

### Connection
- `board:join` - Join a board room
- `board:leave` - Leave a board room
- `presence:join` - User joined board
- `presence:leave` - User left board

### Drawing
- `cursor` - Cursor position update
- `element:start` - Begin new element
- `element:points` - Stream drawing points
- `element:update` - Update element properties
- `element:commit` - Save element to database
- `element:erase` - Delete elements

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── boardController.js   # Board request handlers
│   └── userController.js    # User request handlers
├── middleware/
│   └── auth.js              # JWT authentication
├── models/
│   ├── Board.js             # Board schema
│   └── User.js              # User schema
├── repository/
│   ├── boardRepository.js   # Board database operations
│   └── userRepository.js    # User database operations
├── routes/
│   ├── boardRoutes.js       # Board API routes
│   └── userRoutes.js        # User API routes
├── services/
│   ├── boardService.js      # Board business logic
│   └── userService.js       # User business logic
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
└── server.js                # Main server file
```

## 🚢 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Environment Variables

Make sure to set these in your hosting platform:
- `MONGO_URI`
- `JWT_SECRET`
- `PORT` (optional, defaults to 5000)

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens expire after 24 hours
- CORS enabled for cross-origin requests
- Environment variables for sensitive data

## 📝 License

MIT License - feel free to use for personal or commercial projects!
