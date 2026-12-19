const Specialization = require("../model/specialization-model");
const User = require("../model/user-model");
const { hashPass } = require("./encryptPass");

const SPECIALIZATION_CATALOG = [
  {
    name: "Cardiology",
    description: "Heart health, lipid panels, hypertension, ECG, and preventive cardiovascular care.",
  },
  {
    name: "Endocrinology",
    description: "Thyroid disorders (TSH/T3/T4), diabetes (HbA1c/glucose), and metabolic hormones.",
  },
  {
    name: "Pulmonology",
    description: "Lung function, chest X-ray correlation, asthma, and respiratory medicine.",
  },
  {
    name: "Neurology",
    description: "Brain & spine MRI interpretation, migraines, neuropathy, and neurological care.",
  },
  {
    name: "Nephrology",
    description: "Kidney function (creatinine, eGFR, BUN), electrolyte balance, and renal health.",
  },
  {
    name: "Gastroenterology",
    description: "Liver enzymes (ALT, AST, bilirubin), digestive health, and hepatology.",
  },
  {
    name: "Hematology",
    description: "Complete blood count (CBC), anemia, hemoglobin, ferritin, and platelet disorders.",
  },
  {
    name: "Orthopedics",
    description: "Bone, joint, fracture imaging (X-ray/MRI), and musculoskeletal rehabilitation.",
  },
  {
    name: "Dermatology",
    description: "Clinical dermatology, autoimmune skin markers, and allergy consultations.",
  },
  {
    name: "General Medicine",
    description: "Comprehensive primary care, annual preventive labs, and multi-system follow-up.",
  },
];

