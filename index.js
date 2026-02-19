const { randomUUID } = require('crypto');
const { createApp } = require('./lib/app');
const { jsonBodyParser } = require('./lib/bodyParser');
const { readData, writeData } = require('./lib/dataStore');
const { randomExperiment, randomEquipment } = require('./lib/randomData');

const PORT = process.env.PORT || 3000;
const app = createApp();

// Middleware
app.use(jsonBodyParser);

// --- Experiments (Лабораторные эксперименты) ---
const EXPERIMENT_KEYS = ['id', 'name', 'duration', 'isCompleted', 'equipment', 'datePerformed'];

app.get('/experiments', (req, res) => {
  const data = readData('experiments');
  res.json(data.experiments);
});

app.get('/experiments/:id', (req, res) => {
  const data = readData('experiments');
  const experiment = data.experiments.find(e => e.id === req.params.id);
  if (!experiment) return res.status(404).json({ error: 'Experiment not found', id: req.params.id });
  res.json(experiment);
});

app.post('/experiments', (req, res) => {
  const data = readData('experiments');
  const body = req.body;
  const experiment = body && typeof body === 'object' && body.name !== undefined
    ? { id: body.id || randomUUID(), ...body }
    : randomExperiment();
  data.experiments.push(experiment);
  writeData('experiments', data);
  res.status(201).json(experiment);
});

app.put('/experiments/:id', (req, res) => {
  const data = readData('experiments');
  const idx = data.experiments.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Experiment not found', id: req.params.id });
  const body = req.body;
  const updated = body && typeof body === 'object'
    ? { ...data.experiments[idx], ...body, id: req.params.id }
    : { ...randomExperiment(), id: req.params.id };
  data.experiments[idx] = updated;
  writeData('experiments', data);
  res.json(updated);
});

app.patch('/experiments/:id', (req, res) => {
  const data = readData('experiments');
  const idx = data.experiments.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Experiment not found', id: req.params.id });
  const body = req.body;
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Body required for PATCH' });
  for (const key of EXPERIMENT_KEYS) {
    if (key !== 'id' && body[key] !== undefined) {
      data.experiments[idx][key] = body[key];
    }
  }
  data.experiments[idx].lastModified = new Date().toISOString();
  writeData('experiments', data);
  res.json(data.experiments[idx]);
});

app.delete('/experiments/:id', (req, res) => {
  const data = readData('experiments');
  const idx = data.experiments.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Experiment not found', id: req.params.id });
  const removed = data.experiments.splice(idx, 1)[0];
  writeData('experiments', data);
  res.json(removed);
});

// --- Equipment (Лабораторное оборудование) ---
const EQUIPMENT_KEYS = ['id', 'name', 'quantity', 'isAvailable', 'labRooms', 'lastCalibration'];

app.get('/equipment', (req, res) => {
  const data = readData('equipment');
  res.json(data.equipment);
});

app.get('/equipment/:id', (req, res) => {
  const data = readData('equipment');
  const item = data.equipment.find(e => e.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Equipment not found', id: req.params.id });
  res.json(item);
});

app.post('/equipment', (req, res) => {
  const data = readData('equipment');
  const body = req.body;
  const item = body && typeof body === 'object' && body.name !== undefined
    ? { id: body.id || randomUUID(), ...body }
    : randomEquipment();
  data.equipment.push(item);
  writeData('equipment', data);
  res.status(201).json(item);
});

app.put('/equipment/:id', (req, res) => {
  const data = readData('equipment');
  const idx = data.equipment.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Equipment not found', id: req.params.id });
  const body = req.body;
  const updated = body && typeof body === 'object'
    ? { ...data.equipment[idx], ...body, id: req.params.id }
    : { ...randomEquipment(), id: req.params.id };
  data.equipment[idx] = updated;
  writeData('equipment', data);
  res.json(updated);
});

app.patch('/equipment/:id', (req, res) => {
  const data = readData('equipment');
  const idx = data.equipment.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Equipment not found', id: req.params.id });
  const body = req.body;
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Body required for PATCH' });
  for (const key of EQUIPMENT_KEYS) {
    if (key !== 'id' && body[key] !== undefined) {
      data.equipment[idx][key] = body[key];
    }
  }
  data.equipment[idx].lastModified = new Date().toISOString();
  writeData('equipment', data);
  res.json(data.equipment[idx]);
});

app.delete('/equipment/:id', (req, res) => {
  const data = readData('equipment');
  const idx = data.equipment.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Equipment not found', id: req.params.id });
  const removed = data.equipment.splice(idx, 1)[0];
  writeData('equipment', data);
  res.json(removed);
});

// Global error handler
app.onError((err, req, res) => {
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Защита от падения при необработанных ошибках
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
});
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

// Start server
app.listen(PORT, (err) => {
  if (err) {
    console.error('Server failed:', err);
    process.exit(1);
  }
  console.log(`Server running at http://localhost:${PORT}`);
});
