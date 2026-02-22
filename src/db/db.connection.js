import {MongoClient} from "mongodb"
const uri=process.env.uri
const client =new MongoClient(uri)

export const testconnection=async()=>{
    await client.connect().then(()=>{
        console.log("db connected")
    }).catch((err)=>{
                console.log("db cant connected")

    })
}

export const db=client.db("testclient")
 
