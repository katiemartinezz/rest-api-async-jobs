const express = require("express");
require("dotenv").config();
const db = require("./database/dbPostgresql.js");
const authenticate = require("./middlewear/authenticateTokens.js");
const userRoutes = require("./routes/userRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const jobRoutes = require("./routes/jobRoutes");
const { runWorkers } = require("./workers/workers.js");

// create express app
const app = express();
app.use(express.json());

// public routes
app.use(userRoutes);
app.use(sessionRoutes);

//protected routes
app.use(authenticate);
app.use(jobRoutes);

// listen when connected to database
const port = process.env.PORT || 3000;
(async () => {
    try {
        await db.connectDB();
        await db.createTable("users");
        await db.createTable("jobs");
        await db.createTable("tokens");

        // start worker once database is ready
        runWorkers();

        app.listen(port, () => {
            console.log("server is listening on port 3000 ...")
        });
    } catch (err) {
        console.error("there was an error: ", err);
    }
})();
