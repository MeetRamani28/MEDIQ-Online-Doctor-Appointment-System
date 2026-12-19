require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/database-connection");
const seedDemoUsers = require("./seedDemoUsers");

async function main() {
  await connectDB();
  await seedDemoUsers();
  await mongoose.disconnect();
  console.log("Seeding complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
