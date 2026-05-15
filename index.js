import express from "express";
import "dotenv/config";
import userRouter from "./routes/useRoute.js";
import adminRouter from "./routes/adminRouter.js";
import cloudinaryConnect from "./utility/cloudinary.js";
import connectDb from "./utility/db.js";
// Routes
let app = express();
app.set("view engine", "ejs");
// middleware
app.use(express.urlencoded()); // when data parse from html form to backend
connectDb()
cloudinaryConnect();
app.use("/admin", adminRouter);
app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.redirect("/user/login");
});
app.get("/register", (req, res) => {
  res.redirect("/user/register");
});
app.listen(process.env.PORT,()=>console.log(process.env.PORT));
