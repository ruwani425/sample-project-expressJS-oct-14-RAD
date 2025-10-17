import express from "express"
import cors from "cors"
import { testMiddleware } from "./middleware/testMiddleware"
import dotenv from "dotenv"
import mongoose from "mongoose";
import authRouter from "./routes/auth"

dotenv.config()

console.log(process.env.PORT)
const MONGO_URI = process.env.MONGO_URI as string
console.log(process.env.MONGO_URI)
console.log(process.env.JWT_SECRET)

const app = express()
//Built in middlewares(Global)
app.use(express.json())

//Third party middleware(Global)
app.use(
    cors({
    origin: ["http://localhost:3000"],
    methods: ["GET","POST","PUT","DELETE"] //optional
}))

//global middleware(custom)
app.use((req,res,next) => {
    console.log("Hello")

    if (true) {
        //middleware eken issarahata yanawa(go forward)
        // pass control to the next middleware or route
        next()
    } else {
        res.sendStatus(400) // stop
    }
    //don't write codes this place
})

app.get(
    "/",
    testMiddleware,
    (req,res,next) => {
        //security
        next()
    },
    (req,res) => {
        console.log("Im a router")
        res.status(200).send("Ok")
    }
    //we can add multiple callback functions
)

app.get("/private",testMiddleware,(req,res) => {
    console.log("i'm a router")
    res.status(200).send("ok")
})

app.get("/test",(req,res) => {
    res.status(200).send("Test Ok")
})


//path parameter
// app.get("/:id",(req,res) => {
//     const params = req.params
//     console.log(params)
//     console.log(params?.id)
//     res.status(200).send("Ok")
// })

// app.listen(5000, () => {
//     console.log("server is running")
// })


//query parameter
// app.get("/",(req,res) => {
//     const params = req.query
//     console.log(params)
//     console.log(params?.id)
//     res.status(200).send("Ok")
// })

app.use("/api/v1/auth",authRouter)

mongoose.connect(MONGO_URI)
        .then(() => {
            console.log("DB connected")
        })
        .catch((err) => {
            console.error(err)
            process.exit(1)
        })


app.listen(6000, () => {
    console.log("server is running port 6000")
})