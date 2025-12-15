import mongoose from "mongoose";
import Bun from "bun";
import validator from "validator";
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      minlength: [3, "The username must be at least 3 characters long"],
      maxlength: [25, "The username must be at most 25 characters long"],
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      validate: [validator.isEmail, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: true,
      minlength: [3, "The password must be at least 3 characters long"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function () {
  let hashedPassword = await Bun.password.hash(this.password);
  this.password = hashedPassword;
});

export default mongoose.model("User", userSchema);
