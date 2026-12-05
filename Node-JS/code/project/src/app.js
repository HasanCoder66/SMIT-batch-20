import express from 'express'
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js'
import authRoutes from './routes/authRoutes.js'
import {errorMiddleware} from './middleware/middleware.js'
import { connectDB } from './db/connect.js';


dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// body parsing middleware -->
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// user route
app.use("/api/users", userRoutes)

// auth route
app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
  connectDB()
})

// error middleware -->
app.use(errorMiddleware)