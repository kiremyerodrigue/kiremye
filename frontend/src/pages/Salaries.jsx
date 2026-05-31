import { useEffect, useState } from 'react';
import api from '../api';

export default function Salaries() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employeeNumber: '', TotalDeduction: '', NetSalary: '', month: '' });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([api.get('/api/salaries'), api.get('/api/employees')])
      .then(([salaryResp, employeeResp]) => {
        setSalaries(salaryResp.data.data);
        setEmployees(employeeResp.data.data);
      })
      .catch(() => {
        setMessage('Unable to load salaries or employees.');
      });
  }, []);

  const refreshSalaries = async () => {
    try {
      const response = await api.get('/api/salaries');
      setSalaries(response.data.data);
    } catch (err) {
      setMessage('Unable to refresh salaries.');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (salary) => {
    setEditId(salary.id);
    setForm({
      employeeNumber: salary.employeeNumber,
      TotalDeduction: salary.TotalDeduction,
      NetSalary: salary.NetSalary,
      month: salary.month,
    });
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({ employeeNumber: '', TotalDeduction: '', NetSalary: '', month: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editId) {
        await api.put(`/api/salaries/${editId}`, { TotalDeduction: form.TotalDeduction, NetSalary: form.NetSalary, month: form.month });
        setMessage('Salary record updated successfully.');
        setEditId(null);
      } else {
        await api.post('/api/salaries', form);
        setMessage('Salary record created successfully.');
      }
      setForm({ employeeNumber: '', TotalDeduction: '', NetSalary: '', month: '' });
      refreshSalaries();
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed to save salary record.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this salary record?')) return;
    try {
      await api.delete(`/api/salaries/${id}`);
      setMessage('Salary deleted successfully.');
      refreshSalaries();
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Unable to delete salary.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-semibold text-slate-900">Salaries</h2>
        <p className="mt-1 text-sm text-slate-600">Create and manage salary entries.</p>
      </div>

      {message && <div className="rounded border border-slate-200 bg-slate-50 p-4 text-slate-800">{message}</div>}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Salary list</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Net salary</th>
                  <th className="px-4 py-3">Month</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {salaries.map((salary) => (
                  <tr key={salary.id}>
                    <td className="px-4 py-3">{salary.FirstName} {salary.LastName}</td>
                    <td className="px-4 py-3">{salary.DepartementName}</td>
                    <td className="px-4 py-3">{salary.NetSalary}</td>
                    <td className="px-4 py-3">{salary.month}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button type="button" onClick={() => handleEdit(salary)} className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-500">Edit</button>
                      <button type="button" onClick={() => handleDelete(salary.id)} className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-500">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">{editId ? 'Update salary' : 'Create salary'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Employee</span>
              <select name="employeeNumber" value={form.employeeNumber} onChange={handleChange} disabled={!!editId} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 disabled:opacity-50" required>
                <option value="">Select employee</option>
                {employees.map((employee) => (
                  <option key={employee.employeeNumber} value={employee.employeeNumber}>{employee.FirstName} {employee.LastName}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Total deduction</span>
              <input name="TotalDeduction" value={form.TotalDeduction} onChange={handleChange} type="number" step="0.01" className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Net salary</span>
              <input name="NetSalary" value={form.NetSalary} onChange={handleChange} type="number" step="0.01" className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Month</span>
              <input name="month" value={form.month} onChange={handleChange} placeholder="YYYY-MM" className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <div className="flex gap-2">
              <button type="submit" className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">{editId ? 'Update salary' : 'Save salary'}</button>
              {editId && <button type="button" onClick={handleCancel} className="rounded bg-slate-400 px-4 py-2 text-white hover:bg-slate-300">Cancel</button>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
