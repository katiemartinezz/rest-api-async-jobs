const db = require("../database/dbPostgresql");
const bcrypt = require("bcrypt");

async function createUser({ name, username, password }) {
    // check if username exists
    const existingUser = await db.findRow("users", username); //  returns { id: , username: , password: } - else undefined

    // if username does not exist => hash password, store user info in db, send result
    if (!existingUser) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const values = [name, username, hashedPassword];
        const user = await db.insertRow("users", values);
        return user;
    }

    // else
    const error = new Error("user already exists");
    error.code = "USER_EXISTS";
    throw error;
}

module.exports = { createUser };