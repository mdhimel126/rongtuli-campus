import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const registerUser= async(req, res)=>{

    try{
        const{name,email,password,role,managedClubs}= req.body;


        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"Name, email and password are required"
            });
        }


        if(name.trim().length <2 ){
            return res.status(400).json({
                success:false,
                message:"Name must be at least 2 charecters"
            });
        }

        if(password.length<6){
            return res.status(400).json({
                success:false,
                message:"Password must be at least 6 charecter"
            });
        }

        const existingUser= await User.findOne({
            email:email.toLowerCase().trim()
        });

        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"Email is already registered"
            });
        }

        const newUser= await User.create({name,email,password,role,managedClubs});

        return res.status(201).json({
            success:true,
            message:"Registration successfull",
            user:{
                id:newUser._id,
                name:newUser.name,
                email:newUser.email,
                role:newUser.role,
                department:newUser.department,
                managedClubs:newUser.managedClubs
            }
        });
    }catch(error){
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"Email is already registered"
            });
        }

        console.error("Registration Error:", error);

        return res.status(500).json({
            success:false,
            message:"Server error during registration"
        });
    }
};



export const loginUser=async(req,res)=>{
       
    try{
        const {email,password}=req.body;

        if(!email || ! password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required"
            });
        }

        const user= await User.findOne({
            email:email.toLowerCase().trim()
        }).select("+password");

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password given"
            });
        }

        const isPasswordCorrect= await user.comparePassword(password);

        if(!isPasswordCorrect){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password given"
            });
        }

        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        const cookieOptions={
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "none": "lax",
            maxAge:7*24*60*60*1000
        };

        res.cookie("token",token,cookieOptions);

        return res.status(200).json({
            success:true,
            message:"Login successfull",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                department:user.department
            }
        });


    }catch(error){
        console.error(error);

        return res.status(500).json({
            success:false,
            message:"Server error during login"
        });
    }
};


export const getMyProfile=async (req,res)=>{

    try{
        const user=req.user;

        return res.status(200).json({
            success:true,
            message:"Profile fetch successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                avatar:user.avatar,
                bio:user.bio,
                department:user.department,
                managedClubs:user.managedClubs,
                createdAt:user.createdAt
            }
        });
    }catch(error){
        console.error(error);

        return res.status(500).json({
            success:false,
            message:"Failed to fetch profile"
        });
    }
};


export const logoutUser=async(req,res)=>{
    try{
        res.clearCookie("token",{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "nonde":"lax"
        });

        return res.status(200).json({
            success:true,
            message:"Logout successfully"
        });
    }catch(error){
        console.log(error);

        return res.status(500).json({
            success:false,
            message:"Server error "
        });
    }
};