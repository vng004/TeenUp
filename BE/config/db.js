import mongoose from "mongoose";
const {  URI_MG } = process.env

mongoose.connect(URI_MG).then(()=>{
    console.log("Connect MongoDb is successfully!")
})