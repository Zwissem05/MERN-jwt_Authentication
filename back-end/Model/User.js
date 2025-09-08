import mongoose from "mongoose";
const UserSchema= new mongoose.Schema({
    name: {
    type:String,
    required:true,
    },
    email:
    {
    type:String,
    required:true,
    },
    password:
    {
     type:String,
    required:true,
    },

    Otp:{
        type:String,
        default:''

    },
    OtpExpiresAt:
    {
        type:Number,
        default:0
    },
    isAccountVerfied:
    {
        type:Boolean,
        default:false,
    },

    ResetOtp:
    {
        type:String,
        default:'',
    },
    ResetOtpExpiresAt:
    {
        type:Number,
        default:0,
    }
}
)
const User=mongoose.models.User || mongoose.model('User',UserSchema)
export default User
