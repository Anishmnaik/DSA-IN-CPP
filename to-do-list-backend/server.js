// const express = require("express") //commonjs
import express from "express"; //module.js
import { route } from "./routes/noteroute.js";


const app = express();

app.use("/notes" ,route)

app.listen(5001, () => {
    console.log("server is live at port : 5001")
})

//frontend = client
//backend = server

// function print(){
//     console.log("hello")
// }

// arrow function : 
// () => {

// }

// api's : 

// app.get("/biryani", (req,res) => {
// res.send("biryani is ready")
// })

// app.post("/kabab", (req,res) => {
// res.send("kabab is ready")
// })

// app.get("/soda", (req,res) => {
// res.send("soda is ready")
// })

// app.get("/auth", (req,res) => {
// res.send("task 1, task 2, task3")
// })

// app.get("/auth/login", (req,res) => {
// res.send("task 1, task 2, task3")
// })

// app.get("/auth/register", (req,res) => {
// res.send("task 1, task 2, task3")
// })

// app.get("/notes", (req,res) => {
// res.send("do exercise")
// })
// app.get("/notes/task1", (req,res) => {
// res.send("do exercise")
// })
// app.get("/notes/task2", (req,res) => {
// res.send("do exercise")
// })
// app.get("/notes/task3", (req,res) => {
// res.send("do exercise")
// })


