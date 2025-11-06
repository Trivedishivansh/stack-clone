import express from 'express'
import {ENV} from "./cofig/env.js"



const app = express();

const PORT = process.env.PORT;

app.get("/",(req,res)=>{
  res.send("Hello word 1102")
})
console.log("mongo uri:",ENV.MONGO_URI)

app.listen(ENV.PORT,()=> console.log("server sarted on port :",ENV.PORT))