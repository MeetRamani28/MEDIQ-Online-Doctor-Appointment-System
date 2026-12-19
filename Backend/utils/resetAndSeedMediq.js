require("dotenv").config();
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("../model/user-model");
const Appointment = require("../model/appointment-model");
const AppointmentMedicalRecord = require("../model/appointment-medical-record-model");
const Contact = require("../model/contact-model");
const Specialization = require("../model/specialization-model");
const seedDemoUsers = require("./seedDemoUsers");

const PRESERVED_ADMIN_EMAIL = "mediqadmin@gmail.com";

async function runReset() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in Backend/.env");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB.");

  const admin = await User.findOne({ email: PRESERVED_ADMIN_EMAIL, role: "ADMIN" });
  if (!admin) {
    throw new Error(`Preserved admin account ${PRESERVED_ADMIN_EMAIL} not found! Aborting reset.`);
  }
  console.log(`Verified preserved admin: ${admin.fullName} <${admin.email}> (${admin._id})`);

  const delAppt = await Appointment.deleteMany({});
  const delRec = await AppointmentMedicalRecord.deleteMany({});
  const delContact = await Contact.deleteMany({});
  const delUsers = await User.deleteMany({ email: { $ne: PRESERVED_ADMIN_EMAIL } });

  console.log(
    `Cleaned DB -> deleted users: ${delUsers.deletedCount}, appointments: ${delAppt.deletedCount}, records: ${delRec.deletedCount}, contacts: ${delContact.deletedCount}`
  );

  await seedDemoUsers();

  const totalSpecs = await Specialization.countDocuments();
  const totalAdmins = await User.countDocuments({ role: "ADMIN" });
  const totalDoctors = await User.countDocuments({ role: "DOCTOR" });
  const totalPatients = await User.countDocuments({ role: "PATIENT" });
  const sampleDoc = await User.findOne({ email: "aarav.cardio@mediq.care" }).select("+password");
  const pwOk = sampleDoc ? await bcrypt.compare("doctor@123", sampleDoc.password) : false;
  const imgSize = sampleDoc?.doctorProfile?.profileImage?.length || 0;

  console.log(
    JSON.stringify(
      {
        preservedAdmin: admin.email,
        totalSpecs,
        totalAdmins,
        totalDoctors,
        totalPatients,
        sampleDoctorPasswordValid: pwOk,
        sampleDoctorImageBytes: imgSize,
      },
      null,
      2
    )
  );
  process.exit(0);
}

runReset().catch((err) => {
  console.error("Reset failed:", err);
  process.exit(1);
});
