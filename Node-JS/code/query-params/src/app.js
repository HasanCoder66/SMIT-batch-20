import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './db/connect.js';
import authRoute from './routes/authRoutes.js';
import userRoute from './routes/userRoutes.js';


dotenv.config()
const app = express();
const PORT =  5500

const SUCCESS_STATUS_CODE = 200
app.use(express.json())

app.use(cors())

// routes
app.use("/api/auth", authRoute)
app.use("/api/users", userRoute)


app.listen(PORT , () => {
    console.log("server is listening on port " + PORT);
    connectDb()
})





// error middleware -->

app.use((err, req, res, next) => {

console.log("err --> app.js", err);


if(err == "Cannot set properties of null (setting 'about')"){
  return res.status(400).json({
    status:"false",
    message:"user not found"
  })
}
if(err == "kuch bi error"){

  return res.status(400).json({
    status:"false",
    message:"kuch bi request ka error"
  })
}

  // return res.status(400).json({
  //   status:"false0",
  //   message:"bad request"
  // })

  throw "oper waly middleware sy aya ho"
})



app.use((err, req, res, next) => {

  console.log("error -->",err);
  
  if(err == "oper waly middleware sy aya ho"){
    return res.status(400).json({
      status:"false",
      message:"2nd middleware mai handle kia..."
    })
  }
  


  
  })