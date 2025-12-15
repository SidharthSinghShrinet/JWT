import expressAsyncHandler from "express-async-handler";
import Bun from "bun";
import generateJWTToken from "../utils/jwt.utils";
import ErrorHandler from "../utils/ErrorHandler.utils";
import ApiResponse from "../utils/ApiResponse.utils";
import userCollection from "../models/user.model";
import sessionCollection from "../models/session.model";
import generateSessionToken from "../utils/jwt.utils";

const registerUser = expressAsyncHandler(async (req, res, next) => {
  const { username, email, password } = req.body;
  const newUser = await userCollection.create({ username, email, password });
  new ApiResponse(201, true, "User registered successfully", newUser).send(res);
});

const loginUser = expressAsyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  const existingUser = await userCollection.findOne({ email });
  if (!existingUser) throw new ErrorHandler("User not found", 404);
  let isMatched = await Bun.password.verify(password, existingUser.password);
  if (!isMatched) throw new ErrorHandler("Invalid credentials", 401);
  let sessionId = Bun.randomUUIDv7();
  let sessionDetails = await sessionCollection.create({
    sessionId,
    userId: existingUser._id,
    userAgent: req.get("User-Agent"),
    ip: req.ip,
    isActive: true,
    expiresAt: new Date(
      Date.now() + process.env.SESSION_EXPIRY_TIME * 24 * 60 * 60 * 1000
    ),
  });
  const token = generateSessionToken(sessionId);
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: process.env.TOKEN_EXPIRY_TIME * 24 * 60 * 60 * 1000,
  });
  new ApiResponse(
    200,
    true,
    "User logged in successfully",
    existingUser,
    sessionDetails
  ).send(res);
});

// const loginUser = expressAsyncHandler(async (req, res, next) => {
//   const { email, password } = req.body;
//   let existingUser = await userCollection.findOne({ email });
//   if (!existingUser) throw new ErrorHandler("User not found", 404);
//   let isMatched = await Bun.password.verify(password, existingUser.password);
//   if (!isMatched) throw new ErrorHandler("Invalid credentials", 401);
//   let token = generateJWTToken(existingUser._id);
//   res.cookie("token", token);
//   new ApiResponse(200, true, "User logged in successfully", existingUser).send(
//     res
//   );
// });

const logoutUser = expressAsyncHandler(async (req, res, next) => {
  res.clearCookie("token");
  new ApiResponse(200, true, "User logged out successfully").send(res);
});

const profile = expressAsyncHandler(async (req, res, next) => {
  const userId = req.user._id;
  const user = await userCollection.findOne({ _id: userId });
  new ApiResponse(200, true, "User profile", user).send(res);
});

export { registerUser, loginUser, logoutUser, profile };
