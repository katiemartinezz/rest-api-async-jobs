const jwt = require("jsonwebtoken");

async function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    // BEARER token
    const token = authHeader && authHeader.split(" ")[1]
    if (token == null) {return res.sendStatus(401);}
    
    // "...callback is called with the decoded payload if the signature is valid. If not, it will be called with the error."
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, payload) => {
        if (err) { return res.sendStatus(403);}
        req.payload = payload;
        next();
    })
};

module.exports = authenticateToken;