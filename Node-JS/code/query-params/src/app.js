import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './db/connect.js';
import authRoute from './routes/authRoutes.js';
import userRoute from './routes/userRoutes.js';


dotenv.config()
const app = express();
const PORT =  5500


app.use(express.json())
// app.use(cors({
//   origin: 'http://127.0.0.1:5500',
// }))

app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500'],
}));

// routes
app.use("/api/auth", authRoute)
app.use("/api/users", userRoute)


app.listen(PORT , () => {
    console.log("server is listening on port " + PORT);
    connectDb()
})