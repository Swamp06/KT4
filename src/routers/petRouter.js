import { Router } from "express";
import auth from "../middleware/auth.js";
import petController from "../controllers/petController.js";

export const petRouter = Router()

petRouter.get("/getpets" , petController.getPets)
petRouter.get("/getpet/:id" , petController.getPet)
petRouter.post("/addpet" , petController.addPet)
petRouter.delete("/deletempet/:id" , petController.deletePet)
petRouter.patch("/updatepet/:id" , petController.updatepet)


 