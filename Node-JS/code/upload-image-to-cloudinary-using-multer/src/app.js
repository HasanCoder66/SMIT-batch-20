import express from "express"
import dotenv from "dotenv"
import helmet from 'helmet'
import uploadRoutes from "./routes/uploadRoute.js"
import connectDB from "./db/connect.js"
import { xss } from 'express-xss-sanitizer';
import mongoSanitizer  from 'express-mongo-sanitize';
import { rateLimit } from 'express-rate-limit'


dotenv.config()
const app = express()
const PORT = process.env.PORT || 6500


const limiter = (min, limit) => {
    return rateLimit({
	windowMs:  min * 60 * 1000, // 15 minutes
	limit: limit, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})
}

const options = {
   allowedTags: ['h1', 'p']
}

app.use(express.json())
// app.use(helmet())
// app.use(xss(options))
// app.use(mongoSanitizer())
// app.use(limiter)

app.get("/", limiter(1,1),  (req, res) => {
    return res.status(200).json({
        stauts:true,
        message:"hello from the server!",
        // body : req.body
    })
})

app.get("/api/users", limiter(1, 10), (req, res) => {
    return res.status(200).json({
        stauts:true,
        message:"hello from the server!",
        // body : req.body
    })
})




app.use("/api/upload", uploadRoutes)


app.listen(PORT, () => {
    console.log(`Server Running ${PORT}`)
    connectDB()
})