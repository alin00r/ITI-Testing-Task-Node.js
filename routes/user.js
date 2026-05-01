const express = require("express");
const {
  saveUser,
  deleteAllUsers,
  getUserByName,
  getAllUsers,
  getUserById,
  login,
} = require("../controllers/user");

const router = express.Router();

/* -------------------- basic ------------------- */
router.get("/", getAllUsers);

/* -------------------- AUTH ------------------- */
router.post("/", saveUser);      
router.post("/login", login);

/* -------------------- lab ------------------- */
router.get("/search", getUserByName);
router.delete("/", deleteAllUsers);

/* -------------------- get by id ------------------- */
router.get("/:id", getUserById);

module.exports = router;