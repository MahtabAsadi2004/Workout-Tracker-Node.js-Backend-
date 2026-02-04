// userValidator.js
import { body, param, query } from "express-validator";

// Common validators
const usernameValidator = body("username")
  .optional()
  .notEmpty()
  .withMessage("Username is required when provided")
  .isLength({ min: 3 })
  .withMessage("Username must be at least 3 characters")

const emailValidator = body("email")
  .optional()
  .notEmpty()
  .withMessage("Email is required when provided")
  .isEmail()
  .withMessage("Invalid email format")
  .normalizeEmail()
  .toLowerCase();

export const getAllUsersValidator = [
  query("search")
    .optional()
    .isString()
    .withMessage("Search must be a string")
    .trim(),
  
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  
  query("sort")
    .optional()
    .isString()
    .withMessage("Sort must be a string"),
  
  query("fields")
    .optional()
    .isString()
    .withMessage("Fields must be a string"),
];

// Validator for getOne
export const getUserValidator = [
  param("id")
    .notEmpty()
    .withMessage("User ID is required")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  
  query("fields")
    .optional()
    .isString()
    .withMessage("Fields must be a string"),
];

// Validator for user update (admin can update everything, user only basic info)
export const updateUserValidator = [
  param("id")
    .notEmpty()
    .withMessage("User ID is required")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  
  // Only username and email are updatable by regular users
  usernameValidator,
  emailValidator,
  
  // Admin-only fields (only validate if provided)
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean")
    .toBoolean(),
  
  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage("Role must be either 'user' or 'admin'"),
];

// Validator for password change
export const changePasswordValidator = [
  body("oldPassword")
    .notEmpty()
    .withMessage("Old password is required")
    .isString()
    .withMessage("Old password must be a string")
    .trim()
    .notEmpty()
    .withMessage("Old password cannot be empty"),
  
  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isLength({ min: 8 })
    .withMessage("New password must be at least 8 characters")
    .matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])/)
    .withMessage("New password must include uppercase, lowercase, and a number")
    .custom((value, { req }) => {
      if (value === req.body.oldPassword) {
        throw new Error("New password must be different from old password");
      }
      return true;
    }),
];
