const router = require('express').Router();
const mongoose = require('mongoose');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

router.use(auth);

const allowed = ['company', 'role', 'location', 'link', 'notes', 'status', 'appliedOn'];
const pick = (body) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));

router.get('/', async (req, res, next) => {
  try {
    const { status, q, sort = '-createdAt' } = req.query;
    const filter = { user: req.userId };
    if (status && status !== 'All') filter.status = status;
    if (q) {
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ company: rx }, { role: rx }, { location: rx }];
    }
    const jobs = await Job.find(filter).sort(sort);
    res.json(jobs);
  } catch (e) {
    next(e);
  }
});

router.get('/stats', async (req, res, next) => {
  try {
    const rows = await Job.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(req.userId) } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const stats = { Wishlist: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    rows.forEach((r) => (stats[r._id] = r.count));
    res.json({ total: Object.values(stats).reduce((a, b) => a + b, 0), ...stats });
  } catch (e) {
    next(e);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const data = pick(req.body);
    if (!data.company || !data.role)
      return res.status(400).json({ message: 'Company and role required' });
    res.status(201).json(await Job.create({ ...data, user: req.userId }));
  } catch (e) {
    next(e);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      pick(req.body),
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ message: 'Not found' });
    res.json(job);
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!job) return res.status(404).json({ message: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
