import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Safety() {
  const [incidents, setIncidents] = useState([]);
  const [form, setForm] = useState({
    reportedBy: 1,
    type: 'incident',
    room: '',
    description: ''
  });
  const navigate = useNavigate();

  const load = async () => {
    const res = await api.get('/safety/incidents');
    setIncidents(res.data);
  };

  useEffect(() => { load(); }, []);

  const reportIncident = async (e) => {
    e.preventDefault();
    if (!form.description) return alert('Description is required');
    await api.post('/safety/incidents', form);
    setForm({ reportedBy: 1, type: 'incident', room: '', description: '' });
    load();
  };

  const pressSos = async () => {
    if (!form.room) return alert('Enter room number first');
    await api.post('/safety/sos', {
      reportedBy: form.reportedBy,
      room: form.room
    });
    load();
    alert('🚨 SOS sent! Dorm admin notified.');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">🛡️ Safety & Incidents</h1>
        <button onClick={() => navigate('/student')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      {/* SOS Button */}
      <div className="bg-red-50 border-2 border-red-300 p-4 rounded-lg shadow mb-6">
        <h2 className="font-bold text-red-700 mb-2">🚨 Emergency</h2>
        <div className="flex gap-2">
          <input type="text" placeholder="Room number" value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
            className="border rounded p-2 w-32" />
          <button onClick={pressSos}
            className="bg-red-600 text-white px-6 py-2 rounded font-bold hover:bg-red-700">
            PRESS SOS
          </button>
        </div>
      </div>

      {/* Report Incident */}
      <form onSubmit={reportIncident}
        className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-2">
        <input type="number" placeholder="Reported By (user ID)" value={form.reportedBy}
          onChange={(e) => setForm({ ...form, reportedBy: Number(e.target.value) })}
          className="border rounded p-2 w-48" />
        <input type="text" placeholder="Room" value={form.room}
          onChange={(e) => setForm({ ...form, room: e.target.value })}
          className="border rounded p-2 w-32" />
        <input type="text" placeholder="Description" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border rounded p-2 flex-1" />
        <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">
          + Report Incident
        </button>
      </form>

      {/* Incidents List */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-bold mb-3">Incident History</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Room</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Response</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map(i => (
              <tr key={i.id}
                className={`border-t ${i.type === 'sos' ? 'bg-red-50' : ''}`}>
                <td className="p-2">{i.id}</td>
                <td className="p-2">
                  {i.type === 'sos'
                    ? <span className="text-red-600 font-bold">🚨 SOS</span>
                    : <span className="text-orange-600">⚠️ Incident</span>}
                </td>
                <td className="p-2">{i.room}</td>
                <td className="p-2">{i.description}</td>
                <td className="p-2">
                  {i.status === 'open'
                    ? <span className="text-yellow-600 font-bold">⏳ Open</span>
                    : i.status === 'in_progress'
                    ? <span className="text-blue-600 font-bold">🔄 In Progress</span>
                    : <span className="text-green-600 font-bold">✅ Resolved</span>}
                </td>
                <td className="p-2">{i.response || '—'}</td>
              </tr>
            ))}
            {incidents.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">
                No incidents yet.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}