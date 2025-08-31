const Mapping = require('../models/Mapping');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

exports.assignDoctor = async (req, res, next) => {
  try {
    const { patientId, doctorId } = req.body;
    const patient = await Patient.findOne({ _id: patientId, createdBy: req.user._id });
    if (!patient) return res.status(404).json({ error: 'Patient not found or not owned by user' });
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    const existing = await Mapping.findOne({ patient: patientId, doctor: doctorId });
    if (existing) return res.status(400).json({ error: 'Mapping already exists' });

    const mapping = await Mapping.create({ patient: patientId, doctor: doctorId });
    res.status(201).json(mapping);
  } catch (err) { next(err); }
};

exports.getMappings = async (req, res, next) => {
  try {
    const mappings = await Mapping.find().populate('patient').populate('doctor');
    res.json(mappings);
  } catch (err) { next(err); }
};

exports.getDoctorsForPatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const patient = await Patient.findOne({ _id: patientId, createdBy: req.user._id });
    if (!patient) return res.status(404).json({ error: 'Patient not found or not owned by user' });

    const mappings = await Mapping.find({ patient: patientId }).populate('doctor');
    res.json(mappings.map(m => m.doctor));
  } catch (err) { next(err); }
};

exports.removeMapping = async (req, res, next) => {
  try {
    const mapping = await Mapping.findById(req.params.id).populate('patient');
    if (!mapping) return res.status(404).json({ error: 'Mapping not found' });
    if (String(mapping.patient.createdBy) !== String(req.user._id)) return res.status(403).json({ error: 'Forbidden' });
    await mapping.remove();
    res.json({ message: 'Mapping removed' });
  } catch (err) { next(err); }
};
