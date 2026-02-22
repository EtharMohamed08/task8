import express from "express"
import {testconnection} from "./db/db.connection.js"
import userrouter from "./modules/userModule/userController.js"
import bookrouter from "./modules/bookModule/bookController.js"
import authorrouter from "./modules/authorModule/authorController.js";
import logsRouter from "./modules/logsModule/logsController.js";

import "dotenv/config"

const PORT=process.env.PORT
export const bootstrap=async ()=>{
    const app=express()
    app.use(express.json())
    app.use('/user',userrouter)
    app.use('/book',bookrouter)
    app.use("/author", authorrouter);
   app.use("/log", logsRouter);


    await testconnection
   
    app.all('{/*dummy}', (req, res) => {
        throw new Error(`invalid url ${req.path} with method ${req.method}`, {
            cause: {
                status: 400
            }
        })

    })
    app.listen(PORT,()=>{
        console.log(`app runing ${PORT}`)
    })

}

