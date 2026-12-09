const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.get("/about", (req, res) =>{
    res.send("This is about page endpoint!")
})

app.post("/api/chat",(req,res) => {
    const userMessage = req.body.message;

    res.send(`You sent : ${userMessage}`)
})

app.listen(PORT, ()=>{
    console.log(`server is running in a Port ${PORT}`)
})