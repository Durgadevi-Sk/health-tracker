const mongoose = require('mongoose');


const EntrySchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
date: { type: String, required: true }, // ISO date string YYYY-MM-DD
steps: { type: Number, default: 0 },
calories: { type: Number, default: 0 },
sleepHours: { type: Number, default: 0 }
}, { timestamps: true });


module.exports = mongoose.model('Entry', EntrySchema);