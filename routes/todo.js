const express = require("express");
const router = express.Router();

const {
  getAllTodos,
  saveTodo,
  getTodoById,
  updateTitleTodoById,
  getUserTodos,
  deleteAllTodos,
} = require("../controllers/todo");

const auth = require("../middlewares/auth");

/* -------------------- basic ------------------- */
router.get("/", getAllTodos);

/* -------------------- create ------------------- */
router.post("/", auth, saveTodo);

/* -------------------- lab ------------------- */
router.put("/:id", auth, updateTitleTodoById); 

router.get("/user", auth, getUserTodos);

router.delete("/", auth, deleteAllTodos);

/* -------------------- by id ------------------- */
router.get("/:id", auth, getTodoById);

module.exports = router;