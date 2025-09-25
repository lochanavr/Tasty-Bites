const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
 let student = [
    {student_id: 1, name: "Lochana", class: 10, section: "A"},
    {student_id: 2, name: "Swetha", class:11, section: "B"},
    {student_id: 3, name: "Deepthi", class: 12, section:"C"},
    {student_id: 4, name: "Divya", class: 10, section: "B"},
    {student_id: 5, name: "Sushma", class: 12, section: "C"}
 ]

 app.get('/student', (req, res) => {
    res.json(student);
 });

 app.post('/student', (req, res) => {
  const {name, class:studentClass, section} = req.body;
  const newId = student.length ? student[student.length - 1].student_id + 1 : 1;

  const newStudent = {
    student_id : newId,
    name,
    class:studentClass,
    section
  };

  student.push(newStudent);
  res.status(200).json(student);
 });


 app.put('/student/:student_id', (req, res) => {
  const id = parseInt(req.params.student_id);
  const studentToUpdate = student.find(s => s.student_id === id);

  if (!studentToUpdate) {
    return res.status(404).json({ error: "Student not found" });
  }

  const { name, class: studentClass, section } = req.body;

  if (name !== undefined) studentToUpdate.name = name;
  if (studentClass !== undefined) studentToUpdate.class = studentClass;
  if (section !== undefined) studentToUpdate.section = section;

  res.json(studentToUpdate);
});

app.delete('/student/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = student.findIndex(s => s.student_id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Student not found' });
  }

  student.splice(index, 1);
  res.status(204).send();
});


 app.listen(port, () => console.log(`Server is running in PORT ${port}`));

/*const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    student_id: String,
    student_name: String,
    studn

})*/
