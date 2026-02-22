import express from 'express';
import { createPost,getPosts,getPostById,Updatepost,deletePost } from '../Controller/PostController.js';
const router = express.Router();


router.post("/",createPost);
router.get("/",getPosts);
router.get("/:id",getPostById);
router.put("/:id",Updatepost);
router.delete("/:id",deletePost);

export default router;