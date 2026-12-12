const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");
const sequelizeInstance = dbConnect.Sequelize;
class User extends Model { }
// Sequelize will create this table if it doesn't exist on startup
User.init({
userid: {
type: DataTypes.INTEGER, allowNull: false, autoIncrement:
true, primaryKey: true
},
username: {
type: DataTypes.STRING, allowNull: false
},
firstName: {
type: DataTypes.STRING, allowNull: false
},
lastName: {
type: DataTypes.STRING, allowNull: false
},
emailId: {
type: DataTypes.STRING, allowNull: false, unique: true
},
accountcreated: {
type: DataTypes.DATE, allowNull: false
},
password: {
type: DataTypes.STRING, allowNull: false
}},
{
sequelize: sequelizeInstance, modelName: 'users', // uselowercase plural format
timestamps: true, freezeTableName: true
}
)
module.exports = User;