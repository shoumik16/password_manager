const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/auth");
const adminOnly = require("../middleware/admin");

const {
  getDashboard,
  getAllUsers,
  deleteUser
} = require("../controllers/adminController");

router.use(authenticate, adminOnly);

router.get("/dashboard", getDashboard);

router.get("/users", getAllUsers);

router.delete("/users/:id", deleteUser);

module.exports = router;