const express = require('express');
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const userProvider = require("../dataprovider/usersdataprovider")

router.post('', async (req,res)=>{
    const passwordHash =  await bcrypt.hash(req.body.password, Number(process.env.SALT_ROUNDS));
    const newUser = new User(req.body.username, req.body.email, passwordHash);
    await userProvider.createUser(newUser);
    res.sendStatus(200)
});

module.exports = router;