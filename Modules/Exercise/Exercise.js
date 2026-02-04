import { Router } from "express";
import { create, getAll, getOne, update, remove } from "./ExerciseCn.js";
import isAdmin from "../../Middlewares/isAdmin.js";
import {
  createExerciseValidator,
  updateExerciseValidator,
  getAllExerciseValidator,
  getOneExerciseValidator,
} from "./ExerciseValidator.js";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

const exerciseRouter = Router();

exerciseRouter
  .route("/")
  .get(
    getAllExerciseValidator,
    handleValidationErrors,
    getAll
  )
  .post(
    isAdmin,
    createExerciseValidator,
    handleValidationErrors,
    create
  );

exerciseRouter
  .route("/:id")
  .get(
    getOneExerciseValidator,
    handleValidationErrors,
    getOne
  )
  .patch(
    isAdmin,
    updateExerciseValidator,
    handleValidationErrors,
    update
  )
  .delete(
    isAdmin,
    getOneExerciseValidator,
    handleValidationErrors,
    remove
  );

export default exerciseRouter;
