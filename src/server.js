const express = require("express");
require("dotenv").config();
const userRoutes = require("./routes/userRoutes");
const sessionRoutes = require("./routes/sessionRoutes");


// create express app
const app = express();
app.use(express.json());

// public routes
app.use(userRoutes);
app.use(sessionRoutes);

// listen 
app.listen(process.env.PORT, () => {
    console.log("server is listening...")
});
