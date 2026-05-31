import { useEffect, useState } from 'react';
import api from '../api';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    employeeNumber: '',
    firstName: '',
    lastName: '',
    position: '',
    address: '',
    telephone: '',
    gender: '',
    hiredDate: '',
    departmentCode: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([api.get('/api/employees'), api.get('/api/departments')])
      .then(([employeeResp, deptResp]) => {
        setEmployees(employeeResp.data.data);
        setDepartments(deptResp.data.data);
      })
      .catch(() => {
        setMessage('Unable to load employees or departments.');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/api/employees', form);
      setMessage('Employee created successfully.');
      const response = await api.get('/api/employees');
      setEmployees(response.data.data);
      setForm({ employeeNumber: '', firstName: '', lastName: '', position: '', address: '', telephone: '', gender: '', hiredDate: '', departmentCode: '' });
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed to create employee.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-semibold text-slate-900">Employees</h2>
        <p className="mt-1 text-sm text-slate-600">Create and view employee records.</p>
      </div>

      {message && <div className="rounded border border-slate-200 bg-slate-50 p-4 text-slate-800">{message}</div>}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Employee list</h3>
          {loading ? (
            <p>Loading employees...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Position</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Hired</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {employees.map((employee) => (
                    <tr key={employee.employeeNumber}>
                      <td className="px-4 py-3">{employee.employeeNumber}</td>
                      <td className="px-4 py-3">{employee.FirstName} {employee.LastName}</td>
                      <td className="px-4 py-3">{employee.Position || '-'}</td>
                      <td className="px-4 py-3">{employee.DepartementName || employee.DepartementCode}</td>
                      <td className="px-4 py-3">{employee.hiredDate || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Create employee</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Employee number</span>
                <input name="employeeNumber" value={form.employeeNumber} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">First name</span>
                <input name="firstName" value={form.firstName} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Last name</span>
                <input name="lastName" value={form.lastName} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Position</span>
                <input name="position" value={form.position} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Department</span>
                <select name="departmentCode" value={form.departmentCode} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required>
                  <option value="">Select department</option>
                  {departments.map((dept) => (
                    <option key={dept.DepartementCode} value={dept.DepartementCode}>{dept.DepartementName}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Hired date</span>
                <input name="hiredDate" type="date" value={form.hiredDate} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Telephone</span>
                <input name="telephone" value={form.telephone} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Gender</span>
                <input name="gender" value={form.gender} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Address</span>
              <input name="address" value={form.address} onChange={handleChange} className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" />
            </label>
            <button type="submit" className="rounded bg-yellow-900 px-4 py-2 text-white hover:bg-yellow-700">Save employee</button>
          </form>
        </div>
      </div>
    </div>
  );
}
