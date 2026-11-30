import React, { useState, useEffect } from 'react';
import { X, Calendar, Download, CheckCircle2, Search, RefreshCw } from 'lucide-react';

export default function AdminBookingsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filtered = bookings.filter((b) => {
    const term = searchTerm.toLowerCase();
    return (
      b.id?.toLowerCase().includes(term) ||
      b.customerName?.toLowerCase().includes(term) ||
      b.serviceName?.toLowerCase().includes(term) ||
      b.paymentId?.toLowerCase().includes(term)
    );
  });

  const exportToCSV = () => {
    if (bookings.length === 0) return;
    const headers = ['Booking ID', 'Date', 'Time', 'Customer', 'Phone', 'Service', 'Therapist', 'Amount (INR)', 'Payment ID', 'Status'];
    const rows = bookings.map(b => [
      b.id,
      b.date,
      b.timeSlot,
      `"${b.customerName}"`,
      `"${b.customerPhone}"`,
      `"${b.serviceName}"`,
      `"${b.therapist}"`,
      b.amount,
      b.paymentId,
      b.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aura_spa_bookings_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border border-sage-200 my-8">
        <div className="bg-gradient-to-r from-sage-900 via-sage-800 to-sage-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-sage-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-400/20 border border-gold-400/40 flex items-center justify-center text-gold-300">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">Appointment & Payment Records</h3>
              <p className="text-xs text-sage-300">All confirmed appointments synchronized with Razorpay</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-sage-400 hover:text-white rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-spa-50 border-b border-sage-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-sage-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name, ID, service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-sage-300 rounded-xl pl-9 pr-3 py-2 text-xs text-sage-900 focus:outline-none focus:ring-1 focus:ring-sage-600"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={fetchBookings}
              className="px-3 py-2 rounded-xl border border-sage-300 bg-white hover:bg-sage-100 text-sage-700 text-xs font-medium flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={exportToCSV}
              disabled={bookings.length === 0}
              className="px-4 py-2 rounded-xl bg-sage-800 hover:bg-sage-900 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {loading ? (
            <div className="py-20 text-center text-sage-500 text-sm">
              <div className="w-6 h-6 border-2 border-sage-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              Loading appointments...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-sage-500 text-sm space-y-2">
              <Calendar className="w-10 h-10 text-sage-300 mx-auto" />
              <p className="font-medium text-sage-700">No appointments recorded yet.</p>
              <p className="text-xs text-sage-500">Bookings made with Razorpay will appear here in real time.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sage-100/70 text-sage-800 uppercase tracking-wider text-[10px] font-semibold sticky top-0">
                  <tr>
                    <th className="py-3 px-4">Booking ID</th>
                    <th className="py-3 px-4">Guest Details</th>
                    <th className="py-3 px-4">Ritual / Service</th>
                    <th className="py-3 px-4">Date & Slot</th>
                    <th className="py-3 px-4">Therapist</th>
                    <th className="py-3 px-4">Paid Amount</th>
                    <th className="py-3 px-4">Razorpay Payment ID</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-100">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-spa-50/80 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-sage-900">{item.id}</td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-sage-900">{item.customerName}</div>
                        <div className="text-[11px] text-sage-500">{item.customerPhone}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-sage-900">{item.serviceName}</div>
                        <div className="text-[10px] text-sage-500">{item.duration}</div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-medium text-sage-900">{item.date}</div>
                        <div className="text-[10px] text-sage-500">{item.timeSlot}</div>
                      </td>
                      <td className="py-3 px-4 text-sage-700">{item.therapist}</td>
                      <td className="py-3 px-4 font-bold text-sage-900">₹{item.amount}</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-sage-600">{item.paymentId}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" /> CONFIRMED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="p-4 bg-spa-50 border-t border-sage-200 flex justify-between items-center text-xs text-sage-600">
          <span>Total Records: {filtered.length} appointment(s)</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-sage-800 text-white font-medium hover:bg-sage-900 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
