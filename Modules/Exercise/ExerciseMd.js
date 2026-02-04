import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
    },

    muscleGroup: {
      type: String,
      default: "",
    },

    sets: {
      type: Number,
      min: 1,
      default: 1,
    },

    repetition: {
      type: Number,
      min: 1,
      default: 1,
    },

    weight: {
      type: Number,
      default: 0,
    },
  },
  { timeseries: true },
);

const Exercise = mongoose.model("Exercise", exerciseSchema);

export default Exercise;
