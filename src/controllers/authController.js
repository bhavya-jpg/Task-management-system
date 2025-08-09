const User=require("../models/User")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken");

const JWT_SECRET=process.env.JWT_SECRET || "supersecretkey"

exports.signup= async (req,res)=>{
const {name,email,password}=req.body

try {
    const hashedPassword=await bcrypt.hash(password,10);

    const newUser=new User({
        name,
        email,
        password:hashedPassword,
    })

    await newUser.save();
    res.status(201).json({message:"User created successfully"})
} catch (error) {
    res.status(500).json({error: error.message})
}
}
exports.login= async (req,res)=>{
const {email,password}=req.body

try {
    const existingUser=await User.findOne({email})
    if(!existingUser){
        return res.status(404).json({message:"User not found"})

    }
    
   const isMatch=await bcrypt.compare(password,existingUser.password)
   if(!isMatch){
    return res.status(401).json({message:"Invalid credentials"})
   }
   const token=jwt.sign({name:existingUser.name},JWT_SECRET,{
    expiresIn:"1h"
   })
   res.status(200).json({message:"Login successful", token})
} catch (error) {
    res.status(500).json({error: error.message})
}
}