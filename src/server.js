const express = require("express");
require("dotenv").config();


// create express app
const app = express();


// listen 
app.listen(process.env.PORT, () => {
    console.log("server is listening...")
});
