import mongoose from "mongoose";

let userSchema = mongoose.Schema({
  name: String,
  email: String,
  username: String,
  pwd: String,
});

let user = mongoose.model("user", userSchema);

export default user;
