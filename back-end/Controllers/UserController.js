import User from "../Model/User.js"

export const getUserData =async(req,res) => 
{
    try{
        const {userId}=req.body
        const user=await User.findById(userId)
        if(!user)
            res.json({success:false,message:'User not found'})

        res.json(
            {
                success:true,
                userData:{
                name:user.name,
                isAccountVerified:user.isAccountVerfied,
                }
            }
        );

    }
    catch(err)
    {
        res.json({success:false,message:err.message})
    }
}
export default getUserData