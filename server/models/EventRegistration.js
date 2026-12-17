import mongoose from "mongoose";


const eventRegistrationSchema=new mongoose.Schema(
    {
        student:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        event:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Event",
            required:true
        },
        status:{
            type:String,
            enum:["registered","cancelled"],
            default:"registered"
        }
    },
    {
        timestamps:true
    }
);

eventRegistrationSchema.index(
    {student:1, event:1},
    {unique:true}
);

const EventRegistration=mongoose.model("EventRegistration",eventRegistrationSchema);

export default EventRegistration;