const express = require("express");
const router = express.Router();
const daftarController = require("../controllers/daftarController");

router.get("/", daftarController.getAll);
router.post("/", daftarController.create);

module.exports = router;
