const express = require("express");
const flightProxy = require("../proxies/flightProxy");

const router = express.Router();

// 🔥 Route to Flight Service
router.use("/api", flightProxy);

module.exports = router;