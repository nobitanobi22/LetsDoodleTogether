const express = require("express");
const { 
    handleCreateBoard, 
    handleUpdateBoard, 
    handleLoadBoard, 
    handleShareBoard, 
    handleUnshareBoard, 
    handleDeleteBoard 
} = require("../controllers/boardController");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

// All board routes require authentication
router.post("/create", verifyToken, handleCreateBoard);
router.put("/update/:id", verifyToken, handleUpdateBoard);
router.get("/load/:id", verifyToken, handleLoadBoard);
router.put("/share/:id", verifyToken, handleShareBoard);
router.put("/unshare/:id", verifyToken, handleUnshareBoard);
router.delete("/delete/:id", verifyToken, handleDeleteBoard);

module.exports = router;
