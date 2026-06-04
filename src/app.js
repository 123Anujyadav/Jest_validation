const express = require("express")
const app = express();
const vaidationRules = require("./middlewares/validation.middleware")

app.use(express.json())



app.post("/register",vaidationRules.registerUserValidationRules, (req,res) =>{

    const {username, email, password} = req.body;

    res.status(201).json({ message:"user register successfully", user:{username, email}})



})

module.exports = app;