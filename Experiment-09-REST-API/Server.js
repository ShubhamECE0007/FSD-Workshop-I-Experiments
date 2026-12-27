require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true }
}));

const found = (res, data) =>
  data ? res.json(data) : res.status(404).json({ message: 'Student not found' });

app.get('/', (req, res) => res.send('Student API is running'));
app.post('/students', async (req, res) => res.status(201).json(await Student.create(req.body)));
app.get('/students', async (req, res) => res.json(await Student.find()));
app.put('/students/:id', async (req, res) =>
  found(res, await Student.findByIdAndUpdate(req.params.id, req.body,
    { returnDocument: 'after', runValidators: true })));
app.delete('/students/:id', async (req, res) =>
  found(res, await Student.findByIdAndDelete(req.params.id) && { message: 'Student deleted' }));

app.use((err, req, res, next) => res.status(400).json({ message: err.message }));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT, () => console.log('MongoDB connected, API running')))
  .catch(err => console.log(err.message));