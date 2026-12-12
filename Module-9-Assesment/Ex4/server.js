const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config();
let dbConnect = require("./dbConnect");



let userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);
let postRoutes = require('./routes/postRoutes');
app.use('/api/posts', postRoutes);
let commentRoutes = require('./routes/commentRoutes');
app.use('/api/comments', commentRoutes);
let apiRoutes = require('./routes/apiRoutes');
app.use('/api/games', apiRoutes);

app.use(express.json());
app.get("/", (req, res) => {
res.json({ message: "Welcome to my MongoDB application." });
});

// set port, listen for requests
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}.`);
});