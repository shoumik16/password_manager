const express = require("express");

const router = express.Router();

const {
  getVault,
  saveVault
} = require("../controllers/vaultController");

const authMiddleware = require("../middleware/auth");
console.log("Vault routes loaded successfully.");

router.get("/", authMiddleware, getVault);

router.put("/", authMiddleware, saveVault);

module.exports = router;
