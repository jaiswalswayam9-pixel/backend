const express = require("express");
const { getbooks } = require("../controllers/bookcontroller");

const router = express.Router();

router.get("/get", getbooks);

module.exports = router; // ✅ Exporting only the router
