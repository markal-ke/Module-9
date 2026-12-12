let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");


router.get('/', (req, res) => {
Controllers.apiControllers.getGames(req, res);
})
// Adds a POST route to create a new user
router.post('/create', (req, res) => {
console.log(req.body);
Controllers.apiControllers.createGame(req.body, res);
})

router.get('/:id', (req, res) => {
Controllers.apiControllers.getGameById(req, res);
})

module.exports = router;