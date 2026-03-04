const express = require("express");
const router = express.Router();
const CareerRole = require("../models/CareerRole");

router.get("/careers", async (req, res) => {
  const careers = await CareerRole.find();
  res.json(careers);
});

module.exports = router;