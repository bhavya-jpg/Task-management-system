const multer=require("multer")
const path=require("path")

//storage ki configuration ki where and how to store

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads")//yeh null ho hai wo error handling ke liuye hai
    },
    filename: function(req,file,cb){
        const uniqueSuffix=`${Date.now()}-${file.originalname}`;

        cb(null,uniqueSuffix)//renamed the file

    }

})
//optional hai yeh waala 
//filteration ke liye ,sirf images filter ho 
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;

  //extension ko alag krne ke liye hai yeh,like .jpg type extension nikalne ke liye 
  const ext = path.extname(file.originalname).toLowerCase();


  //yeh check krta hai ki jo extension hamne alag kra hai kya wo allowed types mai aata hai ki nhi 
  const isValid = allowedTypes.test(ext);

  if (isValid) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

// Final export
const upload = multer({ storage, fileFilter });

module.exports = upload;