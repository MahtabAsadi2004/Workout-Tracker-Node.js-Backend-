import { catchAsync, HandleERROR } from "vanta-api";
import bcryptjs from "bcryptjs";
import User from "../User/UserMd.js";
import jwt from "jsonwebtoken";

export const register = catchAsync(async (req, res, next) => {
  const { username = null, password = null, email = null } = req.body;

  const passRegex = new RegExp(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/);
  const emailRegex = new RegExp(/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/)

  const passMatch = passRegex.test(password);
  if (!passMatch) {
    return next(new HandleERROR("Invalid Password Format", 400));
  }

  const emailMatch = emailRegex.test(email)
  if(!emailMatch){
    return next(new HandleERROR("Invalid Email Format", 400));

  }

  const hashedPass = bcryptjs.hashSync(password, 10);

  await User.create({ username, password: hashedPass, email });

  return res.status(201).json({
    success: true,
    message: "Register Successfully",
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { username = null, password = null } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return next(new HandleERROR("user Not Found", 404));
  }

  const isMatch = bcryptjs.compareSync(password, user.password);
  if (!isMatch) {
    return next(new HandleERROR("username or Password incorrect", 400));
  }

  const token = jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  return res.status(200).json({
    success: true,
    message: "Login Successfully",
    data: { token, user: { username: user.username, role: user.role } },
  });
});
