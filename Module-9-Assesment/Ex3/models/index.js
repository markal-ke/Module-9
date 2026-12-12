'use strict'
const User = require('./user') //require the model
const Comment = require('./comment') //require the model
const Post = require('./post') //require the model

async function init() {
await User.sync(); // sync the model
Comment.sync(); // sync the model
Post.sync(); // sync the model
};

init();

module.exports = {
User, // export the model
Comment, // export the model
Post // export the model
};