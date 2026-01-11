const Board = require("../models/Board");

// Get all boards accessible by a user
const getBoardsForUser = async (userId) => {
    return Board.find({
        $or: [
            { owner: userId },
            { "shared.userId": userId }
        ]
    });
};

// Create a new board
const createBoard = async (boardData) => {
    const newBoard = new Board(boardData);
    return newBoard.save();
};

// Find board by ID with user access check
const getBoardById = async (boardId, userId) => {
    return Board.findOne({
        _id: boardId,
        $or: [
            { owner: userId },
            { "shared.userId": userId }
        ]
    });
};

// Delete board (owner only)
const removeBoard = async (boardId, ownerId) => {
    return Board.findOneAndDelete({ 
        _id: boardId, 
        owner: ownerId 
    });
};

// Share board with another user
const addSharedUser = async (boardId, ownerId, sharedUserData) => {
    // sharedUserData: { userId, email }
    return Board.findOneAndUpdate(
        {
            _id: boardId,
            owner: ownerId,
            "shared.email": { $ne: sharedUserData.email } // Prevent duplicates
        },
        { $push: { shared: sharedUserData } },
        { new: true }
    );
};

// Remove shared user from board
const removeSharedUser = async (boardId, ownerId, sharedUserData) => {
    return Board.findOneAndUpdate(
        { 
            _id: boardId, 
            owner: ownerId 
        },
        { $pull: { shared: { email: sharedUserData.email } } },
        { new: true }
    );
};

// Update board data
const modifyBoard = async (boardId, userId, updateData) => {
    return Board.findOneAndUpdate(
        {
            _id: boardId,
            $or: [
                { owner: userId },
                { "shared.userId": userId }
            ]
        },
        { $set: updateData },
        { new: true }
    );
};

module.exports = { 
    getBoardsForUser, 
    createBoard, 
    getBoardById, 
    removeBoard, 
    addSharedUser, 
    removeSharedUser, 
    modifyBoard 
};
