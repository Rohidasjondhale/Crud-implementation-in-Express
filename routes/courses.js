const express = require('express');
const router = express.Router();

const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];

router.get('/', (req, res) => {
  const names = students.map(function(s) {
    return s.name;
  });
  res.send('Courses: ' + names.join(', '));
});


router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const course = courses.find(function(c) {
      return c.id === id;
    });

    if (course) {
      res.send('Course: ' + course.name + ' - ' + course.description);
    } else {
      res.send('Course not found');
    }
});
module.exports = router;        
