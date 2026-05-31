import { useState } from 'react';
import api from '../api';

export default function Reports() {
  const [month, setMonth] = useState('');
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');

  const handlePrint = () => {
    if (!rows.length) return;
    window.print();
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    setMessage('');
    setRows([]);

    try {
      const response = await api.get(`/api/reports/monthly-payroll/${encodeURIComponent(month)}`);
      setRows(response.data.data);
      if (!response.data.data.length) {
        setMessage('No records found for that month.');
      }
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Unable to load report.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-semibold text-slate-900">Monthly payroll report</h2>
        <p className="mt-1 text-sm text-slate-600">Search by month and view net salary totals.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Generate report</h3>
          <form onSubmit={handleSearch} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Month</span>
              <input value={month} onChange={(e) => setMonth(e.target.value)} placeholder="YYYY-MM" className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2" required />
            </label>
            <button type="submit" className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Load report</button>
          </form>
          {message && <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4 text-slate-800">{message}</div>}
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Report summary</h3>
              <p className="text-sm text-slate-600">View payroll results for the selected month.</p>
            </div>
            <button
              type="button"
              onClick={handlePrint}
              disabled={!rows.length}
              className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              Print report
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="mb-4 text-xl font-semibold text-slate-900">Payroll details</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Position</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Net salary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row, index) => (
                <tr key={index}>
                  <td className="px-4 py-3">{row.FirstName} {row.LastName}</td>
                  <td className="px-4 py-3">{row.Position || '-'}</td>
                  <td className="px-4 py-3">{row.Department}</td>
                  <td className="px-4 py-3">{row.NetSalary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
