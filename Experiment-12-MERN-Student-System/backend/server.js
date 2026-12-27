require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  branch: { type: String, required: true }
}));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/students', async (req, res) => res.json(await Student.find()));
app.post('/api/students', async (req, res) => res.status(201).json(await Student.create(req.body)));
app.delete('/api/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
});
app.use((err, req, res, next) => res.status(400).json({ message: err.message }));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('MongoDB connected, API running')))
  .catch(err => console.log(err.message));