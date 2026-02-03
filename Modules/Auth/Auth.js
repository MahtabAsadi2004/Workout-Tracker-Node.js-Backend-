import { Router } from "express";
import { login, register } from "./AuthCn.js";
import { loginValidator, registerValidator } from "./AuthValidator.js";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

const authRouter = Router();

authRouter.route('/').post( loginValidator, handleValidationErrors, login)
authRouter.route('/register').post(registerValidator, handleValidationErrors, register)

export default authRouter;
