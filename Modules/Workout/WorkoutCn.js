import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Workout from "./WorkoutMd.js";

export const create = catchAsync(async (req, res, next) => {
  const workout = await Workout.create(req.body);

  workout.userId = req.userId;
 const newWorkout =  await workout.save();

  return res.status(201).json({
    success: true,
    message: "workout created successfully",
    data: newWorkout,
  });
});

export const getAll = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Workout, req.query, req.role)
    .addManualFilters(req.role == "user" ? { userId: req.userId } : {})
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({ path: "exerciseId" });

  const result = await features.execute();
  return res.status(200).json(result);
});

export const getOne = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Workout, req.query, req.role)
    .addManualFilters(
      req.role == "user"
        ? { userId: req.userId, _id: req.params.id }
        : { _id: req.params.id },
    )
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({ path: "exerciseId" });

  const result = await features.execute();
  return res.status(200).json(result);
});

export const update = catchAsync(async (req, res, next) => {
  const workout = await Workout.findById(req.params.id);

  if (req.userId != workout.userId) {
    return next(
      new HandleERROR("you do not have permission to update this workout", 403),
    );
  }

  const newWorkout = await Workout.findByIdAndUpdate(req.params.id, req.body, {
    runValidator: true,
    new: true,
  });

  return res.status(200).json({
    success: true,
    message: "workout updated successfully",
    data: newWorkout,
  });
});

export const remove = catchAsync(async (req, res, next) => {
  const workout = await Workout.findById(req.params.id);

  if (req.userId != workout.userId) {
    return next(
      new HandleERROR("you do not have permission to delete this workout", 403),
    );
  }

  await Workout.findByIdAndDelete(req.params.id);

  return res.status(200).json({
    success: true,
    message: "workout deleted successfully",
  });
})