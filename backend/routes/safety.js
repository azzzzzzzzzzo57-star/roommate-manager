const router = require('express').Router();
const Incident = require('../models/Incident');
const EmergencyContact = require('../models/EmergencyContact');

router.get('/incidents', async (req, res) => {
  res.json(await Incident.findAll());
});

router.post('/incidents', async (req, res) => {
  const i = await Incident.create(req.body);
  res.json(i);
});

router.post('/sos', async (req, res) => {
  const i = await Incident.create({
    reportedBy: req.body.reportedBy,
    type: 'sos',
    room: req.body.room,
    description: 'SOS triggered',
    status: 'open'
  });
  res.json(i);
});

router.put('/incidents/:id/status', async (req, res) => {
  const i = await Incident.findByPk(req.params.id);
  if (!i) return res.status(404).json({ msg: 'Incident not found' });
  i.status = req.body.status;
  i.response = req.body.response || '';
  await i.save();
  res.json(i);
});

router.get('/contacts', async (req, res) => {
  res.json(await EmergencyContact.findAll());
});

router.post('/contacts', async (req, res) => {
  const c = await EmergencyContact.create(req.body);
  res.json(c);
});

router.delete('/contacts/:id', async (req, res) => {
  await EmergencyContact.destroy({ where: { id: req.params.id } });
  res.json({ msg: 'Deleted' });
});

module.exports = router;