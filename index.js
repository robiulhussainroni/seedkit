import fs from "fs"; // for reading the JSON file
import dotenv from "dotenv"; // for loading environment variables
// for handling file paths
import { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import mongoose from "mongoose";

// Import Your Mongoose Model
import Testmodel from "./sample/test-model.js";

// Load environment variables from .env file
dotenv.config({ path: `${__dirname}/.env` });

// Replace <password> with your actual password from the .env file
const DB = process.env.DATABASE.replace(
  "<password>",
  // endcodeURIComponent - to ensure special characters in the password are handled correctly
  encodeURIComponent(process.env.DATABASE_PASSWORD),
);

// Connecting to MongoDB using Mongoose
mongoose
  .connect(DB)
  .then(async () => {
    console.log("DB connection successful!");
    // Command line arguments to determine whether to import or delete data
    if (process.argv[2] === "--import") await importData();
    if (process.argv[2] === "--delete") await deleteData();
    if (process.argv[2] !== "--import" && process.argv[2] !== "--delete") {
      console.log(
        "Please provide a valid argument: --import to import data or --delete to delete data.",
      );
      process.exit(1);
    }
  })
  .catch((err) => {
    console.error("DB connection error:", err);
  });

// Read the JSON file containing test data - Use your actual path to the JSON file
const testData = JSON.parse(
  fs.readFileSync(`${__dirname}/sample/data/sample-data.json`, "utf-8"),
);

// Import data into the database
const importData = async () => {
  try {
    await Testmodel.create(testData);
    console.log("Data successfully imported!");
    process.exit(0);
  } catch (err) {
    console.error("Error importing data:", err);
    process.exit(1);
  }
};

// Delete all data from the database
const deleteData = async () => {
  try {
    await Testmodel.deleteMany();
    console.log("Data successfully deleted!");
    process.exit(0);
  } catch (err) {
    console.error("Error deleting data:", err);
    process.exit(1);
  }
};
