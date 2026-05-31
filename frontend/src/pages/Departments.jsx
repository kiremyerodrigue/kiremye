import { useEffect, useState } from 'react';
import api from '../api';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ DepartementCode: '', DepartementName: '', GrossSalary: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/api/departments')
      .then((response) => setDepartments(response.data.data))
      .catch(() => setMessage('Unable to load departments.'));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/api/departments', form);
      const response = await api.get('/api/departments');
      setDepartments(response.data.data);
      setMessage('Department created successfully.');
      setForm({ DepartementCode: '', DepartementName: '', GrossSalary: '' });
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed to create department.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-semibold text-slate-900">Departments</h2>
        <p className="mt-1 text-sm text-slate-600">View departments and add new records.</p>
      </div>

      {message && <div className="rounded border border-slate-200 bg-slate-50 p-4 text-slate-800">{message}</div>}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Department list</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Gross salary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {departments.map((dept) => (
                  <tr key={dept.DepartementCode}>
                    <td className="px-4 py-3">{dept.DepartementCode}</td>
                    <td className="px-4 py-3">{dept.DepartementName}</td>
                    <td className="px-4 py-3">{dept.GrossSalary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Create department</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Department code</span>
              <input name="DepartementCode" value={form.DepartementCode} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Department name</span>
              <input name="DepartementName" value={form.DepartementName} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Gross salary</span>
              <input name="GrossSalary" value={form.GrossSalary} onChange={handleChange} type="number" step="0.01" className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <button type="submit" className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Save department</button>
          </form>
        </div>
      </div>
    </div>
  );
}
