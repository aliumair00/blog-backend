import express from "express";
import dotenv from "dotenv";
import { connectDB } from './config/db.js'
import authRoutes from "./routes/authRoute.js"
import postRoutes from "./routes/postRoute.js"


import cors from "cors";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)

// app.get('/', (req, res)=>{
//     return res.send("hello to the server")
// })


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});