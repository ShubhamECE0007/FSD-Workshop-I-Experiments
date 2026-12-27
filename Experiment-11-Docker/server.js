require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  branch: { type: String, required: true }
}));

app.get('/', (req, res) => res.send('Student API is running'));
app.get('/students', async (req, res) => res.json(await Student.find()));
app.post('/students', async (req, res) => res.status(201).json(await Student.create(req.body)));
app.put('/students/:id', async (req, res) =>
  res.json(await Student.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' })));
app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT, () => console.log('MongoDB connected, API running')))
  .catch(err => console.log(err.message));
