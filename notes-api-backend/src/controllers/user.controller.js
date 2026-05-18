import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const registerUser = async(req, res) => {
    try{
        const {username, password, email} = req.body;

        if(!(username?.trim()) || !password || !(email?.trim())){
            return res.status(400).json({
                success : false,
                message : "All fields are required"
            })
        }

        const  existingUser = await User.findOne({$or : [{username}, {email}]});

        if(existingUser){
            return res.status(400).json({
                success : false,
                message : "Username or email already exists"
            })
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({username, password: hashedPassword, email});
        return res.status(201).json({
            success : true,
            message : "User registered successfully",
            user : {
                id : newUser._id,
                username : newUser.username,
                email : newUser.email
            }
        })
    }
    catch(error)
    {
        return res.status(500).json({
            success : false,
            message : "Internal server error"
        })
    }
}

const loginUser = async(req, res) => {
    try{
        const {username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({
                success : false,
                message : "Username and password are required"
            })
        }

        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({
                success : false,
                message : "Invalid username or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({
                success : false,
                message : "Invalid username or password"
            })
        }

        const token = jwt.sign({
            id : user._id, 
            username : user.username,
            email : user.email
        }, process.env.JWT_SECRET, {expiresIn : "1d"});

        return res.status(200).json({
            success : true,
            message : "User logged in successfully",
            token : token,
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        })
    }
    catch(error){
        return res.status(500).json({
            success : false,
            message : "Internal server error"
        })
    }
}

export {registerUser, loginUser};