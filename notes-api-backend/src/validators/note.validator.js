import { body } from "express-validator";

export const createNoteValidator = [
    body("title")
        .trim()
        .notEmpty().withMessage("Title is required")
        .isLength({min: 3}).withMessage("Title must be at least 3 characters long"),
    body("content")
        .trim()
        .notEmpty().withMessage("Content is required")
        .isLength({min: 10}).withMessage("Content must be at least 10 characters long")
]