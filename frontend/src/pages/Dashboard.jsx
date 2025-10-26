import React, { useEffect, useState } from 'react'
import API from '../api'
import TrackerForm from '../components/TrackerForm'
import HealthChart from '../components/HealthChart'

export default function Dashboard() {
  const [entries, setEntries] = useState([]);

  const loadEntries = async () => {
    try {
      const res = await API.get('/entries');
      setEntries(res.data);
    } catch (err) {
      console.error('Error fetching entries:', err);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  const saveEntry = async (data) => {
    try {
      await API.post('/entries', data);
      loadEntries();
    } catch (err) {
      console.error('Error saving entry:', err);
    }
  }

  return (
    <div>
      <div className="card">
        <h3>Add / Update Health Entry</h3>
        <TrackerForm onSave={saveEntry} />
      </div>

      <div className="card chart-wrap">
        <h3>Your Progress Chart</h3>
        <HealthChart entries={entries} />
      </div>

      <div className="card">
        <h4>All Entries</h4>
        <ul>
          {entries.map((e) => (
            <li key={e._id} className="small">
              {e.date} — Steps: {e.steps}, Calories: {e.calories}, Sleep: {e.sleepHours} hrs
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
