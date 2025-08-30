const express = require('express')
const router = express.Router();
const jwt = require('jsonwebtoken')
const bcrypt = require("bcrypt");
const userProvider = require("../dataprovider/usersdataprovider")

router.get('/login',(req, res) => {
    res.render('authPage')
});

router.post('/login', async (req, res) => {
    const username = req.body.username;
    const user = await userProvider.getUser(username)
    const match = await bcrypt.compare(req.body.password, user.passwordhash);
    if( user == null || !match)
    {
        res.render('authPage', {error : "login failed"})
    }
    else
    {
        const loggedinuser = {'username' : username}

        const accesstoken = jwt.sign(loggedinuser, process.env.ACCESS_TOKEN_SECRET, {expiresIn: '6h'})
        res.cookie("accessToken", accesstoken, {
            httpOnly: true,
            secure: false,   // set to true in production (HTTPS)
            sameSite: "strict",
            maxAge: 6 *  60 * 60 * 1000  // reset timer to 10 min
            });
        res.redirect('/')
    }
});

router.post('/logout', (req, res)=>{
    res.clearCookie("accessToken");
    res.redirect('/auth/login')
})

module.exports = router;