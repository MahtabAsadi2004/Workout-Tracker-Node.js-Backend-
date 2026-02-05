import { body, param, query } from "express-validator";

/* ================= CREATE ================= */

export const createWorkoutValidator = [
  body("exerciseId")
    .notEmpty()
    .withMessage("Exercise id is required")
    .isMongoId()
    .withMessage("Invalid exercise id"),

  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters"),

  body("scheduledDate")
    .notEmpty()
    .withMessage("Scheduled date is required")
    .isISO8601()
    .withMessage("Scheduled date must be a valid date"),

  body("status")
    .optional()
    // .isIn(["planned", "completed", "skipped"])
    // .withMessage("Status must be one of: planned, completed, skipped"),
];

/* ================= UPDATE ================= */

export const updateWorkoutValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid workout id"),

  body("exerciseId")
    .optional()
    .isMongoId()
    .withMessage("Invalid exercise id"),

  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters"),

  body("scheduledDate")
    .optional()
    .isISO8601()
    .withMessage("Scheduled date must be a valid date"),

  body("status")
    .optional()
    .isIn(["planned", "completed", "skipped"])
    .withMessage("Status must be one of: planned, completed, skipped"),
];

/* ================= GET ONE ================= */

export const getOneWorkoutValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid workout id"),
];

/* ================= GET ALL ================= */

export const getAllWorkoutValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a number ≥ 1"),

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

  query("status")
    .optional()
    .isIn(["planned", "completed", "skipped"])
    .withMessage("Invalid status filter"),

  query("scheduledDate")
    .optional()
    .isISO8601()
    .withMessage("ScheduledDate filter must be a valid date"),

  query("userId")
    .optional()
    .isMongoId()
    .withMessage("Invalid user id"),
];
