const fs = require("fs");
const path = require("path");
const Specialization = require("../model/specialization-model");
const User = require("../model/user-model");
const { hashPass } = require("./encryptPass");

const AVATARS_DIR = path.join(__dirname, "avatars");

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
  {
    name: "Pediatrics",
    description: "Child growth, adolescent metabolic panels, immunizations, and pediatric care.",
  },
  {
    name: "Psychiatry",
    description: "Mental health, stress-linked sleep disorders, anxiety, and neuropsychiatric evaluation.",
  },
  {
    name: "Gynecology",
    description: "Women's reproductive health, PCOS hormonal panels, thyroid, and prenatal care.",
  },
  {
    name: "Ophthalmology",
    description: "Retinal evaluation, diabetic retinopathy screening, glaucoma, and vision medicine.",
  },
  {
    name: "Otolaryngology",
    description: "Ear, nose, throat, sinus CT/X-ray evaluation, vertigo, and voice medicine.",
  },
];

// 3 doctors per specialization (45 total). Every doctor uses password: "doctor@123".
const DUMMY_DOCTORS = [
  // Cardiology (3)
  {
    fullName: "Sarah Jenkins",
    email: "sarah.cardio@mediq.care",
    gender: "FEMALE",
    age: 38,
    specializationName: "Cardiology",
    degree: "MBBS, MD, DM Cardiology",
    experience: 12,
    consultationFee: 900,
    description: "Senior cardiologist specializing in preventive lipid management, blood pressure, and cardiac risk.",
    hospitalAddress: "MEDIQ Heart Institute, Wing A-402, Ahmedabad",
    licenseNumber: "MED-CAR-101",
    maxAppointmentsPerDay: 14,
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
    licenseNumber: "MED-CAR-102",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Rhea Sengupta",
    email: "rhea.cardio@mediq.care",
    gender: "FEMALE",
    age: 41,
    specializationName: "Cardiology",
    degree: "MBBS, DNB Cardiology",
    experience: 14,
    consultationFee: 950,
    description: "Echocardiography & metabolic cardiology consultant guiding arrhythmia and triglyceride management.",
    hospitalAddress: "PulseCare Cardiac Center, Vadodara",
    licenseNumber: "MED-CAR-103",
    maxAppointmentsPerDay: 12,
  },

  // Endocrinology (3)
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
    licenseNumber: "MED-END-201",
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
    consultationFee: 1050,
    description: "Consultant endocrinologist treating insulin resistance, PCOS, and thyroid nodules.",
    hospitalAddress: "Metro Metabolic Center, Suite 210, Ahmedabad",
    licenseNumber: "MED-END-202",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Tara Krishnan",
    email: "tara.endo@mediq.care",
    gender: "FEMALE",
    age: 36,
    specializationName: "Endocrinology",
    degree: "MBBS, DM Endocrinology",
    experience: 9,
    consultationFee: 850,
    description: "Specialist in gestational diabetes, adrenal panels, and vitamin D bone metabolism.",
    hospitalAddress: "Harmony Hormone Wellness, Surat",
    licenseNumber: "MED-END-203",
    maxAppointmentsPerDay: 14,
  },

  // Pulmonology (3)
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
    licenseNumber: "MED-PUL-301",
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
    licenseNumber: "MED-PUL-302",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Ishan Malhotra",
    email: "ishan.pulmo@mediq.care",
    gender: "MALE",
    age: 45,
    specializationName: "Pulmonology",
    degree: "MBBS, MD, FCCP",
    experience: 17,
    consultationFee: 950,
    description: "Interventional pulmonologist reviewing interstitial lung changes and chronic cough.",
    hospitalAddress: "AeroMed Pulmonary Institute, Mumbai",
    licenseNumber: "MED-PUL-303",
    maxAppointmentsPerDay: 12,
  },

  // Neurology (3)
  {
    fullName: "Vikramaditya Rao",
    email: "vikram.neuro@mediq.care",
    gender: "MALE",
    age: 49,
    specializationName: "Neurology",
    degree: "MBBS, MD, DM Neurology",
    experience: 20,
    consultationFee: 1200,
    description: "Senior neurologist reviewing brain/spine MRI scans, migraines, and stroke prevention.",
    hospitalAddress: "NeuroVista Institute, Tower B, Mumbai",
    licenseNumber: "MED-NEU-401",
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
    licenseNumber: "MED-NEU-402",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Kunal Vyas",
    email: "kunal.neuro@mediq.care",
    gender: "MALE",
    age: 42,
    specializationName: "Neurology",
    degree: "MBBS, DNB Neurology",
    experience: 14,
    consultationFee: 1000,
    description: "Neuro-imaging and movement disorder consultant focusing on vertigo and nerve conduction.",
    hospitalAddress: "Synapse Neuro Hub, Suite 408, Ahmedabad",
    licenseNumber: "MED-NEU-403",
    maxAppointmentsPerDay: 12,
  },

  // Nephrology (3)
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
    licenseNumber: "MED-NEP-501",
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
    licenseNumber: "MED-NEP-502",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Pranav Nambiar",
    email: "pranav.nephro@mediq.care",
    gender: "MALE",
    age: 38,
    specializationName: "Nephrology",
    degree: "MBBS, MD, DM Renal Medicine",
    experience: 11,
    consultationFee: 900,
    description: "Specialist in proteinuria, uric acid metabolism, and stone prevention.",
    hospitalAddress: "ClearFilter Renal Clinic, Kochi",
    licenseNumber: "MED-NEP-503",
    maxAppointmentsPerDay: 14,
  },

  // Gastroenterology (3)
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
    licenseNumber: "MED-GAS-601",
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
    licenseNumber: "MED-GAS-602",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Samarth Bhatia",
    email: "samarth.gastro@mediq.care",
    gender: "MALE",
    age: 44,
    specializationName: "Gastroenterology",
    degree: "MBBS, DNB Gastroenterology",
    experience: 15,
    consultationFee: 950,
    description: "Advanced GI endoscopy & pancreatic enzyme specialist managing IBD and reflux.",
    hospitalAddress: "VitalGut Center, Floor 4, Pune",
    licenseNumber: "MED-GAS-603",
    maxAppointmentsPerDay: 12,
  },

  // Hematology (3)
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
    licenseNumber: "MED-HEM-701",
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
    licenseNumber: "MED-HEM-702",
    maxAppointmentsPerDay: 15,
  },
  {
    fullName: "Varun Chatterjee",
    email: "varun.hema@mediq.care",
    gender: "MALE",
    age: 41,
    specializationName: "Hematology",
    degree: "MBBS, MD Internal Medicine, DM Hematology",
    experience: 13,
    consultationFee: 900,
    description: "Specialist in ferritin metabolism, thalassemia trait counseling, and WBC disorders.",
    hospitalAddress: "MEDIQ Blood Sciences Wing, Ahmedabad",
    licenseNumber: "MED-HEM-703",
    maxAppointmentsPerDay: 12,
  },

  // Orthopedics (3)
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
    licenseNumber: "MED-ORT-801",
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
    licenseNumber: "MED-ORT-802",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Nikunj Solanki",
    email: "nikunj.ortho@mediq.care",
    gender: "MALE",
    age: 39,
    specializationName: "Orthopedics",
    degree: "MBBS, MS Ortho, Fellowship Spine",
    experience: 12,
    consultationFee: 900,
    description: "Spine & trauma specialist evaluating disc herniation MRIs and fracture healing.",
    hospitalAddress: "MEDIQ Bone & Joint Pavilion, Surat",
    licenseNumber: "MED-ORT-803",
    maxAppointmentsPerDay: 14,
  },

  // Dermatology (3)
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
    licenseNumber: "MED-DER-901",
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
    licenseNumber: "MED-DER-902",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Nandini Rao",
    email: "nandini.derm@mediq.care",
    gender: "FEMALE",
    age: 37,
    specializationName: "Dermatology",
    degree: "MBBS, MD Skin & VD",
    experience: 10,
    consultationFee: 750,
    description: "Consultant dermatologist treating psoriasis, urticaria, and hormonal acne.",
    hospitalAddress: "DermaCore Clinic, Bengaluru",
    licenseNumber: "MED-DER-903",
    maxAppointmentsPerDay: 16,
  },

  // General Medicine (3)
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
    licenseNumber: "MED-GEN-1001",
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
    licenseNumber: "MED-GEN-1002",
    maxAppointmentsPerDay: 18,
  },
  {
    fullName: "Vivek Upadhyay",
    email: "vivek.gp@mediq.care",
    gender: "MALE",
    age: 40,
    specializationName: "General Medicine",
    degree: "MBBS, MD General Medicine",
    experience: 13,
    consultationFee: 650,
    description: "Internal medicine specialist coordinating fever panels, infection markers, and chronic care.",
    hospitalAddress: "Civic Health Pavilion, Vadodara",
    licenseNumber: "MED-GEN-1003",
    maxAppointmentsPerDay: 18,
  },

  // Pediatrics (3)
  {
    fullName: "Neha Parekh",
    email: "neha.peds@mediq.care",
    gender: "FEMALE",
    age: 38,
    specializationName: "Pediatrics",
    degree: "MBBS, MD Pediatrics",
    experience: 12,
    consultationFee: 700,
    description: "Pediatrician focused on developmental milestones, childhood anemia, and allergy care.",
    hospitalAddress: "Rainbow Kids Clinical Wing, Ahmedabad",
    licenseNumber: "MED-PED-1101",
    maxAppointmentsPerDay: 16,
  },
  {
    fullName: "Gaurav Tiwari",
    email: "gaurav.peds@mediq.care",
    gender: "MALE",
    age: 42,
    specializationName: "Pediatrics",
    degree: "MBBS, DCH, DNB Pediatrics",
    experience: 14,
    consultationFee: 750,
    description: "Pediatric respiratory & infectious disease consultant guiding pediatric lab reviews.",
    hospitalAddress: "LittleSteps Child Hospital, Surat",
    licenseNumber: "MED-PED-1102",
    maxAppointmentsPerDay: 16,
  },
  {
    fullName: "Sana Mirza",
    email: "sana.peds@mediq.care",
    gender: "FEMALE",
    age: 35,
    specializationName: "Pediatrics",
    degree: "MBBS, MD Child Health",
    experience: 9,
    consultationFee: 650,
    description: "Adolescent nutrition, immunization, and growth wellness specialist.",
    hospitalAddress: "MEDIQ Family & Child Clinic, Pune",
    licenseNumber: "MED-PED-1103",
    maxAppointmentsPerDay: 16,
  },

  // Psychiatry (3)
  {
    fullName: "Siddhant Bose",
    email: "siddhant.psych@mediq.care",
    gender: "MALE",
    age: 43,
    specializationName: "Psychiatry",
    degree: "MBBS, MD Psychiatry",
    experience: 15,
    consultationFee: 1000,
    description: "Consultant psychiatrist addressing anxiety, circadian sleep disorders, and cognitive wellness.",
    hospitalAddress: "MindBridge Behavioral Clinic, Mumbai",
    licenseNumber: "MED-PSY-1201",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Pooja Menon",
    email: "pooja.psych@mediq.care",
    gender: "FEMALE",
    age: 37,
    specializationName: "Psychiatry",
    degree: "MBBS, DPM, DNB Psychiatry",
    experience: 10,
    consultationFee: 900,
    description: "Specialist in mood regulation, metabolic monitoring, and neuropsychiatric evaluation.",
    hospitalAddress: "CalmMind Clinical Suite, Bengaluru",
    licenseNumber: "MED-PSY-1202",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Arpit Jain",
    email: "arpit.psych@mediq.care",
    gender: "MALE",
    age: 39,
    specializationName: "Psychiatry",
    degree: "MBBS, MD Neuropsychiatry",
    experience: 11,
    consultationFee: 950,
    description: "Clinical psychiatrist managing stress recovery, burnout, and psychosomatic symptoms.",
    hospitalAddress: "Serenity Mind Care, Ahmedabad",
    licenseNumber: "MED-PSY-1203",
    maxAppointmentsPerDay: 12,
  },

  // Gynecology (3)
  {
    fullName: "Shruti Dave",
    email: "shruti.gyn@mediq.care",
    gender: "FEMALE",
    age: 41,
    specializationName: "Gynecology",
    degree: "MBBS, MS Obstetrics & Gynecology",
    experience: 14,
    consultationFee: 850,
    description: "Women's health specialist interpreting hormonal profiles, PCOS markers, and iron levels.",
    hospitalAddress: "Arogya Women's Pavilion, Ahmedabad",
    licenseNumber: "MED-GYN-1301",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Pallavi Kulkarni",
    email: "pallavi.gyn@mediq.care",
    gender: "FEMALE",
    age: 45,
    specializationName: "Gynecology",
    degree: "MBBS, DGO, MD Gynecology",
    experience: 18,
    consultationFee: 950,
    description: "Senior obstetrician and fertility consultant focusing on thyroid-pregnancy wellness.",
    hospitalAddress: "MatruCare Women's Hospital, Pune",
    licenseNumber: "MED-GYN-1302",
    maxAppointmentsPerDay: 12,
  },
  {
    fullName: "Kiran Bhardwaj",
    email: "kiran.gyn@mediq.care",
    gender: "FEMALE",
    age: 36,
    specializationName: "Gynecology",
    degree: "MBBS, DNB OB-GYN",
    experience: 10,
    consultationFee: 800,
    description: "Preventive gynecology, perimenopause care, and bone-density optimization specialist.",
    hospitalAddress: "Lotus Women's Clinic, Surat",
    licenseNumber: "MED-GYN-1303",
    maxAppointmentsPerDay: 14,
  },

  // Ophthalmology (3)
  {
    fullName: "Raghavendra Hegde",
    email: "raghav.eye@mediq.care",
    gender: "MALE",
    age: 44,
    specializationName: "Ophthalmology",
    degree: "MBBS, MS Ophthalmology",
    experience: 16,
    consultationFee: 800,
    description: "Retina specialist screening diabetic retinopathy and hypertension vascular changes.",
    hospitalAddress: "ClearVision Eye Institute, Bengaluru",
    licenseNumber: "MED-OPH-1401",
    maxAppointmentsPerDay: 16,
  },
  {
    fullName: "Sonalika Sen",
    email: "sonalika.eye@mediq.care",
    gender: "FEMALE",
    age: 37,
    specializationName: "Ophthalmology",
    degree: "MBBS, DNB Ophthalmology",
    experience: 10,
    consultationFee: 750,
    description: "Glaucoma & optic nerve imaging specialist guiding comprehensive eye exams.",
    hospitalAddress: "OptiCare Medical Center, Kolkata",
    licenseNumber: "MED-OPH-1402",
    maxAppointmentsPerDay: 15,
  },
  {
    fullName: "Jayesh Bhatt",
    email: "jayesh.eye@mediq.care",
    gender: "MALE",
    age: 40,
    specializationName: "Ophthalmology",
    degree: "MBBS, DOMS, MS Eye Surgery",
    experience: 13,
    consultationFee: 750,
    description: "Cornea & refractive eye consultant managing thyroid eye changes and dry eye.",
    hospitalAddress: "MEDIQ Netra Pavilion, Ahmedabad",
    licenseNumber: "MED-OPH-1403",
    maxAppointmentsPerDay: 16,
  },

  // Otolaryngology (3)
  {
    fullName: "Pratiksha Acharya",
    email: "pratiksha.ent@mediq.care",
    gender: "FEMALE",
    age: 39,
    specializationName: "Otolaryngology",
    degree: "MBBS, MS ENT",
    experience: 12,
    consultationFee: 750,
    description: "ENT surgeon evaluating sinus CT scans, allergic rhinitis, and ear vertigo disorders.",
    hospitalAddress: "SoundWave ENT Clinic, Vadodara",
    licenseNumber: "MED-ENT-1501",
    maxAppointmentsPerDay: 15,
  },
  {
    fullName: "Omkar Deshpande",
    email: "omkar.ent@mediq.care",
    gender: "MALE",
    age: 43,
    specializationName: "Otolaryngology",
    degree: "MBBS, DLO, DNB ENT",
    experience: 15,
    consultationFee: 850,
    description: "Head & neck ENT specialist focusing on sleep apnea, tonsillar health, and thyroid nodules.",
    hospitalAddress: "ClearVoice ENT Center, Pune",
    licenseNumber: "MED-ENT-1502",
    maxAppointmentsPerDay: 14,
  },
  {
    fullName: "Hiral Jadeja",
    email: "hiral.ent@mediq.care",
    gender: "FEMALE",
    age: 35,
    specializationName: "Otolaryngology",
    degree: "MBBS, MS Otolaryngology",
    experience: 9,
    consultationFee: 700,
    description: "Microscopic ear & sinus specialist interpreting imaging and allergy markers.",
    hospitalAddress: "MEDIQ ENT & Sinus Hub, Rajkot",
    licenseNumber: "MED-ENT-1503",
    maxAppointmentsPerDay: 15,
  },
];

