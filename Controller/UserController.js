import {prisma} from "../DB/db.config.js";



export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if(!name || !email || !password) {
      return  res.status(400).json({ error: "Name, email and password are required" });
    }
    if(password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long" });
    }
    const findUser = await prisma.user.findUnique({
      where: { email },
    });
    if(findUser) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    const newUser = await prisma.user.create({
      data: {
        name:name,
        email:email,
        password:password,
      },
    });
    return res.status(201).json({message:"User created successfully",user:newUser});
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getUsers = async (req, res) => {   
    try{
        const users=await prisma.user.findMany({
            include:{
                post:true,
                comment:true
            }
        });
        return res.status(200).json({message:"Users fetched successfully",users:users});

    } catch(error){
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getUserById = async (req, res) => {
    try{
        const {id}=req.params;
        const user=await prisma.user.findUnique({
            where:{id:Number(id)}
        });
        if(!user){
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({
            message:"User fetched successfully",
            user:user
        });  
    } catch(error){
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

export const updateUser = async (req, res) => {
    try{
        const {id}=req.params;
        const {name,email,password}=req.body;   
        const updatedUser=await prisma.user.update({
            where:{
                id:Number(id)
            },
            data:{
                name,
                email,
                password
            }
        });
        return res.status(200).json({message:"User updated successfully",user:updatedUser});
    } catch(error){
        return res.status(500).json({ error: "Internal Server Error" });
    }
};  
export const deleteUser = async (req, res) => {
    try{
        const {id}=req.params;
        await prisma.user.delete({
            where:{id:Number(id)}
        });
        return res.status(200).json({message:"User deleted successfully"}); 

    }catch(error){
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
