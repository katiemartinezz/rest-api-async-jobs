const db = require("../database/dbPostgresql");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

function generateAccessToken(payload) {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "30m" });
}

async function login({ username, password }) {
    const existingUser = await db.findRow("users", username); // { id: , username: , password: }
    if (!existingUser) {
        return null;
    }

    // authenticate
    const match = await bcrypt.compare(password, existingUser.password);
    if (!match) {
        return null;
    }

    const payload = {
        id: existingUser.id,
        username: existingUser.username,
    };

    // create authorization
    const accessToken = generateAccessToken(payload);

    const tokenId = crypto.randomUUID();
    const refreshToken = jwt.sign(
        { id: payload.id, username: payload.username, jti: tokenId },
        process.env.REFRESH_TOKEN_SECRET
    );

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await db.insertRow("tokens", [tokenId, hashedRefreshToken, payload.id]);

    return { accessToken, refreshToken };
}

async function refreshAccessToken(refreshToken) {
    // find out if refresh token exists 
    // decode
    const decoded = jwt.decode(refreshToken);
    if (!decoded?.jti) return null;

    // find
    const storedToken = await db.findRow("tokens", decoded.jti); // { token: }
    if (!storedToken) return null;

    // authenticate
    const match = await bcrypt.compare(refreshToken, storedToken.token_hash);
    if (!match) return null;

    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    return generateAccessToken({ id: payload.id, username: payload.username });
}

module.exports = {
    login,
    refreshAccessToken,
};