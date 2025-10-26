import React, { useState } from 'react'

export default function TrackerForm({ onSave }) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    date: today,
    steps: 0,
    calories: 0,
    sleepHours: 0
  });

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  }

  return (
    <form onSubmit={submit}>
      <div className="form-row">
        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })}
        />
      </div>
      <div className="form-row">
        <label>Steps</label>
        <input
          type="number"
          value={form.steps}
          onChange={e => setForm({ ...form, steps: parseInt(e.target.value || 0) })}
        />
      </div>
      <div className="form-row">
        <label>Calories</label>
        <input
          type="number"
          value={form.calories}
          onChange={e => setForm({ ...form, calories: parseInt(e.target.value || 0) })}
        />
      </div>
      <div className="form-row">
        <label>Sleep (hours)</label>
        <input
          type="number"
          step="0.1"
          value={form.sleepHours}
          onChange={e => setForm({ ...form, sleepHours: parseFloat(e.target.value || 0) })}
        />
      </div>
      <button type="submit">Save Entry</button>
    </form>
  );
}

