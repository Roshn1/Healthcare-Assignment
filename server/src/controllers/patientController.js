const Patient = require('../models/Patient');

exports.createPatient = async (req, res, next) => {
  try {
    const data = { ...req.body, createdBy: req.user._id };
    const patient = await Patient.create(data);
    res.status(201).json(patient);
  } catch (err) { next(err); }
};

exports.getPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find({ createdBy: req.user._id });
    res.json(patients);
  } catch (err) { next(err); }
};

exports.getPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ _id: req.params.id, createdBy: req.user._id });
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json(patient);
  } catch (err) { next(err); }
};

exports.updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOneAndUpdate({ _id: req.params.id, createdBy: req.user._id }, req.body, { new: true });
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json(patient);
  } catch (err) { next(err); }
};

exports.deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
