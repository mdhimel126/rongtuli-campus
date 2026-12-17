import mongoose from "mongoose";

const eventSchema= new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true,"Event title is required"],
            trim:true,
            maxLength:150
        },
        description:{
            type:String,
            required:[true,"Event descriotion is required"],
            trim:true,
            maxLength:2000
        },
        category:{
            type:String,
            required:[true,"Event title is required"],
            enum:["Cultural","Photography","Debate","Programming","Sports","Social","Other"]
        },
        date:{
            type:Date,
            required:true
        },
        time:{
            type:String,
            required:true
        },
        location:{
            type:String,
            required:true,
            trim:true
        },
        coverImage:{
            type:String,
            default:""
        },
        club:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }

    },
    {
        timestamps:true
    }
);

const Event=mongoose.model("Event",eventSchema);

export default Event;