import ApiFeatures, { catchAsync } from "vanta-api";
import Exercise from "./ExerciseMd.js";
import Workout from "../Workout/WorkoutMd.js";

export const create = catchAsync(async (req, res, next) => {
  const exercise = await Exercise.create(req.body);

  return res.status(201).json({
    success: true,
    message: "exercise created successfully",
    data: exercise,
  });
});

export const getAll = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Exercise, req.query, req.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();

  const result = await features.execute();
  return res.status(200).json(result);
});

export const getOne = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Category, req.query, req.role)
    .addManualFilters({ _id: req.params.id })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();

  const result = await features.execute();
  return res.status(200).json(result);
});

export const update = catchAsync(async (req, res, next) => {
  const exercise = await Exercise.findByIdAndUpdate(req.params.id, req.body, {
    runValidator: true,
    new: true,
  });

  return res.status(200).json({
    success: true,
    message: "exercise updated successfully",
    data: exercise,
  });
});

export const remove = catchAsync(async (req, res, next) => {
  const workout = await Workout.find({ exerciseId: req.params.id });

  if (workout.length > 0) {
    return next(
      new HandleERROR(
        "this exercise is associated with some workouts, you can't delete it",
        400,
      ),
    );
  }

  await Exercise.findByIdAndDelete(req.params.id);

  return res.status(200).json({
    success: true,
    message: "exercise deleted successfully",
  })
});
