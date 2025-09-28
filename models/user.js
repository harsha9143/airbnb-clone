const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  usertype: {
    type: String,
    enum: ["guest", "host"],
    required: true,
    default: "guest",
  },
  favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Home" }],
  //terms: { type: Boolean, required: true },
});

module.exports = mongoose.model("User", userSchema);
