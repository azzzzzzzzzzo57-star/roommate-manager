import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    const res = await api.get('/safety/incidents');
    setIncidents(res.data);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    const response = prompt('Response message?') || '';
    await api.put(`/safety/incidents/${id}/status`, { status, response });
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">🚨 Manage Incidents</h1>
        <button onClick={() => navigate('/admin')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Room</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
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
                <td className="p-2">
                  {i.status === 'open' && (
                    <button onClick={() => updateStatus(i.id, 'in_progress')}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      Start
                    </button>
                  )}
                  {i.status === 'in_progress' && (
                    <button onClick={() => updateStatus(i.id, 'resolved')}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {incidents.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">
                No incidents.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}