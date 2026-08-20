const express = require('express');
const Student = require('../models/student.model');
const verifyToken = require('../middlewares/auth.middleware');

const router = express.Router();

// 1. Create Student (POST /api/students)
router.post('/', verifyToken, async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.status(201).json({ success: true, message: "Student created successfully", data: savedStudent });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 2. Get All Students (GET /api/students)
router.get('/', verifyToken, async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json({ success: true, message: "Students retrieved successfully", data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 3. Get Single Student (GET /api/students/:id)
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        res.status(200).json({ success: true, message: "Student retrieved successfully", data: student });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 4. Update Student (PUT /api/students/:id)
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedStudent) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        res.status(200).json({ success: true, message: "Student updated successfully", data: updatedStudent });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 5. Delete Student (DELETE /api/students/:id)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        res.status(200).json({ success: true, message: "Student deleted successfully", data: deletedStudent });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;