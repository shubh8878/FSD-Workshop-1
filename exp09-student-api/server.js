import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import Student from './models/Student.js';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

app.get('/', (req, res) => {
  res.status(200).send('Student API is running');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// CREATE - POST /students
app.post('/students', async (req, res) => {
  try {
    const { rollNo, name, age, branch } = req.body;
    const student = await Student.create({ rollNo, name, age, branch });
    return res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Student with this rollNo already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ALL - GET /students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: 1 });
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ONE - GET /students/:id
app.get('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID' });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// UPDATE - PUT /students/:id
app.put('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID' });
    }
    const updated = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Student with this rollNo already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE - DELETE /students/:id
app.delete('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID' });
    }
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({ message: 'Student deleted' });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

startServer();
