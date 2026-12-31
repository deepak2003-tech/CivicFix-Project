import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  RefreshCw,
  LogOut,
  Search,
  ClipboardList
} from 'lucide-react';

import api from '../services/api';
import ComplaintMap from '../components/ComplaintMap.jsx';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchComplaints = async () => {
    try {
      setError('');

      const response = await api.get('/complaints');

      setComplaints(response.data.complaints || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load complaints.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const updateComplaint = async (complaint) => {
    const newStatus = window.prompt(
      'Enter new status: Pending, In Progress, Resolved, or Rejected',
      complaint.status
    );

    if (!newStatus) return;

    const allowedStatuses = [
      'Pending',
      'In Progress',
      'Resolved',
      'Rejected'
    ];

    if (!allowedStatuses.includes(newStatus)) {
      window.alert('Invalid status selected.');
      return;
    }

    const remarks = window.prompt(
      'Enter remarks for the citizen:',
      complaint.adminRemarks || ''
    );

    if (remarks === null) return;

    try {
      setUpdatingId(complaint._id);

      await api.patch(
        `/complaints/${complaint._id}/status`,
        {
          status: newStatus,
          adminRemarks: remarks
        }
      );

      await fetchComplaints();
      window.alert('Complaint updated successfully.');
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
        'Unable to update complaint.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesStatus =
      filter === 'All' || complaint.status === filter;

    const searchText = search.toLowerCase();

    const matchesSearch =
      complaint.title?.toLowerCase().includes(searchText) ||
      complaint.complaintId?.toLowerCase().includes(searchText) ||
      complaint.category?.toLowerCase().includes(searchText);

    return matchesStatus && matchesSearch;
  });

  const counts = {
    All: complaints.length,
    Pending: complaints.filter((c) => c.status === 'Pending').length,
    'In Progress': complaints.filter((c) => c.status === 'In Progress').length,
    Resolved: complaints.filter((c) => c.status === 'Resolved').length,
    Rejected: complaints.filter((c) => c.status === 'Rejected').length
  };

  const statusStyle = {
    Pending: 'bg-yellow-100 text-yellow-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    Resolved: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800'
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="bg-slate-900 text-white px-5 py-5">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">

          <div className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-green-400" />

            <div>
              <h1 className="text-xl font-bold">
                CivicFix Admin
              </h1>

              <p className="text-sm text-slate-300">
                Complaint Management Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm">
              {user?.name || 'Administrator'}
            </span>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              All Complaints
            </h2>

            <p className="text-gray-500 mt-1">
              Review and manage citizen reports.
            </p>
          </div>

          <button
            onClick={fetchComplaints}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white px-4 py-3 rounded-lg"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">

          {Object.entries(counts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`bg-white rounded-xl p-5 text-left border-2 ${
                filter === status
                  ? 'border-blue-600'
                  : 'border-transparent'
              }`}
            >
              <p className="text-sm text-gray-500">
                {status}
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-2">
                {count}
              </p>
            </button>
          ))}

        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
                Complaint Locations
            </h2>

            <ComplaintMap
                complaints={complaints}
                height="450px"
            />
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 mb-6">

          <label className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3">
            <Search size={19} className="text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by complaint ID, title or category..."
              className="w-full outline-none"
            />
          </label>

        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-5">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading complaints...
          </div>
        ) : filteredComplaints.length === 0 ? (

          <div className="bg-white rounded-xl p-10 text-center">

            <ClipboardList
              size={42}
              className="mx-auto text-gray-400 mb-3"
            />

            <h3 className="font-semibold text-lg">
              No Complaints Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing the filter or search term.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {filteredComplaints.map((complaint) => (

              <div
                key={complaint._id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
              >

                <div className="flex flex-wrap justify-between gap-4">

                  <div className="flex-1 min-w-0">

                    <p className="text-xs text-gray-500">
                      {complaint.complaintId}
                    </p>

                    <h3 className="font-bold text-lg text-slate-900 mt-1">
                      {complaint.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {complaint.category}
                    </p>

                    <p className="text-sm text-gray-600 mt-3">
                      {complaint.description}
                    </p>

                    <p className="text-xs text-gray-500 mt-3">
                      Submitted: {new Date(complaint.createdAt).toLocaleString('en-IN')}
                    </p>

                    {complaint.userId?.name && (
                      <p className="text-sm text-gray-600 mt-2">
                        Citizen: {complaint.userId.name}
                      </p>
                    )}

                  </div>

                  <div className="flex flex-col items-start gap-3">

                    <span
                      className={`px-3 py-2 rounded-full text-xs font-semibold ${
                        statusStyle[complaint.status] ||
                        'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {complaint.status}
                    </span>

                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="text-sm text-blue-700 font-semibold"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => updateComplaint(complaint)}
                      disabled={updatingId === complaint._id}
                      className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm px-4 py-2 rounded-lg"
                    >
                      {updatingId === complaint._id
                        ? 'Updating...'
                        : 'Update Status'}
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
};

export default AdminDashboard;
