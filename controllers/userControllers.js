import bcrypt from "bcrypt";
import user from "../models/user.js";
let userData = [
  {
    name: "Shubham",
    email: "s@gmail.com",
    pwd: "1234",
    username: "shubh",
  },
];

export let home = (req, res) => {
  res.render("user/home");
};

export let about = (req, res) => {
  res.send("about");
};

export let login = (req, res) => {
  res.render("user/login");
};

export let register = (req, res) => {
  res.render("user/register");
};

export let Postregister = (req, res) => {
  let { name, username, pwd, email } = req.body;

  bcrypt.genSalt(10, (err, salt) => {
    console.log(salt);
    bcrypt.hash(pwd, salt, (err, hash) => {
      console.log(hash);
      let user1 = new user({
        name,
        username,
        pwd: hash,
        email,
      });
      user1.save()
    });
  });

  console.log(name, username, pwd, email);
  res.redirect("/user/login");
};

export let loginPost = (req, res) => {
  const { username, pwd } = req.body;
  let d = userData.find((i) => i.username == username);
  if (!d) {
    return res.send("user not register");
  }
  const isMatch = d.pwd == pwd;
  if (!isMatch) {
    return res.send("invalid password");
  }
  console.log(isMatch);
  res.send("Welcome to my Page");
  console.log(d);
};

export let pid = (req, res) => {
  let id = req.params.id;
  res.send(id);
};
