const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(express.json());

const port = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

//POST /api/students accept name , age, year and course
app.post('/api/students', (req, res) => {

    const { name, age, year, course } = req.body;

    if (!name || !age || !year || !course) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    if (typeof age !== 'number' || age <= 0) {
        return res.status(400).json({ error: 'Age must be a positive number' });
    }

    const student = {
        id: Date.now(),
        name,
        age,
        year,
        course,
        status: 'active'
    };

    res.status(201).json(student);

});

//GET /api/studenst
app.get('/api/students', (req, res) => {
    res.status(200).json(students);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.get('/', (req, res) => {
    res.send('student-api is running');
});