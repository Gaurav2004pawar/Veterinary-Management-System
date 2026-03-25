import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  client: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
});

const AppointmentSystem = mongoose.models.AppointmentSystem || mongoose.model('AppointmentSystem', appointmentSchema);

export default AppointmentSystem;
