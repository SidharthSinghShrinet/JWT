import { Router } from "express";
import {
  loginUser,
  logoutUser,
  profile,
  registerUser,
} from "../controllers/user.controller";
import authenticate from "../middlewares/auth.middleware";
const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.get("/me", authenticate, profile);

export default router;
