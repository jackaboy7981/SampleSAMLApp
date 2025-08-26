require('dotenv').config()
const express = require('express')
const app = express()
const cookieParser = require("cookie-parser");
const authenticateToken = require("./middleware/authMiddleware");

app.set('view engine','ejs')

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', authenticateToken,(req, res) => {
    res.render("dashboard")
})

authController = require("./controllers/authController");
app.use('/auth', authController);

app.listen(3000)
