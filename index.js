const express = require("express");
const app = express();
const dotenv = require('dotenv');
const mongoose = require("mongoose");
const cors = require('cors');

app.use(express.json());
app.use(cors());

//dotenv.config({ path: './config.env' });

// ===============================
// 🔥 CONNECT MONGODB
// ===============================
const MONGO_URI = "mongodb+srv://Himanshu9771:Himanshu1234@cluster0.o7f64zm.mongodb.net/?appName=Cluster0"
//"mongodb://localhost:27017/censusDB"; // database name added

mongoose.connect(MONGO_URI) // remove options
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// ===============================
// 🔥 LOAD ROUTES
// ===============================
const recordsRoutes = require('./Routes/GetRecords');
const isvaccinatedRoutes = require('./Routes/isvaccinated');
const isvaccinated = require('./Routes/number-vaccinated');
const numberNotVaccinated = require('./Routes/number-not-vaccinated');
const numberGenderMale = require('./Routes/number-gender-male');
const numberGenderFemale = require('./Routes/number-gender-female');
const postRecordsRoute = require('./Routes/PostRecords');
const numberGenderOthers = require('./Routes/number-gender-others');
app.use(recordsRoutes);
app.use(isvaccinatedRoutes);
app.use(isvaccinated);
app.use(numberNotVaccinated);
app.use(numberGenderMale);
app.use(numberGenderFemale);
app.use(postRecordsRoute);
app.use(numberGenderOthers);

app.get("/", (req, res) => {
  res.send("Vaccination Census Backend is running 🚀");
});

// ===============================
// 🔥 START SERVER
// ===============================
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
