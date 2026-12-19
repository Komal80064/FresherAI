import express from "express"
import { addCoins, DemoAuth, GoogleAuth, logOut, useCoins } from "../controllers/auth.controller.js"

const authRouter = express.Router()

authRouter.post("/login", GoogleAuth)
authRouter.post("/demo", DemoAuth);
authRouter.get("/logout", logOut)
authRouter.post("/use-coins", useCoins)
authRouter.post("/add-coins", addCoins)

export default authRouter