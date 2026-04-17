import User from "../models/User.js";

import Appointment from "../models/Appointment.js";



// CREATE appointment
export const makeappoi= async (req, res) => {
    const date1=req.body.date;
  try {
    
   const found = await Appointment.findOne({ date:  date1})
   if(!found){
  const appointment = await Appointment.create({
      userId: req.user.id,
      date: date1,
    });

    return res.status(201).json(appointment);

   }
   
     return res.status(400).json({ message: "Date already taken" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET user appointments
export const getappoints= async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.user.id,
    });

    res.json(appointments);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// admin see all the apoints
export const getallappoints= async (req, res) => {
  try {
     const appointments = await Appointment.find({})
      .populate("userId", "name"); 


    res.json(appointments);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// USER: update his own appointment
export const updateMyAppointment = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["pending", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // find appointment AND ensure it belongs to user
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    return res.json(appointment);

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
//admin get all the users
export const getusers=async(req,res)=>{
   try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}