const router = require('express').Router();
const SupplyItem = require('../models/SupplyItem');
const Routine = require('../models/Routine');
const RoutineTask = require('../models/RoutineTask');

// ============ SUPPLIES ============
router.get('/supplies', async (req, res) => {
  res.json(await SupplyItem.findAll());
});

router.post('/supplies', async (req, res) => {
  const item = await SupplyItem.create(req.body);
  res.json(item);
});

router.put('/supplies/:id', async (req, res) => {
  const item = await SupplyItem.findByPk(req.params.id);
  if (!item) return res.status(404).json({ msg: 'Item not found' });
  item.quantity = req.body.quantity;
  if (item.quantity <= item.threshold) item.alertSent = true;
  await item.save();
  res.json(item);
});

router.get('/supplies/low-stock', async (req, res) => {
  const all = await SupplyItem.findAll();
  res.json(all.filter(i => i.quantity <= i.threshold));
});

// ============ ROUTINES ============
router.get('/routines', async (req, res) => {
  res.json(await Routine.findAll());
});

router.post('/routines', async (req, res) => {
  const routine = await Routine.create(req.body);
  await RoutineTask.create({
    routineId: routine.id,
    assignee: req.body.rotationList?.[0] || null,
    dueAt: new Date(),
    status: 'pending'
  });
  res.json(routine);
});

router.get('/tasks', async (req, res) => {
  res.json(await RoutineTask.findAll());
});

router.put('/tasks/:id/complete', async (req, res) => {
  const task = await RoutineTask.findByPk(req.params.id);
  if (!task) return res.status(404).json({ msg: 'Task not found' });
  task.status = 'completed';
  await task.save();
  res.json(task);
});

module.exports = router;