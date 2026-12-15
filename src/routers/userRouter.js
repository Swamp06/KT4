import { Router } from "express";
import userController from "../controllers/userController.js";
import auth from "../middleware/auth.js";

export const userRouter = Router()

userRouter.post("/register" , userController.register)
userRouter.post("/login" , userController.login)
userRouter.get("/profile/:id" , auth.authUser , userController.getProfile)
userRouter.patch("/updateprofile/:id" , auth.authUser , userController.patchProfile)