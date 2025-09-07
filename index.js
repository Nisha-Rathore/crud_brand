const express = require("express");
const app = express();
const PORT = 5000;
const brandRouter = require("./Routes/api")
const mongoose = require("mongoose");


app.use(express.json());

app.use("/api",brandRouter);


app.listen(PORT,(req,res) => {
    console.log(`Server is on http://localhost:${PORT}`);
})

mongoose.connect("mongodb+srv://rathorenisha397_db_user:FyD450e9i4dRHZyD@userdata.x6f1kdi.mongodb.net/").then(() =>{
    console.log("MongoDB is connected");
})