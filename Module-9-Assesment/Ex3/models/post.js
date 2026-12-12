const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");
const sequelizeInstance = dbConnect.Sequelize;
class Post extends Model { }
// Sequelize will create this table if it doesn't exist on startup
Post.init({
postid: {
type: DataTypes.INTEGER, allowNull: false, autoIncrement:
true, primaryKey: true
},
title: {
type: DataTypes.STRING, allowNull: false
},
description: {
type: DataTypes.STRING, allowNull: false
},
image: {
type: DataTypes.STRING, allowNull: false
},

likes: {
type: DataTypes.INTEGER, allowNull: false, defaultValue: 0
}},
{
sequelize: sequelizeInstance, modelName: 'posts', // uselowercase plural format
timestamps: true, freezeTableName: true
}
)
module.exports = Post;