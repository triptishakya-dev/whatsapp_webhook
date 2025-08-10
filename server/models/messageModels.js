const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    wa_id: {
      type: String,
      required: true,
    },
    from: {
      type: String,
      required: true,
    },
    text: {
      type: String,
    },
    msg_id: {
      type: String,
      unique: true,
    },
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
    sent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", MessageSchema);
