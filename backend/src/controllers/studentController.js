const Class = require('../models/Class');
const Student = require('../models/Student');
const School = require('../models/School');

// Helper to get or create default school
const getDefaultSchoolId = async () => {
  let school = await School.findOne({ name: 'SVP School' });
  if (!school) {
    school = new School({ name: 'SVP School' });
    await school.save();
  }
  return school._id;
};

// --- Class Controllers ---
const getClasses = async (req, res) => {
  try {
    const schoolId = await getDefaultSchoolId();
    const classes = await Class.find({ schoolId });
    const formattedClasses = classes.map(c => ({
      id: c._id,
      name: c.name,
      school_id: c.schoolId
    }));
    res.json(formattedClasses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createClass = async (req, res) => {
  const { name } = req.body;
  try {
    const schoolId = await getDefaultSchoolId();
    const newClass = new Class({
      name,
      schoolId
    });
    await newClass.save();
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Student Controllers ---
const getStudentsByClass = async (req, res) => {
  const { classId } = req.params;
  try {
    const students = await Student.find({ classId });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createStudent = async (req, res) => {
  const { name, class_id, photo_url, roll_no } = req.body;
  try {
    const newStudent = new Student({
      name,
      classId: class_id,
      rollNo: roll_no,
      photoUrl: photo_url
    });
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('classId', 'name');
    // Map to a format that matches the previous SQL result if possible (flattening class_name)
    const formattedStudents = students.map(s => ({
      id: s._id,
      name: s.name,
      class_id: s.classId ? s.classId._id : null,
      class_name: s.classId ? s.classId.name : null,
      roll_no: s.rollNo,
      photo_url: s.photoUrl,
      created_at: s.createdAt
    }));
    res.json(formattedStudents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateStudentPhoto = async (req, res) => {
  const { studentId } = req.params;
  const photoUrl = req.file ? `/uploads/photos/${req.file.filename}` : null;

  if (!photoUrl) {
    return res.status(400).json({ error: 'Photo is required' });
  }

  try {
    const updated = await Student.findByIdAndUpdate(
      studentId,
      { photoUrl },
      { new: true }
    ).populate('classId', 'name');

    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({
      id: updated._id,
      name: updated.name,
      class_id: updated.classId ? updated.classId._id : null,
      class_name: updated.classId ? updated.classId.name : null,
      roll_no: updated.rollNo,
      photo_url: updated.photoUrl,
      created_at: updated.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getClasses,
  createClass,
  getStudentsByClass,
  createStudent,
  getAllStudents,
  updateStudentPhoto
};
