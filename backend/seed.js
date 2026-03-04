const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

const connectDB = require("./config/db");
const CareerRole = require("./models/CareerRole");

dotenv.config();

connectDB();

const importData = async () => {
  try {

    const data = JSON.parse(
      fs.readFileSync(path.join(__dirname, "data", "improved_careers_dataset_with_required_skills.json"), "utf-8")
    );

    await CareerRole.deleteMany();

    await CareerRole.insertMany(data);

    console.log("Data Imported!");
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();