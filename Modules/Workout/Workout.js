import { Router } from "express";
import isLogin from "../../Middlewares/isLogin.js";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "./WorkoutCn.js";
import {
  createWorkoutValidator,
  updateWorkoutValidator,
  getAllWorkoutValidator,
  getOneWorkoutValidator,
} from "./WorkoutValidator.js";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

const workoutRouter = Router();

workoutRouter
  .route("/")
  .get(
    isLogin,
    getAllWorkoutValidator,
    handleValidationErrors,
    getAll
  )
  .post(
    isLogin,
    createWorkoutValidator,
    handleValidationErrors,
    create
  );

workoutRouter
  .route("/:id")
  .get(
    isLogin,
    getOneWorkoutValidator,
    handleValidationErrors,
    getOne
  )
  .patch(
    isLogin,
    updateWorkoutValidator,
    handleValidationErrors,
    update
  )
  .delete(
    isLogin,
    getOneWorkoutValidator,
    handleValidationErrors,
    remove
  );

export default workoutRouter;
