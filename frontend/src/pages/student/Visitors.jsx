import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Visitors() {
  const [requests, setRequests] = useState([]);
  const [log, setLog] = useState([]);
  const [form, setForm] = useState({ visitorName: '', date: '', host: 1 });
  const navigate = useNavigate();

  const load = async () => {
    const [r, l] = await Promise.all([
      api.get('/visitor/requests'),
      api.get('/visitor/log')
    ]);
    setRequests(r.data);
    setLog(l.data);
  };

  useEffect(() => { load(); }, []);

  const submitRequest = async (e) => {
    e.preventDefault();
    if (!form.visitorName || !form.date) return alert('Fill all fields');
    await api.post('/visitor/requests', { ...form, host: Number(form.host) });
    setForm({ visitorName: '', date: '', host: 1 });
    load();
  };

  const checkIn = async (requestId) => {
    try {
      await api.post(`/visitor/checkin/${requestId}`);
      load();
    } catch (e) {
      alert(e.response?.data?.msg || 'Error');
    }
  };

  const checkOut = async (visitId) => {
    await api.put(`/visitor/checkout/${visitId}`);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">🚪 Visitor Management</h1>
        <button onClick={() => navigate('/student')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      {/* Submit Request */}
      <form onSubmit={submitRequest} className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-2">
        <input type="text" placeholder="Visitor Name" value={form.visitorName}
          onChange={(e) => setForm({ ...form, visitorName: e.target.value })}
          className="border rounded p-2" />
        <input type="datetime-local" value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border rounded p-2" />
        <input type="number" placeholder="Host ID" value={form.host}
          onChange={(e) => setForm({ ...form, host: e.target.value })}
          className="border rounded p-2 w-24" />
        <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded">
          + Submit Request
        </button>
      </form>

      {/* Requests */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="font-bold mb-3">Visitor Requests</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Visitor</th>
              <th className="p-2 text-left">Host</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Decision</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(r => (
              <tr key={r.id} className="border-t">
                <td className="p-2">{r.visitorName}</td>
                <td className="p-2">{r.host}</td>
                <td className="p-2">{new Date(r.date).toLocaleString()}</td>
                <td className="p-2">
                  {r.decision === 'approved'
                    ? <span className="text-green-600 font-bold">✅ Approved</span>
                    : r.decision === 'rejected'
                    ? <span className="text-red-600 font-bold">❌ Rejected</span>
                    : <span className="text-yellow-600">⏳ Pending</span>}
                </td>
                <td className="p-2">
                  {r.decision === 'approved' && (
                    <button onClick={() => checkIn(r.id)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      Check In
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">
                No requests yet.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Visit Log */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-bold mb-3">Visit Log</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Visitor</th>
              <th className="p-2 text-left">Arrival</th>
              <th className="p-2 text-left">Departure</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {log.map(v => (
              <tr key={v.id} className="border-t">
                <td className="p-2">{v.visitorName}</td>
                <td className="p-2">{new Date(v.arrivalTime).toLocaleString()}</td>
                <td className="p-2">{v.departureTime ? new Date(v.departureTime).toLocaleString() : '—'}</td>
                <td className="p-2">
                  {v.status === 'inside'
                    ? <span className="text-yellow-600 font-bold">🏠 Inside</span>
                    : <span className="text-green-600">✅ Left</span>}
                </td>
                <td className="p-2">
                  {v.status === 'inside' && (
                    <button onClick={() => checkOut(v.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                      Check Out
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {log.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">
                No visits yet.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}