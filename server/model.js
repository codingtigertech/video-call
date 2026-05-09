const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomID: {
      type: String,
      required: [true, "Room ID is Required!"],
      unique: true,
      trim: true,
      minlength: [9, "Room ID must be atleast 9 characters."],
    },
    hostID: {
      type: String,
      required: true,
      trim: true,
    },
    isLive: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Room", roomSchema);
