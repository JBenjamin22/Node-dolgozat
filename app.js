import express from 'express';

const PORT = 3030;
const app = express();

app.use(express.json());
app.use(express.static('public'));

let students = [
    {id : 1, name: 'Ann', subject: "maths"},
    {id : 2, name: 'Bob', subject: "IT"},
    {id : 3, name: 'Cloe', subject: "PE"}
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    const newStudent = req.body;
    if(!newStudent.name || !newStudent.subject) {
        return res.status(400).json({ message: "Name and subject are required" });
    }
    newStudent.id = students.length + 1;
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});

app.get('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const updatedStudent = req.body;
    if(!updatedStudent.name || !updatedStudent.subject) {
        return res.status(400).json({ message: "Name and subject are required" });
    }
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
        students[index] = { id: studentId, ...updatedStudent };
        res.json(students[index]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});
