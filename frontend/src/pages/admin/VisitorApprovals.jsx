import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function VisitorApprovals() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    const res = await api.get('/visitor/requests');
    setRequests(res.data);
  };

  useEffect(() => { load(); }, []);

  const decide = async (id, decision) => {
    const reason = decision === 'rejected' ? prompt('Reason for rejection?') || '' : '';
    await api.put(`/visitor/requests/${id}/decide`, { decision, reason });
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">✅ Visitor Request Approvals</h1>
        <button onClick={() => navigate('/admin')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Visitor</th>
              <th className="p-2 text-left">Host</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Decision</th>
              <th className="p-2 text-left">Actions</th>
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
                    : <span className="text-yellow-600 font-bold">⏳ Pending</span>}
                </td>
                <td className="p-2">
                  {r.decision === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => decide(r.id, 'approved')}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                        Approve
                      </button>
                      <button onClick={() => decide(r.id, 'rejected')}
                        className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">
                No requests.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}