const express = require('express');
const router = express.Router();
const connectDB = require("../database");
const Census = require("../models/Record");

// GET /records

router.get('/records', async (req, res) => {
  try {
    await connectDB();
const pipeline = [
  {
    $addFields: {
      birthdateConverted: {
        $toDate: "$birthdate"
      }
    }
  },
  {
    $addFields: {
      age: {
        $cond: [
          { $ne: ["$birthdateConverted", null] },
          {
            $dateDiff: {
              startDate: "$birthdateConverted",
              endDate: "$$NOW",
              unit: "year"
            }
          },
          null
        ]
      }
    }
  },
  {
    $project: {
      name: 1,
      is_vaccinated: 1,
      gender: 1,
      birthdate: 1,
      age: 1
    }
  },
  { $sort: { birthdate: -1 } }
];


    const censusRecords = await Census.aggregate(pipeline);
    res.status(200).json({ status: 'success', data: censusRecords });

  } catch (error) {
    console.error('Error retrieving census records:', error);
    res.status(500).json({ status: 'error', message: 'Failed to fetch census records' });
  }
});


module.exports = router;
