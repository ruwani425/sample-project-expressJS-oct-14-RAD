import { Request,Response } from "express"
import { IUSER, Role, User } from "../models/user.model"
import bcrypt from "bcryptjs"
import { signAccessToken } from "../utils/token"
import { AuthRequest } from "../middleware/auth"

export const registerUser = async (req:Request,res:Response) => {
    try {
        const {email,password} = req.body
        //left side from model,right side data variable
        //User.findOne({email:email})
        const exitingUser = await User.findOne({ email })

        if (exitingUser) {
            return res.status(400).json({message: "Email exists"})
        }

        const hash = await bcrypt.hash(password, 10)

        //new user()
        const user = await User.create({ email, password: hash, roles: [Role.USER] })
        return res.status(201).json({
            message: "User register successfully",
            data:{email:user.email}
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({
            message:"Internal server error"
        })
    }
   
}

export const loginUser =async (req:Request,res:Response) => {
    try {
        const {email,password} =req.body
        const exitingUser = await User.findOne({ email }) as IUSER | null
        if(!exitingUser) {
            return res.status(401).json({message:"Invalid credentials"})
        }
        const isMatch = await bcrypt.compare(password, exitingUser.password)
        const accsessToken = signAccessToken(exitingUser)
        if(isMatch){
          return  res.status(200).json({
            message:"login successfull",
            data:{
                email:exitingUser.email,
                roles:exitingUser.roles,
                accsessToken
            }
        })
        } else {
           return res.status(401).json({message:"Invalid credentials"})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"Internal server error"
        })
    }
 
}

export const registerAdmin = async (req:Request,res:Response) => {
    try {
        const {email,password} = req.body
        //left side from model,right side data variable
        //User.findOne({email:email})
        const exitingUser = await User.findOne({ email })

        if (exitingUser) {
            return res.status(400).json({message: "Email exists"})
        }

        const hash = await bcrypt.hash(password, 10)

        //new user()
        const user = await User.create({ email, password: hash, roles: [Role.ADMIN] })
        return res.status(201).json({
            message: "User register successfully",
            data:{email:user.email}
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const getMyProfile = (req:AuthRequest,res:Response) => {
    console.log(req.user.sub)
}