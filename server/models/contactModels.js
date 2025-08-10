const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema(
  {
    wa_id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
    },
    avatar: { type: String, default: "" },
    isOnline: { type: Boolean, default: false },
    lastMessage: {
      type: String,
      default: "",
    },
    lastMessageTime: {
      type: Date,
    },
    unreadCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", ContactSchema);
