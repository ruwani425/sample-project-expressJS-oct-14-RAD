import { NextFunction,Request,Response} from "express"

export const testMiddleware = (req:Request,res:Response,next:NextFunction) => {
    console.log("i'm a middleware")
    next()
}

//this is a reusable middleware