import { Prisma } from "../DB/db.config.js";



export const createComment = async (req, res) => {
    try{
        const {post_id,user_id,comment}=req.body;
        const newComment=await Prisma.comment.create({
            data:{
                post_id:Number(post_id),
                user_id:Number(user_id),
                comment:comment
            }
        });
        return res.status(201).json({message:"Comment created successfully",comment:newComment});   
    }catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getComments = async (req, res) => {
    try{
        const comments=await Prisma.comment.findMany();
        return res.status(200).json({message:"Comments fetched successfully",comments:comments});
    }   catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getCommentById=async (req,res)=>{
    try{
        const {id}=req.params;
        const comment=await Prisma.comment.findUnique({
            where:{id:id}
        });
        if(!comment){
            return res.status(404).json({ error: "Comment not found" });
        }
        return res.status(200).json({
            message:"Comment fetched successfully",
            comment:comment
        });  
    }catch(error){
        console.error(error);   
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export const updateComment =async (req,res)=>{
    try{
        const {id}=req.params;
        const {comment}=req.body;
        const updatedComment=await Prisma.comment.update({
            where:{
                id:id
            },
            data:{
                comment:comment
            }
        });
        return res.status(200).json({message:"Comment updated successfully",comment:updatedComment});
    }catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });

    }
}
export const deleteComment=async (req,res)=>{
    try{
        const {id}=req.params;
        const deletedComment=await Prisma.comment.delete({
            where:{
                id:id
            }
        });
        return res.status(200).json({message:"Comment deleted successfully"});
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
