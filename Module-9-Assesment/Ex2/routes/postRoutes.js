let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");
// Adds a GET route to return all posts
router.get('/', (req, res) => {
Controllers.postControllers.getPosts(res);
})
// Adds a POST route to create a new post
router.post('/create', (req, res) => {
Controllers.postControllers.createPost(req.body, res);
})

router.put('/:id', (req, res) => {
Controllers.postControllers.updatePost(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.postControllers.deletePost(req, res)
})

module.exports = router;