const boardService = require("../services/boardService");
const userService = require("../services/userService");

// Create a new board
const handleCreateBoard = async (req, res) => {
    try {
        const { title, elements } = req.body;
        const ownerId = req.user._id;

        const newBoard = await boardService.createNewBoard({
            title,
            owner: ownerId,
            elements: elements || [],
        });

        res.status(201).json(newBoard);
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to create board", 
            details: error.message 
        });
    }
};

// Load board by ID
const handleLoadBoard = async (req, res) => {
    try {
        const boardId = req.params.id;
        const userId = req.user._id;

        const board = await boardService.fetchBoardById(boardId, userId);
        
        if (!board) {
            return res.status(404).json({ 
                error: "Board not found or access denied" 
            });
        }
        
        res.json(board);
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to load board", 
            details: error.message 
        });
    }
};

// Share board with another user
const handleShareBoard = async (req, res) => {
    try {
        const boardId = req.params.id;
        const userId = req.user._id;
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                error: "Email address is required" 
            });
        }

        const sharedUserId = await userService.findUserIdByEmail(email);
        
        if (!sharedUserId) {
            return res.status(404).json({ 
                error: "No user found with this email address" 
            });
        }

        const sharedUserData = { userId: sharedUserId, email };
        const updatedBoard = await boardService.shareBoardAccess(
            boardId, 
            userId, 
            sharedUserData
        );

        if (!updatedBoard) {
            return res.status(404).json({ 
                error: "Board not found or unauthorized" 
            });
        }

        res.json({ 
            message: "Board shared successfully", 
            board: updatedBoard 
        });
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to share board", 
            details: error.message 
        });
    }
};

// Revoke board access from user
const handleUnshareBoard = async (req, res) => {
    try {
        const boardId = req.params.id;
        const userId = req.user._id;
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                error: "Email address is required" 
            });
        }

        const updatedBoard = await boardService.revokeBoardAccess(
            boardId, 
            userId, 
            { email }
        );

        if (!updatedBoard) {
            return res.status(404).json({ 
                error: "Board not found or unauthorized" 
            });
        }

        res.json({ 
            message: "Board access revoked successfully", 
            board: updatedBoard 
        });
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to revoke board access", 
            details: error.message 
        });
    }
};

// Delete a board
const handleDeleteBoard = async (req, res) => {
    try {
        const boardId = req.params.id;
        const userId = req.user._id;

        const deletedBoard = await boardService.deleteExistingBoard(boardId, userId);
        
        if (!deletedBoard) {
            return res.status(404).json({ 
                error: "Board not found or unauthorized" 
            });
        }
        
        res.json({ 
            message: "Board deleted successfully" 
        });
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to delete board", 
            details: error.message 
        });
    }
};

// Update board data
const handleUpdateBoard = async (req, res) => {
    try {
        const { title, elements } = req.body;
        const boardId = req.params.id;
        const userId = req.user._id;

        const updatedBoard = await boardService.updateBoardData(
            boardId, 
            userId, 
            { title, elements }
        );

        if (!updatedBoard) {
            return res.status(404).json({ 
                error: "Board not found or unauthorized" 
            });
        }
        
        res.json(updatedBoard);
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to update board", 
            details: error.message 
        });
    }
};

module.exports = {
    handleCreateBoard,
    handleUpdateBoard,
    handleLoadBoard,
    handleShareBoard,
    handleUnshareBoard,
    handleDeleteBoard
};
