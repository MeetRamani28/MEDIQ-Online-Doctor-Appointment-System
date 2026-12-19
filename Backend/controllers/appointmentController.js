const Appointment = require("../model/appointment-model");
const User = require("../model/user-model");
const AppointmentMedicalRecord = require("../model/appointment-medical-record-model");

function _dayWindow(dateInput) {
  const isoDay = String(dateInput || "").trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDay)) {
    const d = new Date(dateInput);
    const start = new Date(d);
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(d);
    end.setUTCHours(23, 59, 59, 999);
    return { start, end };
  }
  return {
    start: new Date(`${isoDay}T00:00:00.000Z`),
    end: new Date(`${isoDay}T23:59:59.999Z`),
  };
}

const getBookedSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;
    if (!doctorId || !date) {
      return res.status(400).json({
        success: false,
        message: "doctorId and date query parameters are required.",
      });
    }

    const { start, end } = _dayWindow(date);
    const activeAppointments = await Appointment.find({
      doctor: doctorId,
      appointmentDate: { $gte: start, $lte: end },
      status: { $in: ["PENDING", "COMPLETED"] },
    })
      .select("appointmentTime")
      .lean();

    const bookedSlots = activeAppointments
      .map((a) => String(a.appointmentTime || "").trim())
      .filter(Boolean);

    res.status(200).json({ success: true, bookedSlots });
  } catch (error) {
    console.error("Get Booked Slots Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const createAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime } = req.body;

    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Doctor, Date, and Time are required!",
      });
    }

    const doctor = await User.findOne({
      _id: doctorId,
      role: "DOCTOR",
      "doctorProfile.isActive": true,
    });
    if (!doctor) {
      return res
        .status(404)
        .json({ success: false, message: "Doctor Not Available!" });
    }

    const { start, end } = _dayWindow(appointmentDate);
    const existing = await Appointment.findOne({
      doctor: doctorId,
      appointmentDate: { $gte: start, $lte: end },
      appointmentTime,
    });

    if (existing) {
      if (existing.status !== "CANCELLED") {
        return res.status(409).json({
          success: false,
          message: "This time slot is already booked. Please choose another available time.",
        });
      }
      existing.user = req.user._id;
      existing.status = "PENDING";
      existing.medicalRecord = undefined;
      await existing.save();
      return res
        .status(201)
        .json({ success: true, message: "Appointment Booked", appointment: existing });
    }

    const appointment = await Appointment.create({
      doctor: doctorId,
      user: req.user._id,
      appointmentDate: start,
      appointmentTime,
      status: "PENDING",
    });

    res
      .status(201)
      .json({ success: true, message: "Appointment Booked", appointment });
  } catch (error) {
    console.error("Create Appointment Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findOne({
      _id: appointmentId,
      user: req.user._id,
    });

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment Not Found!" });
    }

    appointment.status = "CANCELLED";
    await appointment.save();

    res.status(200).json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    console.error("Cancel Appointment Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const completeAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { symptoms, diagnosis, prescription, doctorNotes } = req.body;

    const appointment = await Appointment.findOne({
      _id: appointmentId,
      doctor: req.user._id,
    });

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment Not Found!" });
    }
    if (appointment.status === "COMPLETED") {
      return res
        .status(400)
        .json({ success: false, message: "Appointment Already Completed!" });
    }

    const medicalRecord = await AppointmentMedicalRecord.create({
      appointment: appointment._id,
      symptoms,
      diagnosis,
      prescription,
      doctorNotes,
    });

    appointment.status = "COMPLETED";
    appointment.medicalRecord = medicalRecord._id;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment Completed",
      medicalRecord,
    });
  } catch (error) {
    console.error("Complete Appointment Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate("doctor", "fullName email doctorProfile")
      .populate("medicalRecord")
      .sort({ appointmentDate: -1 });

    res
      .status(200)
      .json({ success: true, count: appointments.length, appointments });
  } catch (error) {
    console.error("Get My Appointments Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate("user", "fullName email")
      .populate("medicalRecord")
      .sort({ appointmentDate: -1 });

    res
      .status(200)
      .json({ success: true, count: appointments.length, appointments });
  } catch (error) {
    console.error("Get Doctor Appointments Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  getBookedSlots,
  createAppointment,
  cancelAppointment,
  completeAppointment,
  getMyAppointments,
  getDoctorAppointments,
};
