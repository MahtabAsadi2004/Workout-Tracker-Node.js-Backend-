import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // required: true,
    },

    exerciseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exercise",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Title is required"],
    },

    scheduledDate: {
      type: Date,
      required: [true, "Scheduled Date is required"],
    },

    status: {
      type: String,
      enum: ["planned", "completed", "skipped"],
      default: "planned",
    },
  },
  { timeseries: true },
);

const Workout = mongoose.model("Workout", workoutSchema);

export default Workout;
