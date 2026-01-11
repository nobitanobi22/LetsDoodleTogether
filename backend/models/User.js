const mongoose = require("mongoose");

// Define user schema with validation rules
const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { 
      type: String, 
      required: [true, 'Password is required'],
    },
  },
  { 
    timestamps: true 
  }
);

// Method to get sanitized user data
UserSchema.methods.getSafeData = function () {
  return { 
    id: this._id.toString(), 
    email: this.email 
  };
};

const User = mongoose.model("User", UserSchema);
module.exports = User;
