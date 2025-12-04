const mongoose = require("mongoose");

const CensusSchema = new mongoose.Schema({
    name: { type: String, required: true },
    is_vaccinated: { type: Boolean, required: true },
    birthdate: { type: Date, required: true },
    gender: { type: String, enum: ["male", "female", "others"], required: true }
});

module.exports = mongoose.model("Census", CensusSchema);
