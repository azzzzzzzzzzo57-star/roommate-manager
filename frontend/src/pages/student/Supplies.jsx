import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Supplies() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', quantity: 0, unit: '', threshold: 2 });
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get('/daily/supplies');
      setItems(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { load(); }, []);

  const addItem = async (e) => {
    e.preventDefault();
    if (!form.name) return alert('Name is required');
    await api.post('/daily/supplies', form);
    setForm({ name: '', quantity: 0, unit: '', threshold: 2 });
    load();
  };

  const updateQty = async (id, qty) => {
    await api.put(`/daily/supplies/${id}`, { quantity: Number(qty) });
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">📦 Supplies</h1>
        <button onClick={() => navigate('/student')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      {/* إضافة مستلزم */}
      <form onSubmit={addItem} className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-2">
        <input type="text" placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded p-2" />
        <input type="number" placeholder="Qty" value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
          className="border rounded p-2 w-24" />
        <input type="text" placeholder="Unit" value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          className="border rounded p-2 w-24" />
        <input type="number" placeholder="Threshold" value={form.threshold}
          onChange={(e) => setForm({ ...form, threshold: Number(e.target.value) })}
          className="border rounded p-2 w-28" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Item
        </button>
      </form>

      {/* الجدول */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Quantity</th>
              <th className="p-3 text-left">Unit</th>
              <th className="p-3 text-left">Threshold</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}
                className={`border-t ${item.quantity <= item.threshold ? 'bg-red-50' : ''}`}>
                <td className="p-3">{item.name}</td>
                <td className="p-3">
                  <input type="number" value={item.quantity}
                    onChange={(e) => updateQty(item.id, e.target.value)}
                    className="border rounded p-1 w-20" />
                </td>
                <td className="p-3">{item.unit}</td>
                <td className="p-3">{item.threshold}</td>
                <td className="p-3">
                  {item.quantity <= item.threshold
                    ? <span className="text-red-600 font-bold">⚠️ LOW STOCK</span>
                    : <span className="text-green-600">OK</span>}
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">
                No supplies yet. Add one above!
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}