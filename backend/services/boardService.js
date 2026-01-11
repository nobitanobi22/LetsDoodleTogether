const boardRepo = require("../repository/boardRepository");

// Create a new board
const createNewBoard = async (boardData) => {
    return boardRepo.createBoard(boardData);
};

// Get board by ID with access check
const fetchBoardById = async (boardId, userId) => {
    return boardRepo.getBoardById(boardId, userId);
};

// Delete board (owner only)
const deleteExistingBoard = async (boardId, ownerId) => {
    const removedBoard = await boardRepo.removeBoard(boardId, ownerId);
    return removedBoard;
};

// Share board with user
const shareBoardAccess = async (boardId, userId, sharedUserData) => {
    const updatedBoard = await boardRepo.addSharedUser(boardId, userId, sharedUserData);
    return updatedBoard;
};

// Revoke board access
const revokeBoardAccess = async (boardId, userId, sharedUserData) => {
    const updatedBoard = await boardRepo.removeSharedUser(boardId, userId, sharedUserData);
    return updatedBoard;
};

// Update board information
const updateBoardData = async (boardId, userId, updateData) => {
    const updatedBoard = await boardRepo.modifyBoard(boardId, userId, updateData);
    return updatedBoard;
};

module.exports = { 
    createNewBoard, 
    fetchBoardById, 
    deleteExistingBoard, 
    shareBoardAccess, 
    revokeBoardAccess, 
    updateBoardData 
};
