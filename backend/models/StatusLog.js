const mongoose = require("mongoose");

const statusLogSchema = new mongoose.Schema({
  hospital_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true,
    index: true
  },
  changed_by: String,
  scope: {
    type: String,
    enum: ["overall", "department"],
    required: true
  },
  facility: String,
  from: String,
  to: String,
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

module.exports = mongoose.model("StatusLog", statusLogSchema);
