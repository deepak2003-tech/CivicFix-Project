import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  ClipboardList,
  Clock,
  CheckCircle,
  Bell,
  MapPin,
  RefreshCw,
  LogOut
} from 'lucide-react';

import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setError('');

      const [complaintResponse, notificationResponse] =
        await Promise.all([
          api.get('/complaints/my'),
          api.get('/notifications')
        ]);

      setComplaints(complaintResponse.data.complaints || []);
      setUnreadCount(notificationResponse.data.unreadCount || 0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load dashboard information.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const pendingCount = complaints.filter(
    (item) => item.status === 'Pending'
  ).length;

  const progressCount = complaints.filter(
    (item) => item.status === 'In Progress'
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === 'Resolved'
  ).length;

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    Resolved: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800'
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">

          <Link to="/" className="flex items-center gap-2 text-blue-700 font-bold text-xl">
            <MapPin size={25} />
            CivicFix
          </Link>

          <div className="flex items-center gap-4">

            <Link
              to="/notifications"
              className="relative text-gray-600 hover:text-blue-700"
              aria-label="Notifications"
            >
              <Bell size={23} />
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1.5">
                  {unreadCount}
                </span>
              )}
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600"
            >
              <LogOut size={19} />
              Logout
            </button>

          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-10">

        <div className="flex flex-wrap justify-between items-center gap-5 mb-9">

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome, {user?.name || 'Citizen'}!
            </h1>

            <p className="text-gray-500 mt-2">
              Track your reports and help improve your community.
            </p>
          </div>

          <Link
            to="/report"
            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg flex items-center gap-2 font-semibold"
          >
            <PlusCircle size={20} />
            Report a Problem
          </Link>

        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
            {error}
            <button
              onClick={fetchDashboardData}
              className="ml-3 underline font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <div className="bg-white rounded-xl shadow-sm p-6">
            <ClipboardList className="text-blue-700 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Total Complaints</p>
            <p className="text-3xl font-bold mt-1">{complaints.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <Clock className="text-yellow-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Pending</p>
            <p className="text-3xl font-bold mt-1">{pendingCount}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <RefreshCw className="text-blue-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">In Progress</p>
            <p className="text-3xl font-bold mt-1">{progressCount}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <CheckCircle className="text-green-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Resolved</p>
            <p className="text-3xl font-bold mt-1">{resolvedCount}</p>
          </div>

        </div>

        <section className="bg-white rounded-xl shadow-sm p-6">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              My Recent Complaints
            </h2>

            <button
              onClick={fetchDashboardData}
              className="text-blue-700 flex items-center gap-2 text-sm font-medium"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {complaints.length === 0 ? (

            <div className="text-center py-12">
              <ClipboardList className="mx-auto text-gray-300 mb-4" size={48} />

              <h3 className="text-lg font-semibold text-gray-700">
                No complaints yet
              </h3>

              <p className="text-gray-500 mt-2">
                Report your first civic problem to get started.
              </p>

              <Link
                to="/report"
                className="inline-block mt-5 bg-blue-700 text-white px-5 py-3 rounded-lg"
              >
                Submit First Complaint
              </Link>
            </div>

          ) : (

            <div className="space-y-4">

              {complaints.map((complaint) => (

                <div
                  key={complaint._id}
                  className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-4"
                >

                  <div className="flex-1">

                    <h3 className="font-semibold text-slate-900">
                      {complaint.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      ID: {complaint.complaintId}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Category: {complaint.category}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Submitted: {new Date(complaint.createdAt).toLocaleDateString()}
                    </p>

                  </div>

                  <div className="flex flex-wrap items-center gap-3">

                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[complaint.status] || 'bg-gray-100 text-gray-700'}`}>
                      {complaint.status}
                    </span>

                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="text-blue-700 font-semibold text-sm hover:underline"
                    >
                      View Details
                    </Link>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
};

export default Dashboard;