const DUMMY_DOCTORS = [
  // Cardiology
  {
    fullName: "Sarah Jenkins",
    email: "doctor@mediq.care",
    gender: "FEMALE",
    age: 38,
    specializationName: "Cardiology",
    degree: "MBBS, MD, DM Cardiology",
    experience: 12,
    consultationFee: 800,
    description: "Senior Cardiologist specializing in preventive lipid management and cardiac risk.",
    hospitalAddress: "MEDIQ Heart Institute, Wing A-402, Ahmedabad",
    licenseNumber: "MD-9988-77",
    maxAppointmentsPerDay: 15,
  },
  {
    fullName: "Aarav Mehta",
    email: "aarav.cardio@mediq.care",
    gender: "MALE",
    age: 44,
    specializationName: "Cardiology",
    degree: "MBBS, MD, FACC",
    experience: 16,
    consultationFee: 1100,
    description: "Interventional cardiologist focused on hypertension, LDL control, and ECG evaluation.",
    hospitalAddress: "Apollo Care Heart Pavilion, Floor 3, Surat",
    licenseNumber: "GMC-41022",
    maxAppointmentsPerDay: 12,
  },
  // Endocrinology
  {
    fullName: "Priya Deshmukh",
    email: "priya.endo@mediq.care",
    gender: "FEMALE",
    age: 39,
    specializationName: "Endocrinology",
    degree: "MBBS, MD, DM Endocrinology",
    experience: 11,
    consultationFee: 900,
    description: "Diabetes, HbA1c optimization, and thyroid disorder specialist.",
    hospitalAddress: "EndoCare Endocrine & Metabolic Clinic, Vadodara",
    licenseNumber: "GMC-52109",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Rohan Kulkarni",
    email: "rohan.endo@mediq.care",
    gender: "MALE",
    age: 46,
    specializationName: "Endocrinology",
    degree: "MBBS, MD Internal Medicine, FACE",
    experience: 18,
    consultationFee: 1000,
    description: "Consultant endocrinologist treating insulin resistance, PCOS, and thyroid nodules.",
    hospitalAddress: "Metro Metabolic Center, Suite 210, Ahmedabad",
    licenseNumber: "GMC-33817",
    maxAppointmentsPerDay: 12,
  },
  // Pulmonology
  {
    fullName: "Ananya Nair",
    email: "ananya.pulmo@mediq.care",
    gender: "FEMALE",
    age: 41,
    specializationName: "Pulmonology",
    degree: "MBBS, MD Pulmonary Medicine",
    experience: 13,
    consultationFee: 850,
    description: "Chest X-ray & respiratory specialist managing asthma, COPD, and post-viral recovery.",
    hospitalAddress: "BreatheWell Lung & Chest Clinic, Pune",
    licenseNumber: "MMC-61204",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Kabir Patel",
    email: "kabir.pulmo@mediq.care",
    gender: "MALE",
    age: 37,
    specializationName: "Pulmonology",
    degree: "MBBS, DNB Respiratory Medicine",
    experience: 10,
    consultationFee: 750,
    description: "Pulmonologist focusing on thoracic imaging correlation and sleep apnea.",
    hospitalAddress: "MEDIQ Chest Care Tower, Room 118, Ahmedabad",
    licenseNumber: "GMC-74521",
    maxAppointmentsPerDay: 12,
  },
  // Neurology
  {
    fullName: "Vikramaditya Rao",
    email: "vikram.neuro@mediq.care",
    gender: "MALE",
    age: 49,
    specializationName: "Neurology",
    degree: "MBBS, MD, DM Neurology",
    experience: 20,
    consultationFee: 1200,
    description: "Senior Neurologist reviewing brain/spine MRI scans, migraines, and stroke prevention.",
    hospitalAddress: "NeuroVista Institute, Tower B, Mumbai",
    licenseNumber: "MMC-29018",
    maxAppointmentsPerDay: 10,
  },
  {
    fullName: "Meera Iyer",
    email: "meera.neuro@mediq.care",
    gender: "FEMALE",
    age: 36,
    specializationName: "Neurology",
    degree: "MBBS, DM Neurology",
    experience: 9,
    consultationFee: 950,
    description: "Specialist in peripheral neuropathy, vitamin-linked nerve issues, and epilepsy.",
    hospitalAddress: "CuraBrain Specialty Clinic, Bengaluru",
    licenseNumber: "KMC-88412",
    maxAppointmentsPerDay: 12,
  },
  // Nephrology
  {
    fullName: "Siddharth Joshi",
    email: "siddharth.nephro@mediq.care",
    gender: "MALE",
    age: 43,
    specializationName: "Nephrology",
    degree: "MBBS, MD, DM Nephrology",
    experience: 15,
    consultationFee: 950,
    description: "Renal physician focused on eGFR, creatinine trends, and electrolyte disorders.",
    hospitalAddress: "RenalCare Kidney Center, Floor 2, Ahmedabad",
    licenseNumber: "GMC-49823",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Kavita Shah",
    email: "kavita.nephro@mediq.care",
    gender: "FEMALE",
    age: 40,
    specializationName: "Nephrology",
    degree: "MBBS, DNB Nephrology",
    experience: 12,
    consultationFee: 850,
    description: "Consultant nephrologist treating diabetic kidney preservation and hypertension.",
    hospitalAddress: "City Kidney & Dialysis Unit, Rajkot",
    licenseNumber: "GMC-58910",
    maxAppointmentsPerDay: 12,
  },
  // Gastroenterology
  {
    fullName: "Devansh Verma",
    email: "devansh.gastro@mediq.care",
    gender: "MALE",
    age: 42,
    specializationName: "Gastroenterology",
    degree: "MBBS, MD, DM Gastroenterology",
    experience: 14,
    consultationFee: 900,
    description: "Hepatologist & gastroenterologist managing fatty liver, ALT/AST elevation, and gut health.",
    hospitalAddress: "Digestive Wellness Institute, Jaipur",
    licenseNumber: "RMC-44102",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Nisha Trivedi",
    email: "nisha.gastro@mediq.care",
    gender: "FEMALE",
    age: 38,
    specializationName: "Gastroenterology",
    degree: "MBBS, MD Medicine, DM Hepatology",
    experience: 11,
    consultationFee: 850,
    description: "Specialist in liver panel diagnostics, bilirubin evaluation, and celiac nutrition.",
    hospitalAddress: "MEDIQ Gastro Pavilion, Suite 305, Ahmedabad",
    licenseNumber: "GMC-63218",
    maxAppointmentsPerDay: 12,
  },
  // Hematology
  {
    fullName: "Arjun Sengupta",
    email: "arjun.hema@mediq.care",
    gender: "MALE",
    age: 45,
    specializationName: "Hematology",
    degree: "MBBS, MD Pathology, DM Clinical Hematology",
    experience: 16,
    consultationFee: 950,
    description: "Clinical hematologist diagnosing anemia, hemoglobin drops, and platelet abnormalities.",
    hospitalAddress: "HemaLife Blood & Marrow Clinic, Kolkata",
    licenseNumber: "WBMC-31904",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Sneha Bansal",
    email: "sneha.hema@mediq.care",
    gender: "FEMALE",
    age: 35,
    specializationName: "Hematology",
    degree: "MBBS, MD, Fellowship Hematology",
    experience: 8,
    consultationFee: 750,
    description: "Specialist in iron/B12 deficiency workups, CBC differentials, and coagulation profiles.",
    hospitalAddress: "Clarity Hematology Suite, Delhi NCR",
    licenseNumber: "DMC-77215",
    maxAppointmentsPerDay: 15,
  },
  // Orthopedics
  {
    fullName: "Harshvardhan Gohil",
    email: "harsh.ortho@mediq.care",
    gender: "MALE",
    age: 44,
    specializationName: "Orthopedics",
    degree: "MBBS, MS Orthopedics",
    experience: 15,
    consultationFee: 850,
    description: "Orthopedic & spine surgeon reviewing musculoskeletal X-ray and joint MRI findings.",
    hospitalAddress: "MotionSpine Ortho Center, Vadodara",
    licenseNumber: "GMC-40219",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Rituja Pawar",
    email: "rituja.ortho@mediq.care",
    gender: "FEMALE",
    age: 37,
    specializationName: "Orthopedics",
    degree: "MBBS, DNB Orthopedics & Sports Med",
    experience: 10,
    consultationFee: 800,
    description: "Sports injury, Vitamin D bone health, and knee MRI rehabilitation consultant.",
    hospitalAddress: "ActiveJoint Specialty Clinic, Pune",
    licenseNumber: "MMC-68124",
    maxAppointmentsPerDay: 14,
  },
  // Dermatology
  {
    fullName: "Zoya Khan",
    email: "zoya.derm@mediq.care",
    gender: "FEMALE",
    age: 34,
    specializationName: "Dermatology",
    degree: "MBBS, MD Dermatology",
    experience: 8,
    consultationFee: 700,
    description: "Clinical dermatologist managing nutrient-linked hair/skin conditions and allergies.",
    hospitalAddress: "AuraSkin Clinical Studio, Mumbai",
    licenseNumber: "MMC-79302",
    maxAppointmentsPerDay: 16,
  },
  {
    fullName: "Manan Desai",
    email: "manan.derm@mediq.care",
    gender: "MALE",
    age: 39,
    specializationName: "Dermatology",
    degree: "MBBS, DDVL, MD Dermatology",
    experience: 12,
    consultationFee: 750,
    description: "Specialist in autoimmune skin markers, eczema, and clinical dermatopathology.",
    hospitalAddress: "MEDIQ Skin & Allergy Wing, Surat",
    licenseNumber: "GMC-55409",
    maxAppointmentsPerDay: 14,
  },
  // General Medicine
  {
    fullName: "Neeraj Kapoor",
    email: "neeraj.gp@mediq.care",
    gender: "MALE",
    age: 47,
    specializationName: "General Medicine",
    degree: "MBBS, MD Internal Medicine",
    experience: 19,
    consultationFee: 600,
    description: "Senior Primary Care & Internal Medicine physician for comprehensive lab reviews.",
    hospitalAddress: "MEDIQ Primary Care Hub, Suite 101, Ahmedabad",
    licenseNumber: "GMC-28411",
    maxAppointmentsPerDay: 20,
  },
  {
    fullName: "Aditi Chauhan",
    email: "aditi.gp@mediq.care",
    gender: "FEMALE",
    age: 36,
    specializationName: "General Medicine",
    degree: "MBBS, DNB Family Medicine",
    experience: 10,
    consultationFee: 550,
    description: "Preventive physician guiding annual blood work, metabolic wellness, and referrals.",
    hospitalAddress: "CareFirst Family Clinic, Gandhinagar",
    licenseNumber: "GMC-66742",
    maxAppointmentsPerDay: 18,
  },
];

