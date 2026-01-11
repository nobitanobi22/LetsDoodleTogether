const mongoose = require("mongoose");

// Schema for shared users
const SharedUserSchema = new mongoose.Schema(
    { 
        userId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: "User" 
        }, 
        email: { 
            type: String,
            unique: true
        } 
    },
    { _id: false }
);

// Main board schema
const BoardSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, 'Board title is required'] 
    },
    owner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: [true, 'Board owner is required']
    },
    shared: [SharedUserSchema],
    elements: [{ 
        type: mongoose.Schema.Types.Mixed 
    }],
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

const Board = mongoose.model("Board", BoardSchema);
module.exports = Board;
