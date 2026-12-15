import mongoose from "mongoose";

const membershipSchema= new mongoose.Schema(
    {
        student:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        club:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Club",
            required:true
        },
        status:{
            type:String,
            enum:["pending","approved","rejected"],
            default:"pending"
        }
    },
    {
        timestamps:true
    }
);

membershipSchema.index(
    {
        student:1,
        club:1
    },
    {
        unique:true
    }
);

const Membership=mongoose.model("Membership",membershipSchema);

export default Membership;