/**
 * Idempotently seeds demo Patient, Admin, all clinical Specializations, and Doctors.
 */
async function seedDemoUsers() {
  try {
    const defaultPasswordHash = await hashPass("Password123!");

    // 1. Seed Patient & Admin demo accounts
    const baseAccounts = [
      {
        fullName: "Demo Patient",
        email: "patient@mediq.care",
        role: "PATIENT",
        gender: "MALE",
        age: 30,
        dob: new Date("1994-05-15"),
      },
      {
        fullName: "System Administrator",
        email: "admin@mediq.care",
        role: "ADMIN",
        gender: "MALE",
        age: 40,
        dob: new Date("1984-01-10"),
      },
    ];

    for (const acc of baseAccounts) {
      const existing = await User.findOne({ email: acc.email });
      if (!existing) {
        await User.create({
          ...acc,
          password: defaultPasswordHash,
        });
        console.log(`[Demo Seed] Created account: ${acc.email} (${acc.role})`);
      }
    }

    // 2. Seed all Specializations and keep lookup map
    const specMap = new Map();
    for (const specData of SPECIALIZATION_CATALOG) {
      let spec = await Specialization.findOne({ name: specData.name });
      if (!spec) {
        spec = await Specialization.create({
          name: specData.name,
          description: specData.description,
          isActive: true,
        });
        console.log(`[Demo Seed] Created specialization: ${specData.name}`);
      }
      specMap.set(specData.name, spec._id);
    }

    // 3. Seed Doctors across all specializations (linking doctor@mediq.care if unlinked)
    for (const doc of DUMMY_DOCTORS) {
      const specId = specMap.get(doc.specializationName);
      const existing = await User.findOne({ email: doc.email });
      if (!existing) {
        await User.create({
          fullName: doc.fullName,
          email: doc.email,
          password: defaultPasswordHash,
          role: "DOCTOR",
          gender: doc.gender,
          age: doc.age,
          dob: new Date("1985-06-15"),
          doctorProfile: {
            degree: doc.degree,
            experience: doc.experience,
            consultationFee: doc.consultationFee,
            description: doc.description,
            hospitalAddress: doc.hospitalAddress,
            licenseNumber: doc.licenseNumber,
            specialization: specId,
            isVerified: true,
            available: true,
            maxAppointmentsPerDay: doc.maxAppointmentsPerDay,
            isActive: true,
          },
        });
        console.log(`[Demo Seed] Created doctor: ${doc.fullName} (${doc.specializationName})`);
      } else if (existing.role === "DOCTOR") {
        let changed = false;
        const cleanedName = (existing.fullName || "").replace(/^dr\.?\s*/i, "").trim();
        if (cleanedName && cleanedName !== existing.fullName) {
          existing.fullName = cleanedName;
          changed = true;
        }
        if (existing.doctorProfile && !existing.doctorProfile.specialization && specId) {
          existing.doctorProfile.specialization = specId;
          existing.doctorProfile.isVerified = true;
          existing.doctorProfile.isActive = true;
          changed = true;
        }
        if (changed) {
          await existing.save();
          console.log(`[Demo Seed] Cleaned doctor record ${existing.email}`);
        }
      }
    }
  } catch (err) {
    console.error("[Demo Seed] Seed check failed:", err.message);
  }
}

module.exports = seedDemoUsers;
