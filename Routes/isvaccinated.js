const express = require('express');
const router = express.Router();
const connectDB = require("../database");
const Census = require("../models/Record");

// GET /isvaccinated
router.get('/isvaccinated', async (req, res) => {
  try {
    await connectDB(); // Ensure MongoDB connection

    // Fetch only is_vaccinated field
    const censusRecords = await Census.find({}, { is_vaccinated: 1, _id: 0 });

    res.status(200).json({
      status: 'success',
      data: censusRecords
    });

  } catch (error) {
    console.error('Error retrieving census records:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch census records'
    });
  }
});

module.exports = router;
