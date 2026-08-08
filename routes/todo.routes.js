import express from "express";

import {
  createTodo,
  getTodos,
  getTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controllers.js";

const router = express.Router();


// CREATE
router.post("/", createTodo);


// GET ALL
router.get("/", getTodos);


// GET SINGLE
router.get("/:id", getTodo);


// UPDATE
router.put("/:id", updateTodo);


// DELETE
router.delete("/:id", deleteTodo);


export default router;