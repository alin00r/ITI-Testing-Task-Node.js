const todosModel = require("../models/todo");
const APIError = require("../utilities/errors");

const getAllTodos = async (_req, res, _next) => {
  const todos = await todosModel.find();
  res.status(200).json({ data: todos });
};

const saveTodo = async (req, res, _next) => {
  const { title } = req.body;

  const newTodo = await todosModel.create({
    title,
    userId: req.id,
  });

  res.status(201).json({ data: newTodo });
};

const getTodoById = async (req, res, _next) => {
  const { id } = req.params;

  const todo = await todosModel.findById(id);

  if (!todo) {
    throw new APIError(404, "there is no todo with this id");
  }

  res.status(200).json({ data: todo });
};

const updateTitleTodoById = async (req, res, _next) => {
  const { title } = req.body;
  const { id } = req.params;

  if (!id || !title) {
    throw new APIError(400, "must provide title and id");
  }

  const updatedTodo = await todosModel.findByIdAndUpdate(
    id,
    { title },
    { new: true },
  );

  res.status(200).json({ data: updatedTodo });
};

const getUserTodos = async (req, res, _next) => {
  const todos = await todosModel.find({ userId: req.id });

  res.status(200).json({ data: todos });
};

const deleteAllTodos = async (_req, res, _next) => {
  await todosModel.deleteMany();
  res.status(200).json({ message: "todos have been deleted successfully" });
};

module.exports = {
  getAllTodos,
  saveTodo,
  getTodoById,
  updateTitleTodoById,
  deleteAllTodos,
  getUserTodos,
};
