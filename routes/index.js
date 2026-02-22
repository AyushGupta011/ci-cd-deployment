import express from "express";
import UserRoutes from "./UserRoutes.js"
import PostRoutes from "./PostRoute.js";

const router=express.Router();

router.use("/api/user",UserRoutes);
router.use("/api/post",PostRoutes);


export default router;