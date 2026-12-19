import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function StudentDashboard() {
  const [user, setUser] = useState({});
  const [stats, setStats] = useState({
    supplies: 0,
    lowStock: 0,
    routines: 0,
    tasks: 0,
    visitors: 0,
    incidents: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(u);

    const loadStats = async () => {
      try {
        const [sup, low, rout, tasks, vis, inc] = await Promise.all([
          api.get('/daily/supplies'),
          api.get('/daily/supplies/low-stock'),
          api.get('/daily/routines'),
          api.get('/daily/tasks'),
          api.get('/visitor/requests'),
          api.get('/safety/incidents')
        ]);
        setStats({
          supplies: sup.data.length,
          lowStock: low.data.length,
          routines: rout.data.length,
          tasks: tasks.data.length,
          visitors: vis.data.length,
          incidents: inc.data.length
        });
      } catch (e) {
        console.error(e);
      }
    };
    loadStats();
  }, []);

  const cards = [
    { label: 'Supplies', value: stats.supplies, color: 'bg-blue-500', path: '/student/supplies' },
    { label: 'Low Stock', value: stats.lowStock, color: 'bg-red-500', path: '/student/supplies' },
    { label: 'Routines', value: stats.routines, color: 'bg-green-500', path: '/student/routines' },
    { label: 'Tasks', value: stats.tasks, color: 'bg-purple-500', path: '/student/routines' },
    { label: 'Visitors', value: stats.visitors, color: 'bg-yellow-500', path: '/student/visitors' },
    { label: 'Incidents', value: stats.incidents, color: 'bg-orange-500', path: '/student/safety' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">👋 Welcome, {user.name || 'Student'}</h1>
        <button
          onClick={() => { localStorage.clear(); navigate('/'); }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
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
          <button onClick={() => navigate('/student/supplies')}
            className="bg-blue-600 text-white px-4 py-2 rounded">Manage Supplies</button>
          <button onClick={() => navigate('/student/routines')}
            className="bg-green-600 text-white px-4 py-2 rounded">Manage Routines</button>
          <button onClick={() => navigate('/student/visitors')}
            className="bg-yellow-600 text-white px-4 py-2 rounded">Visitor Requests</button>
          <button onClick={() => navigate('/student/safety')}
            className="bg-orange-600 text-white px-4 py-2 rounded">Report Incident</button>
          <button onClick={() => navigate('/student/contacts')}
            className="bg-purple-600 text-white px-4 py-2 rounded">Emergency Contacts</button>
        </div>
      </div>
    </div>
  );
}