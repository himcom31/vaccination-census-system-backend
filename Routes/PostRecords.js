const express = require('express');
const router = express.Router();
const Record = require('../models/Record');

router.post('/records', async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const record = await Record.create({
      name: req.body.name,
      is_vaccinated: req.body.is_vaccinated,
      birthdate: new Date(req.body.birthdate),
      gender: req.body.gender
    });

    res.status(200).json({
      status: "success",
      data: record
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Failed" });
  }
});

module.exports = router;
