import { NextFunction,Request,Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET as string 

export interface AuthRequest extends Request {
    user?: any
}

export const authenticate = (req:AuthRequest,res:Response,next:NextFunction) => {
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({message: "No token provided"})
    }
    //Bearer dgcasdfihoidfhidffoy
    const token = authHeader.split(" ")[1]// ["Bearer","dgcasdfihoidfhidffoy"]

    try {
        const payload = jwt.verify(token, JWT_SECRET)
        req.user = payload
        next()
    } catch (error) {
        console.log(error)
        return res.status(401).json({message: "invalid token"})
        res.status(403).json({
            message:"Invalid or expire token"
        })
    }
}

//res,next - return