const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const initializeDatabase = require("./config/database");
const Board = require("./models/Board");

// Import routes
const userRoutes = require("./routes/userRoutes");
const boardRoutes = require("./routes/boardRoutes");

// Initialize Express application
const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/user", userRoutes);
app.use("/api/board", boardRoutes);

// Create HTTP server
const httpServer = http.createServer(app);

// Socket.IO configuration
const io = new Server(httpServer, {
    cors: { 
        origin: "*", 
        methods: ["GET", "POST"] 
    },
});

// WebSocket connection handler
io.on("connection", async (socket) => {
    // Authenticate socket connection
    try {
        const authToken = socket.handshake.auth?.token || 
                         socket.handshake.headers.authorization?.split(" ")[1];
        if (authToken) {
            socket.user = jwt.verify(authToken, process.env.JWT_SECRET);
        }
    } catch (error) {
        // Invalid token - continue without auth
    }

    // Join board room
    socket.on("board:join", async ({ boardId }) => {
        if (!boardId) return;
        
        socket.join(`board:${boardId}`);
        socket.to(`board:${boardId}`).emit("presence:join", {
            userId: socket.user?._id,
            socketId: socket.id,
        });
    });

    // Handle cursor movement
    socket.on("cursor", ({ boardId, x, y, color, name }) => {
        socket.to(`board:${boardId}`).emit("cursor", {
            socketId: socket.id, 
            x, 
            y, 
            color, 
            name,
        });
    });

    // === Drawing Protocol Handlers ===
    
    // Start new drawing element
    socket.on("element:start", ({ boardId, tempId, element }) => {
        socket.to(`board:${boardId}`).emit("element:start", { 
            tempId, 
            element 
        });
    });

    // Stream drawing points
    socket.on("element:points", ({ boardId, tempId, pointsChunk }) => {
        socket.to(`board:${boardId}`).emit("element:points", { 
            tempId, 
            pointsChunk 
        });
    });

    // Update element properties
    socket.on("element:update", ({ boardId, tempId, patch }) => {
        socket.to(`board:${boardId}`).emit("element:update", { 
            tempId, 
            patch 
        });
    });

    // Commit element to database
    socket.on("element:commit", async ({ boardId, tempId, element }) => {
        try {
            const updatedBoard = await Board.findByIdAndUpdate(
                boardId,
                { $push: { elements: element } },
                { new: true, projection: { elements: { $slice: -1 } } }
            );
            
            const committedElement = updatedBoard?.elements?.[0];
            
            if (!committedElement) {
                throw new Error("Failed to save element");
            }

            const elementId = committedElement.id;

            io.to(`board:${boardId}`).emit("element:commit", {
                tempId,
                finalId: elementId,
                element: committedElement.toObject(),
            });
        } catch (error) {
            console.error("Element commit error:", error);
            socket.emit("element:commit:error", { 
                tempId, 
                error: error.message 
            });
        }
    });

    // Erase elements
    socket.on("element:erase", async ({ boardId, elementIds }) => {
        if (!Array.isArray(elementIds) || elementIds.length === 0) return;
        
        try {
            await Board.findByIdAndUpdate(boardId, {
                $pull: { elements: { id: { $in: elementIds } } },
            });
            
            io.to(`board:${boardId}`).emit("element:erase", { elementIds });
        } catch (error) {
            console.error("Element erase error:", error);
            socket.emit("element:erase:error", { 
                error: error.message 
            });
        }
    });

    // Leave board room
    socket.on("board:leave", ({ boardId }) => {
        socket.leave(`board:${boardId}`);
        socket.to(`board:${boardId}`).emit("presence:leave", {
            userId: socket.user?._id,
            socketId: socket.id,
        });
    });

    // Handle disconnection
    socket.on("disconnect", () => {
        const socketRooms = Array.from(socket.rooms);
        socketRooms.forEach(room => {
            if (room !== socket.id && room.startsWith('board:')) {
                socket.to(room).emit("presence:leave", {
                    userId: socket.user?._id,
                    socketId: socket.id,
                });
            }
        });
    });
});

// Initialize database connection
initializeDatabase();

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
    console.log(`🚀 LetsDoodleTogether server running on port ${PORT}`);
});
