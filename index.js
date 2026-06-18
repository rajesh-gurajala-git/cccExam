const express = require('express')
const authroute = require('./router/authRouter');
const pokemonroute = require('./router/pokemonRouter');
const connectDB = require('./config/db')
const app = express()

app.use(express.json())
connectDB()
app.get("/", (req, res)=>{
    res.send("server is working")
})

app.use("/auth",authroute)
app.use("/pokemon",pokemonroute)

app.listen(3002, ()=>{
    console.log("server is running")
})