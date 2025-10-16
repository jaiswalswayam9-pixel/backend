const express = require("express");
const cors = require("cors");
const bookRouter = require("./routes/bookroutes");
const userRouter = require("./routes/userRoutes");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const app = express()

dotenv.config()

app.use(express.json())

app.use(cors())


app.get('/', (req, res)=>{
    res.send(`Welcome to eBook`)
})

app.use("/api/user", userRouter);

mongoose.connect(process.env.MONGO_URI).then(() => console.log("Mongodb connected successfully")).catch(err => console.log(`Mongodb not connected ${err}`))

app.listen(process.env.PORT, () => {
    console.log("App is running at http://localhost:3000")
})