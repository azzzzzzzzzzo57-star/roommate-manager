import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Routines() {
  const [routines, setRoutines] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ taskName: '', frequency: 'weekly', dueTime: '20:00', rotationList: [] });
  const navigate = useNavigate();

  const load = async () => {
    const [r, t] = await Promise.all([
      api.get('/daily/routines'),
      api.get('/daily/tasks')
    ]);
    setRoutines(r.data);
    setTasks(t.data);
  };

  useEffect(() => { load(); }, []);

  const addRoutine = async (e) => {
    e.preventDefault();
    if (!form.taskName) return alert('Task name is required');
    await api.post('/daily/routines', {
      ...form,
      rotationList: form.rotationList ? form.rotationList.split(',').map(x => Number(x.trim())) : []
    });
    setForm({ taskName: '', frequency: 'weekly', dueTime: '20:00', rotationList: [] });
    load();
  };

  const completeTask = async (id) => {
    await api.put(`/daily/tasks/${id}/complete`);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">🧹 Routines & Tasks</h1>
        <button onClick={() => navigate('/student')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      {/* إضافة روتين */}
      <form onSubmit={addRoutine} className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-2">
        <input type="text" placeholder="Task Name" value={form.taskName}
          onChange={(e) => setForm({ ...form, taskName: e.target.value })}
          className="border rounded p-2" />
        <select value={form.frequency}
          onChange={(e) => setForm({ ...form, frequency: e.target.value })}
          className="border rounded p-2">
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <input type="time" value={form.dueTime}
          onChange={(e) => setForm({ ...form, dueTime: e.target.value })}
          className="border rounded p-2" />
        <input type="text" placeholder="Rotation (user IDs, e.g. 1,2)"
          value={form.rotationList}
          onChange={(e) => setForm({ ...form, rotationList: e.target.value })}
          className="border rounded p-2 w-48" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          + Add Routine
        </button>
      </form>

      {/* Routines */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="font-bold mb-3">Routines</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Task</th>
              <th className="p-2 text-left">Frequency</th>
              <th className="p-2 text-left">Due Time</th>
              <th className="p-2 text-left">Rotation</th>
            </tr>
          </thead>
          <tbody>
            {routines.map(r => (
              <tr key={r.id} className="border-t">
                <td className="p-2">{r.taskName}</td>
                <td className="p-2">{r.frequency}</td>
                <td className="p-2">{r.dueTime}</td>
                <td className="p-2">{JSON.stringify(r.rotationList)}</td>
              </tr>
            ))}
            {routines.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">
                No routines yet.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Tasks */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-bold mb-3">Tasks</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Routine ID</th>
              <th className="p-2 text-left">Assignee</th>
              <th className="p-2 text-left">Due At</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(t => (
              <tr key={t.id}
                className={`border-t ${t.status === 'overdue' ? 'bg-red-50' : ''}`}>
                <td className="p-2">{t.id}</td>
                <td className="p-2">{t.routineId}</td>
                <td className="p-2">{t.assignee}</td>
                <td className="p-2">{new Date(t.dueAt).toLocaleString()}</td>
                <td className="p-2">
                  {t.status === 'completed'
                    ? <span className="text-green-600 font-bold">✅ Done</span>
                    : t.status === 'overdue'
                    ? <span className="text-red-600 font-bold">⚠️ Overdue</span>
                    : <span className="text-yellow-600">⏳ Pending</span>}
                </td>
                <td className="p-2">
                  {t.status === 'pending' && (
                    <button onClick={() => completeTask(t.id)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">
                No tasks yet. Add a routine to generate tasks.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}