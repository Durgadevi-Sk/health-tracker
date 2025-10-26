const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Entry = require('../models/Entry');


// Create or update entry for a date
router.post('/', auth, async (req, res) => {
const { date, steps = 0, calories = 0, sleepHours = 0 } = req.body;
try {
let entry = await Entry.findOne({ user: req.user.id, date });
if (entry) {
entry.steps = steps;
entry.calories = calories;
entry.sleepHours = sleepHours;
await entry.save();
return res.json(entry);
}
entry = new Entry({ user: req.user.id, date, steps, calories, sleepHours });
await entry.save();
res.json(entry);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


// Get entries for user (optionally date range)
router.get('/', auth, async (req, res) => {
try {
const entries = await Entry.find({ user: req.user.id }).sort({ date: 1 });
res.json(entries);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


module.exports = router;