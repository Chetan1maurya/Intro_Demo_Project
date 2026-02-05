import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import router from './routes/User.routes.js';

const PORT = process.env.PORT || 3000;

const app = express()
dotenv.config()
app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send("Hello it is working");
})
app.use('/enter', router);
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB is Connected");
}).catch((err) => {
    console.log("Error is There: ", err)
})

app.listen(PORT, () => {
    console.log("Example app is running on 3000");
})