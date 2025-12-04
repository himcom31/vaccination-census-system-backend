const express = require('express');
const router = express.Router();
const Census = require("../models/Record");


router.get('/number-not-vaccinated', async (req, res) => {
  try {
    const result = await Census.aggregate([

      // Convert birthdate → real date (null if invalid)
      {
        $addFields: {
          birthdateConverted: {
            $dateFromString: {
              dateString: { $toString: "$birthdate" },
              onError: null,
              onNull: null
            }
          }
        }
      },

      // Match only NOT vaccinated + valid birthdate
      {
        $match: {
          is_vaccinated: false,
          birthdateConverted: { $ne: null }
        }
      },

      // Calculate age safely
      {
        $project: {
          age: {
            $floor: {
              $divide: [
                { $subtract: ["$$NOW", "$birthdateConverted"] },
                365 * 24 * 60 * 60 * 1000
              ]
            }
          }
        }
      },

      // Group by age
      {
        $group: {
          _id: "$age",
          number_not_vaccinated: { $sum: 1 }
        }
      },

      // Sort by age ascending
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: result
    });

  } catch (error) {
    console.error("ERROR at /number-not-vaccinated:", error);
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
