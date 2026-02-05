import { catchAsync, HandleERROR } from "vanta-api";
import Exercise from "../Exercise/ExerciseMd.js";

export const exerciseSeed = catchAsync(async (req, res, next) => {
  const exercise = await Exercise.find();

  if (exercise.length > 0) {
    return next(new HandleERROR("Exercises are already seeded", 400));
  }

  const exercises = await Exercise.create(req.body);

  return res.status(201).json({
    success: true,
    message: "exercise seeded successfully",
    data: exercises,
  });
});
