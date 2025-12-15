import ErrorHandler from "../utils/ErrorHandler.utils";
import userCollection from "../models/user.model";
import sessionCollection from "../models/session.model";
import jwt from "jsonwebtoken";
const authenticate = async (req, res, next) => {
  const token = req?.cookies?.token;
  // const authorized = req.headers.authorization;
  // console.log(token);
  // console.log(authorized);
  if (!token) throw new ErrorHandler("Please login", 404);
  try {
    console.log(jwt.decode(token));
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    let { payload } = decodedToken;
    const session = await sessionCollection.findOne({
      sessionId: payload,
      isActive: true,
    });
    if (!session) throw new ErrorHandler("Session Expired or Invalid", 404);
    if (session.expiresAt < Date.now()) {
      await sessionCollection.deleteOne({
        sessionId: session.sessionId,
      });
      throw new ErrorHandler("Session Expired, Please Login!", 404);
    }
    req.userId = session.userId;
    req.sessionId = session.sessionId;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      const decodedToken = jwt.decode(token);
      if (!decodedToken?.sessionId) {
        throw new ErrorHandler("Invalid Token", 404);
      }
      const session = await sessionCollection.findOne({
        sessionId: decodedToken.sessionId,
        isActive: true,
      });
      if (!session) throw new ErrorHandler("Session Expired", 404);
      if (session.expiresAt < Date.now()) {
        await sessionCollection.deleteOne({
          sessionId: session.sessionId,
        });
        throw new ErrorHandler("Session Expired, Please Login!", 404);
      }
      const newToken = jwt.sign(
        { sessionId: session.sessionId },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWT_EXPIRY_TIME,
        }
      );
      res.cookie("token", newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: process.env.TOKEN_EXPIRY_TIME * 24 * 60 * 60 * 1000,
      });
      req.userId = session.userId;
      req.sessionId = session.sessionId;
      next();
    }
    throw new ErrorHandler("Unauthorized", 401);
  }
};

// const authenticate = async (req, res, next) => {
//   console.log("Hello from auth middleware");
//   let token = req?.cookies?.token || req?.headers?.authorization?.split(" ")[1];
//   console.log(token);
//   if (!token) throw new ErrorHandler("Please login", 404);
//   const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
//   const user = await userCollection.findOne({
//     _id: decodedToken.payload,
//   });
//   req.user = user;
//   next();
// };

export default authenticate;
