import express from 'express';
import multer from 'multer'
import path from 'path'


const app = express()
const port = 3000

app.use(express.json())

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },

  

//   filename: (req, file, cb) => {

//     //   const uniqueName =
//     //   Date.now() +
//     //   "-" +
//     //   Math.round(Math.random() * 1e9) +
//     //   path.extname(file.originalname);

//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });



const storage = multer.memoryStorage();


const imageFileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(new Error("Only JPG, PNG and WebP images are allowed"));
};

const upload = multer({
  storage : storage,
  limits:{
    fileSize: 1 * 1024 * 1024,
  },
  fileFilter : imageFileFilter
});


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/upload", upload.single("photo"), (req, res) => {
  
    console.log(req.body);
    
    console.log("req file -->",  req.file);


    // if(req.file.mimetype != 'image/png'){
    //     return res.status(400).json({
    //         status:false,
    //         message:"expected png format"
    //     })
    // }

    return res.status(200).json({
        status:true,
        message:"File uploaded successfully!",
        file : req.file
    })
  
})


app.post("/uploads/multiple", upload.array("photos", 2), (req, res) => {
  
    // console.log(req.body);
    
    console.log("req files -->",  req.files);


    // if(req.file.mimetype != 'image/png'){
    //     return res.status(400).json({
    //         status:false,
    //         message:"expected png format"
    //     })
    // }

    return res.status(200).json({
        status:true,
        message:"File uploaded successfully!"
    })
  
})

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})