const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddlewares");

const {
  createSpecialization,
  updateSpecialization,
  toggleSpecializationStatus,
  getAllSpecializations,
  fetchDoctorById,
} = require("../controllers/specializationController");
const { getDoctorsBySpecialization } = require("../controllers/userController");

router.post("/", authMiddleware("ADMIN"), createSpecialization);
router.put("/:id", authMiddleware("ADMIN"), updateSpecialization);
router.patch(
  "/toggle/:id",
  authMiddleware("ADMIN"),
  toggleSpecializationStatus
);

router.get("/", getAllSpecializations);
router.get("/doctors/:id", fetchDoctorById);
router.get("/directory/:specializationId", getDoctorsBySpecialization);

module.exports = router;
