const express = require('express');
const router = express.Router();
const Record = require('../models/Record');

router.get('/number-vaccinated', async (req, res) => {
  try {
    const numberVaccinated = await Record.aggregate([
      {
        $addFields: {
          birthdateConverted: {
            $convert: {
              input: "$birthdate",
              to: "date",
              onError: null,
              onNull: null
            }
          }
        }
      },
      {
        $match: {
          is_vaccinated: true,
          birthdateConverted: { $ne: null }  // remove bad values
        }
      },
      {
        $project: {
          age: {
            $dateDiff: {
              startDate: "$birthdateConverted",
              endDate: "$$NOW",
              unit: "year"
            }
          }
        }
      },
      {
        $group: {
          _id: "$age",
          number_vaccinated: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: numberVaccinated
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
