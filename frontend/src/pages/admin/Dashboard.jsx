import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const [user, setUser] = useState({});
  const [stats, setStats] = useState({
    pendingVisitors: 0,
    openIncidents: 0,
    totalSupplies: 0,
    totalRoutines: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(u);

    const load = async () => {
      try {
        const [vis, inc, sup, rout] = await Promise.all([
          api.get('/visitor/requests'),
          api.get('/safety/incidents'),
          api.get('/daily/supplies'),
          api.get('/daily/routines')
        ]);
        setStats({
          pendingVisitors: vis.data.filter(r => r.decision === 'pending').length,
          openIncidents: inc.data.filter(i => i.status === 'open').length,
          totalSupplies: sup.data.length,
          totalRoutines: rout.data.length
        });
      } catch (e) { console.error(e); }
    };
    load();
  }, []);

  const cards = [
    { label: 'Pending Visitor Approvals', value: stats.pendingVisitors, color: 'bg-yellow-500', path: '/admin/visitors' },
    { label: 'Open Incidents', value: stats.openIncidents, color: 'bg-red-500', path: '/admin/incidents' },
    { label: 'Total Supplies', value: stats.totalSupplies, color: 'bg-blue-500', path: '/admin/visitors' },
    { label: 'Total Routines', value: stats.totalRoutines, color: 'bg-green-500', path: '/admin/visitors' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">🛡️ Admin Dashboard — {user.name}</h1>
        <button
          onClick={() => { localStorage.clear(); navigate('/'); }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {cards.map(c => (
          <div
            key={c.label}
            onClick={() => navigate(c.path)}
            className={`${c.color} text-white p-6 rounded-lg cursor-pointer hover:opacity-90`}
          >
            <p className="text-sm">{c.label}</p>
            <p className="text-4xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => navigate('/admin/visitors')}
            className="bg-yellow-600 text-white px-4 py-2 rounded">Review Visitor Requests</button>
          <button onClick={() => navigate('/admin/incidents')}
            className="bg-red-600 text-white px-4 py-2 rounded">Manage Incidents</button>
        </div>
      </div>
    </div>
  );
}