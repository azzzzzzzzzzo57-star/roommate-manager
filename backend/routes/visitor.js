const router = require('express').Router();
const VisitorRequest = require('../models/VisitorRequest');
const Visit = require('../models/Visit');

router.get('/requests', async (req, res) => {
  res.json(await VisitorRequest.findAll());
});

router.post('/requests', async (req, res) => {
  const r = await VisitorRequest.create(req.body);
  res.json(r);
});

router.put('/requests/:id/decide', async (req, res) => {
  const r = await VisitorRequest.findByPk(req.params.id);
  if (!r) return res.status(404).json({ msg: 'Request not found' });
  r.decision = req.body.decision;
  r.reason = req.body.reason || '';
  await r.save();
  res.json(r);
});

router.post('/checkin/:requestId', async (req, res) => {
  const r = await VisitorRequest.findByPk(req.params.requestId);
  if (!r || r.decision !== 'approved')
    return res.status(400).json({ msg: 'Request not approved' });
  const visit = await Visit.create({
    requestId: r.id,
    visitorName: r.visitorName,
    host: r.host,
    arrivalTime: new Date(),
    status: 'inside'
  });
  res.json(visit);
});

router.put('/checkout/:visitId', async (req, res) => {
  const v = await Visit.findByPk(req.params.visitId);
  if (!v) return res.status(404).json({ msg: 'Visit not found' });
  v.departureTime = new Date();
  v.status = 'left';
  await v.save();
  res.json(v);
});

router.get('/log', async (req, res) => {
  res.json(await Visit.findAll());
});

module.exports = router;