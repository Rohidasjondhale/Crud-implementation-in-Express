const express = require('express');
const router = express.Router();

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

router.get('/', (req, res) => {
  const names = students.map(function(s) {
    return s.name;
  });
  res.send('Students: ' + names.join(', '));
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(function(s) {
    return s.id === id;
  });

  if (student) {
    res.send('Student: ' + student.name);
  } else {
    res.send('Student not found');
  }
});


module.exports = router;
