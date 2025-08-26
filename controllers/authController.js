const express = require('express')
const router = express.Router();
const jwt = require('jsonwebtoken')

router.get('/login',(req, res) => {
    res.render('authPage')
});

router.post('/login',(req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    
    if( username != "jackaboy" || password != "123456")
    {
        res.render('authPage', {error : "login failed"})
    }
    else
    {
        const user = {'username' : username}

        const accesstoken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET)
        res.cookie("accessToken", accesstoken, {
            httpOnly: true,
            secure: false,   // set to true in production (HTTPS)
            sameSite: "strict"
            });
        res.redirect('/')
    }
});

module.exports = router;