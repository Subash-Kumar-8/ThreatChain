import express from "express";

const app = express();
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`server is running on the Port ${PORT}`)
})

app.get("/", (req, res) => {
    res.status(200).json({"message": "Welcome to the server"})
})