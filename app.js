const express = require('express');
const app = express();

const studentRouter = require('./routes/students');
const couresRouter = require('./routes/courses');



app.get('/', (req, res) => {
    res.send("Welcome to the Student & Course Portal API!");
});

app.use('/students', studentRouter);
app.use('/courses', couresRouter);

app.use((req, res) => {
    res.status(404).send("404 Not Found");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

