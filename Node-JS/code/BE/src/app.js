import express from 'express'
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js'
import authRoutes from './routes/authRoutes.js'
import {errorMiddleware} from './middleware/middleware.js'
// import { connectDB } from './db/connect.js';
import productRoutes from './routes/productRoutes.js';
import cors from 'cors'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// body parsing middleware -->
app.use(express.json())
app.use(cors());


app.get('/', (req, res) => {
  res.send('Hello World!')
})

// user route
app.use("/api/users", userRoutes)

// auth route
app.use("/api/auth", authRoutes)

// product route
app.use("/api/products", productRoutes)

// app.listen(PORT, () => {
//   console.log(`Server listening on port ${PORT}`)
//   connectDB()
// })

// error middleware -->
app.use(errorMiddleware)


export default app