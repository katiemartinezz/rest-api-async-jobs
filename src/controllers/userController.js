const userService = require("../services/userService");

async function createUser(req, res) {
    const { name, username, password } = req.body;

    try {
        const user = await userService.createUser({ name, username, password });
        return res.status(201).json(user);
    } catch (err) {
        if (err.code === "USER_EXISTS") {
            return res.sendStatus(409);
        }

        console.error("error inserting to users table: ", err);
        return res.sendStatus(500);
    }
}

module.exports = { createUser };