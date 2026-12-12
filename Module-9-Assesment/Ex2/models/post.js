const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const postSchema = new Schema({
title: { type: String, trim: true, required: true },
description: { type: String, trim: true, required: true },
image: { type: String, trim: true, required: false },
likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
},

);
module.exports = mongoose.model("Post", postSchema);