function loadPortraitBuffer(gender, index) {
  const prefix = gender === "FEMALE" ? "doc_f" : "doc_m";
  const slot = ((index % 8) + 1);
  const filePath = path.join(AVATARS_DIR, `${prefix}${slot}.png`);
  if (fs.existsSync(filePath)) {
    return fs.readFileSync(filePath);
  }
  return undefined;
}

/**
 * Idempotently seeds all clinical Specializations and 45 Doctors (password: doctor@123).
 * Preserves existing admin (mediqadmin@gmail.com) and real patient accounts.
 */
async function seedDemoUsers() {
  try {
    const doctorPasswordHash = await hashPass("doctor@123");

    // 1. Seed all Specializations and keep lookup map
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

    // 2. Seed Doctors across all 15 specializations
    let fCounter = 0;
    let mCounter = 0;
    for (const doc of DUMMY_DOCTORS) {
      const idx = doc.gender === "FEMALE" ? fCounter++ : mCounter++;
      const avatarBuf = loadPortraitBuffer(doc.gender, idx);
      const specId = specMap.get(doc.specializationName);
      const existing = await User.findOne({ email: doc.email });
      if (!existing) {
        await User.create({
          fullName: doc.fullName,
          email: doc.email,
          password: doctorPasswordHash,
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
            profileImage: avatarBuf,
            isVerified: true,
            available: true,
            maxAppointmentsPerDay: doc.maxAppointmentsPerDay,
            isActive: true,
          },
        });
        console.log(`[Demo Seed] Created doctor: ${doc.fullName} (${doc.specializationName})`);
      } else if (existing.role === "DOCTOR") {
        let changed = false;
        if (existing.doctorProfile && (!existing.doctorProfile.profileImage || existing.doctorProfile.profileImage.length === 0) && avatarBuf) {
          existing.doctorProfile.profileImage = avatarBuf;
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
          console.log(`[Demo Seed] Updated doctor image/spec: ${existing.email}`);
        }
      }
    }
  } catch (err) {
    console.error("[Demo Seed] Seed check failed:", err.message);
  }
}

module.exports = seedDemoUsers;
module.exports.SPECIALIZATION_CATALOG = SPECIALIZATION_CATALOG;
module.exports.DUMMY_DOCTORS = DUMMY_DOCTORS;
module.exports.loadPortraitBuffer = loadPortraitBuffer;
