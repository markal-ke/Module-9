const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");
const sequelizeInstance = dbConnect.Sequelize;
class comment extends Model { }
// Sequelize will create this table if it doesn't exist on startup
comment.init({
commentid: {
type: DataTypes.INTEGER, allowNull: false, autoIncrement:
true, primaryKey: true
},
postid: {
type: DataTypes.INTEGER, allowNull: false,
},
content: {
type: DataTypes.STRING, allowNull: false
},
datecreated: {
type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW
},
likes: {
type: DataTypes.INTEGER, allowNull: false, defaultValue: 0
}},
{
sequelize: sequelizeInstance, modelName: 'comments', // uselowercase plural format
timestamps: true, freezeTableName: true
}
)
module.exports = comment;