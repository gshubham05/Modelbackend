import express, { urlencoded } from "express";
import { about, home, login, loginPost, pid,Postregister,register } from "../controllers/userControllers.js";

let userRouter = express.Router();

userRouter.get("/", home);
userRouter.get("/about", about);
userRouter.get("/login", login);
// jab hum form dikhane ka kaam kar rhe hain 
userRouter.get("/register", register);
// jab hum data ko form se bhej rhe hain tab humko post karna hain 
userRouter.post("/register", Postregister);
userRouter.post("/login", loginPost);


// Dynamic
userRouter.get("/products/:id", pid);

export default userRouter;


