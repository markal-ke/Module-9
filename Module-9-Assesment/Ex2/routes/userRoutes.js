let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");
// Adds a GET route to return all users
router.get('/', (req, res) => {
Controllers.userControllers.getUsers(res);
})
// Adds a POST route to create a new user
router.post('/create', (req, res) => {
console.log(req.body);
Controllers.userControllers.createUser(req.body, res);
})

router.put('/:id', (req, res) => {
Controllers.userControllers.updateUser(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.userControllers.deleteUser(req, res)
})

module.exports = router;