import {prisma} from "../DB/db.config.js"


export const createPost = async (req, res) => {
  try {
    const { user_id, title, content } = req.body;
   
    const newPost = await prisma.post.create({
      data: {
        user_id: Number(user_id),
        title: title,
        content: content
      },
    });
    return res.status(201).json({ message: "Post created successfully", post: newPost });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getPosts = async (req, res) => {
    try{
        const posts=await prisma.post.findMany();
        return res.status(200).json({message:"Posts fetched successfully",posts:posts});

    }   catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getPostById = async (req, res) => {
    try{
        const {id}=req.params;

        const post=await prisma.post.findUnique({
            where:{id:Number(id)}
        });
        if(!post){
            return res.status(404).json({ error: "Post not found" });
        }
        return res.status(200).json({
            message:"Post fetched successfully",
            post:post
        });  

    }catch(error){
        console.error(error);   
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const Updatepost = async (req, res) => {
    try{
        const {id}=req.params;
        const {title,content}=req.body;
        const updatedPost=await prisma.post.update({
            where:{
                id:Number(id)
            },
            data:{
                title,  
                content
            }
        });
        return res.status(200).json({message:"Post updated successfully",post:updatedPost});
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
export const deletePost = async (req, res) => {
    try{
        const {id}=req.params;
        await prisma.post.delete({
            where:{id:Number(id)}
        });
        return res.status(200).json({message:"Post deleted successfully"});
    }
    catch(error){
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
