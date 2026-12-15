import mongoose from "mongoose";
import { type } from "os";

const petSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
        trim: true
    },
    species:{
        type:String,
        required:true
    },
    breed:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    images:{
        type:Array,
        required:true
    },
    status:{
        type: String,
        required:true
    },
    userId:{
        type: String,
        required:true
    }

})

export default mongoose.model("Pet" , petSchema)