const sessionService = require("../services/sessionService");

async function createSession(req, res) {
    const { username, password } = req.body;

    try {
        const tokens = await sessionService.login({ username, password });
        if (!tokens) {
            return res.sendStatus(401);
        }

        return res.json(tokens);
    } catch (err) {
        console.error("there was an error logging in: ", err);
        return res.sendStatus(500);
    }
}

// refresh token - store refresh token in db or redis cache
async function refreshSession(req, res) {
    const refreshToken = req.body.token;
    if (!refreshToken) { return res.sendStatus(401); }

    try {
        const accessToken = await sessionService.refreshAccessToken(refreshToken);
        if (!accessToken) {
            return res.sendStatus(403);
        }

        return res.json({ accessToken });
    } catch (err) {
        console.error(err);
        return res.sendStatus(500);
    }
}

module.exports = {
    createSession,
    refreshSession,
};