import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getProfile } from "../controllers/auth.controlers.js";

const router = express.Router();

import { Signup, Login, Logout, refreshToken } from "../controllers/auth.controlers.js";
router.post("/signup", Signup );

router.post("/login",Login );

router.post("/logout",Logout );

router.post("/refresh-token",refreshToken);

router.get("/profile",protectRoute, getProfile);


export default router;
