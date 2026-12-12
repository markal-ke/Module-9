const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const userSchema = new Schema({
username: { type: String, trim: true, required: true, unique: true },
firstName: { type: String, trim: true, required: true },
lastName: { type: String, trim: true, required: true },
userId: { type: String, trim: true, unique: true },
emailId: { type: String, trim: true, required: true, unique: true },
password: { type: String },
accountCreated: { type: Date, default: Date.now },
});
module.exports = mongoose.model("User", userSchema);