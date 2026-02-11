const express = require("express");
require("dotenv").config();
const userRoutes = require("./routes/userRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const jobRoutes = require("./routes/jobRoutes");


// create express app
const app = express();
app.use(express.json());

// public routes
app.use(userRoutes);
app.use(sessionRoutes);

//protected routes
app.use(jobRoutes);

// listen 
app.listen(process.env.PORT, () => {
    console.log("server is listening...")
});
