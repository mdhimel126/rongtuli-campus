import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"Name must be required"],
            trim:true,
            minLength:2,
            maxLength:50
        },
        email:{
            type:String,
            required:[true,"Email must be required"],
            unique:true,
            lowercase:true,
            trim:true
        },
        password:{
            type:String,
            required:[true,"Email must be required"],
            minLength:6,
            select:false
        },
        role:{
            type:String,
            enum:["student","clubAdmin","superAdmin"],
            default:"student"
        },
        avater:{
            type:String,
            default:""
        },
        bio:{
            type:String,
            maxLength:300,
            default:""
        },
        department:{
            type:String,
            default:"CSE"
        },
        managedClubs:[
            {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Club"
        }
    ]
    },
    {
        timestamps:true
    }
);

userSchema.pre("save",async function(){
    if(!this.isModified("password")) return;

    this.password =await bcrypt.hash(this.password,12);
});

userSchema.methods.comparePassword=async function(enteredPassword){
    return bcrypt.compare(enteredPassword,this.password);
};

const User= mongoose.model("User",userSchema);

export default User;