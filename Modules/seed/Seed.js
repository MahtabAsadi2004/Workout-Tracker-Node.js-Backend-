import { Router } from "express";
import { exerciseSeed } from "./Exercise.js";
import isAdmin from "../../Middlewares/isAdmin.js";

const seedRouter=Router()
seedRouter.route('/create-exercises').post(isAdmin, exerciseSeed)
export default seedRouter