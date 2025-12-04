const express = require('express');
const router = express.Router();
const connectDB = require("../database");
const Census = require("../models/Record");

// GET /number-gender-male
router.get('/number-gender-male', async (req, res) => {
  try {
    await connectDB();

    const result = await Census.aggregate([
      {
        $match: { gender: "male" }
      },
      {
        $project: {
          birthdate: { $toDate: "$birthdate" },   // <-- FIX
          gender: 1
        }
      },
      {
        $project: {
          age: {
            $dateDiff: {
              startDate: "$birthdate",             // <-- Now a real Date
              endDate: new Date(),
              unit: "year"
            }
          },
          gender: 1
        }
      },
      {
        $group: {
          _id: "$age",
          number_male: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      },
      {
        $project: {
          _id: 0,
          age: "$_id",
          number_male: 1
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: result
    });

  } catch (error) {
    console.error("Error retrieving census records:", error);
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});


module.exports = router;
