const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const commentSchema = new Schema({
content: { type: String, trim: true, required: true },
author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
datecreated: { type: Date, default: Date.now },


});
module.exports = mongoose.model("Comment", commentSchema);