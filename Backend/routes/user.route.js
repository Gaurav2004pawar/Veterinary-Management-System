import express from "express";
import {
  createAppointment,
  getAllAppointments,
  
  updateAppointment,
  deleteAppointment
} from '../controller/appointmentController.js';
import {
  allUsers,
  login,
  logout,
  signup,
} from "../controller/user.controller.js";

import secureRoute from "../middleware/secureRoute.js"
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/allusers", secureRoute, allUsers);




// POST: Create a new appointment
router.post('/createAppointment', createAppointment);

// GET: Get all appointments
router.get('/getAllAppointments', getAllAppointments);

// GET: Get a single appointment by ID


// PUT: Update an appointment by ID
router.put('/updateAppointment/:id', updateAppointment);

// DELETE: Delete an appointment by ID
router.delete('/deleteAppointment/:id', deleteAppointment);







export default router;
