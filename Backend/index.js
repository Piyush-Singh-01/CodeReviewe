//index.js
require('dotenv').config();
const express = require("express");
const aiRoutes = require('./src/routes/Ai.Routes.js')
const app = express();
const cors = require("cors");

app.use(cors({
     origin: 'http://localhost:5173',
     credentials: true
}));

app.use(express.json()); // when you use post method ,the we have to use this


app.use('/ai', aiRoutes)

const port = 8080;

app.listen(port, ()=>{
    console.log("server is running on port 8080");
})