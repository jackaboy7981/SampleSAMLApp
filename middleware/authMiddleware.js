const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
    const token = req.cookies.accessToken;

    if (!token) return res.redirect('/auth/login'); // Unauthorized

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.redirect('/auth/login'); // Forbidden (invalid token)
        req.user = user; // attach payload to request
        next();
    });
}

module.exports = authenticateToken;