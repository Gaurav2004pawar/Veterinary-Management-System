import AppointmentSystem from "../models/Appointment.js";

// Create a new appointment
export const createAppointment = async (req, res) => {
  try {
    const { title, date, client, description } = req.body;

    // Validate input data
    if (!title || !date || !client) {
      return res.status(400).json({ message: "Title, date, and client are required." });
    }

    const newAppointmentSystem = new AppointmentSystem({
      title,
      date,
      client,
      description,
    });

    // Save the new appointment to the database
    await newAppointmentSystem.save();

    // Respond with the created appointment
    res.status(201).json(newAppointmentSystem); 
  } catch (error) {
    console.error("Error creating appointment:", error); // Logging the error for debugging
    res.status(500).json({ message: error.message });
  }
};


// Get all appointments
export const getAllAppointments = async (req, res) => {
  try {
    const Appointments = await AppointmentSystem.find(); // Fetch all appointments from the database
    res.status(200).json(Appointments); // Respond with the list of appointments
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Update an appointment
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await AppointmentSystem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete an appointment
export const deleteAppointment = async (req, res) => {
  try {
    const appointmentId = req.params.id;  // Get the appointment ID from URL params
    
    // Find and delete the appointment by ID
    const deletedAppointment = await AppointmentSystem.findByIdAndDelete(appointmentId);  
    
    // If no appointment is found with the given ID
    if (!deletedAppointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Respond with success if the appointment is deleted
    return res.status(200).json({ message: 'Appointment deleted successfully' });

  } catch (error) {
    return res.status(500).json({ message: error.message });  // Handle any errors that occur
  }
};
