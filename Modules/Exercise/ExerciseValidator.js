import { body, param, query } from "express-validator";

/* ================= CREATE ================= */

export const createExerciseValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string"),

  body("muscleGroup")
    .optional()
    .isString()
    .withMessage("Muscle group must be a string"),

  body("sets")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Sets must be a number ≥ 1"),

  body("repetition")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Repetition must be a number ≥ 1"),

  body("weight")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Weight must be a number ≥ 0"),
];

/* ================= UPDATE ================= */

export const updateExerciseValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid exercise id"),

  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string"),

  body("muscleGroup")
    .optional()
    .isString()
    .withMessage("Muscle group must be a string"),

  body("sets")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Sets must be a number ≥ 1"),

  body("repetition")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Repetition must be a number ≥ 1"),

  body("weight")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Weight must be a number ≥ 0"),
];

/* ================= GET ONE ================= */

export const getOneExerciseValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid exercise id"),
];

/* ================= GET ALL ================= */

export const getAllExerciseValidator = [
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

  query("category")
    .optional()
    .isString()
    .withMessage("Category filter must be a string"),

  query("muscleGroup")
    .optional()
    .isString()
    .withMessage("MuscleGroup filter must be a string"),

  query("minWeight")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("minWeight must be ≥ 0"),

  query("maxWeight")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("maxWeight must be ≥ 0"),
];
