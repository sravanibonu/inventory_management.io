const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controllers/dashboardController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/", asyncHandler(getDashboard));

module.exports = router;