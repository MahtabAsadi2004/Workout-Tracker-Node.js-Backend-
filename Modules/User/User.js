// userRouter.js
import { Router } from "express";
import isAdmin from "../../Middlewares/isAdmin.js";
import { 
  changePassword, 
  getAll, 
  getOne, 
  update,
} from "./UserCn.js";
import { 
  getAllUsersValidator,
  getUserValidator,
  updateUserValidator,
  changePasswordValidator,
} from "./UserValidator.js";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";
import isLogin from "../../Middlewares/isLogin.js";

const userRouter = Router();

userRouter.route("/")
  .get(isAdmin, getAllUsersValidator, handleValidationErrors, getAll)

userRouter.route("/:id")
  .get(getUserValidator, handleValidationErrors, getOne)
  .patch(updateUserValidator, handleValidationErrors, update);

userRouter.route('/change-password')
  .patch(isLogin, changePasswordValidator, handleValidationErrors, changePassword);

export default userRouter;