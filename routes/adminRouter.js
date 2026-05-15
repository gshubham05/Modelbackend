import express from "express";
import { home } from "../controllers/adminController.js";
import upload from "../utility/multer.js";
import { v2 as cloudinary } from "cloudinary";
let adminRouter = express.Router();

adminRouter.get("/", home);
adminRouter.get("/login", (req, res) => {
  res.render("admin/login");
});

adminRouter.post("/login", upload.single("img1"), async (req, res) => {
  console.log("/login route ", req.file);
  let x = await cloudinary.uploader.upload(req.file.path);
  console.log("x : ", x.secure_url);
  // console.log("admin ", req.body);
});

export default adminRouter;
