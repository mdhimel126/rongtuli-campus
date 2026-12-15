import Club from "../models/Club.js";
import Membership from "../models/Membership.js";

export const sendJoinRequest= async(req,res)=>{

    try{
        const {clubId}=req.body;

        if(!clubId){
            return res.status(400).json({
                success:false,
                message:"Club ID is required"
            });
        }

        const club= await Club.findOne({
            _id:clubId,
            status:"approved"
        });

        if(!club){
            return res.status(404).json({
                success:false,
                message:"Club is not found"
            });
        }

        const existingRequest= await Membership.findOne(
            {
                student:req.user._id,
                club:clubId
            }
        );

        if(existingRequest){
            return res.status(409).json({
                success:false,
                message:"You have already sent a request to this club"
            });
        }

        const membership= await Membership.create({
            student:req.user._id,
            club:clubId
        });

        return res.status(201).json({
            success:true,
            message:"Club join request sent successfully",
            membership
        });
    }catch(error){
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"You have already sent request to this club"
            });
        }

        return res.status(500).json({
            success:false,
            message:"Failed to send request",
            error:error.message

        });
    }
};


export const getClubMembershipRequests=async(req,res)=>{
     
    try{
        const {clubId}= req.params;

        const isClubAdmin=req.user.managedClubs.some(
            (managedClubId)=>managedClubId.toString()===clubId
        );

        if(!isClubAdmin){
            return res.status(403).json({
                success:false,
                message:"You are not authorized to manage this club"
            });
        }

        const requests= await Membership.find({club:clubId})
        .populate("student","name email department avatar")
        .populate("club","name category")
        .sort({createdAt:-1});

        return res.status(200).json({
            success:true,
            count:requests.length,
            requests
        });
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to fetch membership requests",
            error:error.message
        });
    }
    
};

export const updateMembershipStatus=async(req,res)=>{
    try{
        const{membershipId}=req.params;
        const {status}=req.body;

        if(!["approved","rejected"].includes(status)){
            return res.status(400).json({
                success:false,
                message:"Status must be approved or rejected"
            });
        }

        const membership= await Membership.findById(membershipId);

        if(!membership){
            return res.status(404).json({
                success:false,
                message:"Membership request not found"
            });
        }

        if(req.user.role ==="clubAdmin"){
            const isClubAdmin=req.user.managedClubs.some(
                (clubId)=>clubId.toString()===membership.club.toString()
            );

            if(!isClubAdmin){
                return res.status(403).json({
                    success:false,
                    message:"You are not authorized to manage this club"
                });
            }
        }

        membership.status=status;

        await membership.save();
        return res.status(200).json({
            success:true,
            message:`Membershipt request ${status} successfully`,
            membership
        });

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to Update membership status",
            error:error.message
        });
    }
}

export const getMyMemberships= async(req,res)=>{
    try{
        const memberships=await Membership.find({
            student:req.user._id
        })
        .populate("club","name category icon logo")
        .sort({createdAt:-1});

        return res.status(200).json({
            success:true,
            count:memberships.length,
            memberships
        });
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to fetch your memberships",
            error:error.message
        });
    }
}


export const getClubMembers=async(req,res)=>{
    try{
        const{clubId}=req.params;

        if(req.user.role === "clubAdmin"){
            const isClubAdmin=req.user.managedClubs.some(
                (managedClubId)=>managedClubId.toString()===clubId
            );

            if(!isClubAdmin){
                return res.status(403).json({
                    success:false,
                    message:"You are not authorized to manage this club"
                });
            }
        }

        const members = await Membership.find({
            club:clubId,
            status:"approved"
        })
        .populate("student","name email department avatar")
        .sort({createdAt:-1});

        return res.status(200).json({
            success:true,
            count:members.length,
            members
        });
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to fetch club members",
            error:error.message
        });
    }
};