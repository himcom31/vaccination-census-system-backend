const express = require('express');
const router = express.Router();
const Census = require("../models/Record");

router.get('/number-gender-others', async (req, res) => {
  try {

    const pipeline = [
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

      {
        $match: {
          gender: "others",
          birthdateConverted: { $ne: null }
        }
      },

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

      {
        $group: {
          _id: "$age",
          number_others: { $sum: 1 }
        }
      },

      { $sort: { _id: 1 } }
    ];

    // ✔ FIX: Use Census instead of Record
    const result = await Census.aggregate(pipeline);

    return res.status(200).json({
      status: "success",
      data: result
    });

  } catch (err) {
    console.error("Error retrieving census records (number-gender-others):", err);
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
});

module.exports = router;
