import mongoose from "mongoose";

const clubSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"Club is required"],
            unique:true,
            trim:true,
            minLength:2,
            maxLength:100
        },
        category:{
            type:String,
            required:[true,"Club category is required"],
            enum:["Cultural","Photography","Debate","Programming","Sports","Social Welfare","Other"]
        },
        description:{
            type:String,
            required:[true, "Club description is required"],
            trim:true,
            maxLength:100
        },
        shortDescription:{
            type:String,
            trim:true,
            maxLength:200,
            default:"",
        },
        icon:{
            type:String,
            default:""
        },
        logo:{
            type:String,
            default:""
        },
        coverImage:{
            type:String,
            default:""
        },
        activities:{
            type:[String],
            default:[]
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },

        status:{
            type:String,
            enum:["pending","approved","rejected"],
            default:"approved"
        }
    },
    {
        timestamps:true
    }
);

const Club=mongoose.model("Club",clubSchema);

export default Club;