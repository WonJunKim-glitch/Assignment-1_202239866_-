const Student = require('../models/student');
let students = require('../data/studentData');

// 1. 모든 학생 조회 (Retrieve all students)
const getAllStudents = (req, res) => {
    res.status(200).json(students);
};

// 2. 특정 학생 조회 (Retrieve one student)
const getStudent = (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
};

// 3. 학생 추가 (Add a student)
const addStudent = (req, res) => {
    const { id, name, major } = req.body;
    if (!id || !name || !major) {
        return res.status(400).json({ message: "ID, Name, and Major are required" });
    }
    const newStudent = new Student(id, name, major);
    students.push(newStudent);
    res.status(201).json(newStudent);
};

// 4. 학생 삭제 (Delete a student)
const deleteStudent = (req, res) => {
    const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
    if (studentIndex === -1) return res.status(404).json({ message: "Student not found" });
    
    students.splice(studentIndex, 1);
    res.status(200).json({ message: "Student deleted successfully" });
};

module.exports = { getAllStudents, getStudent, addStudent, deleteStudent };