import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username is required"],
      unique: [true, "username has taken before"],
    },

    password: {
      type: String,
      required: [true, "password is required"],
    },

    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "email has taken before"],
      lowercase: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
export default User;
