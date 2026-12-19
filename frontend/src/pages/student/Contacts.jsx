import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ memberId: 1, name: '', phone: '', relationship: '' });
  const navigate = useNavigate();

  const load = async () => {
    const res = await api.get('/safety/contacts');
    setContacts(res.data);
  };

  useEffect(() => { load(); }, []);

  const addContact = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return alert('Name and phone required');
    await api.post('/safety/contacts', form);
    setForm({ memberId: 1, name: '', phone: '', relationship: '' });
    load();
  };

  const deleteContact = async (id) => {
    if (!confirm('Delete this contact?')) return;
    await api.delete(`/safety/contacts/${id}`);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">📞 Emergency Contacts</h1>
        <button onClick={() => navigate('/student')}
          className="bg-gray-500 text-white px-4 py-2 rounded">← Back</button>
      </div>

      <form onSubmit={addContact}
        className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-2">
        <input type="number" placeholder="Member ID" value={form.memberId}
          onChange={(e) => setForm({ ...form, memberId: Number(e.target.value) })}
          className="border rounded p-2 w-32" />
        <input type="text" placeholder="Contact Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded p-2" />
        <input type="text" placeholder="Phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border rounded p-2" />
        <input type="text" placeholder="Relationship" value={form.relationship}
          onChange={(e) => setForm({ ...form, relationship: e.target.value })}
          className="border rounded p-2" />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">
          + Add Contact
        </button>
      </form>

      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-bold mb-3">Your Contacts</h2>
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">Relationship</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(c => (
              <tr key={c.id} className="border-t">
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.phone}</td>
                <td className="p-2">{c.relationship}</td>
                <td className="p-2">
                  <button onClick={() => deleteContact(c.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {contacts.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">
                No contacts yet. Add one above!
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}