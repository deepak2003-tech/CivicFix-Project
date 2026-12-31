import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  AlertCircle
} from 'lucide-react';

import api from '../services/api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotifications = async () => {
    try {
      setError('');

      const response = await api.get('/notifications');

      setNotifications(response.data.notifications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load notifications.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === id
            ? { ...item, isRead: true }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update notification.'
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch('/notifications/read-all');

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          isRead: true
        }))
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to mark notifications as read.'
      );
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="bg-white border-b px-5 py-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-blue-700 font-semibold"
          >
            <ArrowLeft size={19} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Notifications
            </h1>

            <p className="text-gray-500 mt-2">
              Stay updated about your reported civic problems.
            </p>

            <p className="text-sm text-blue-700 mt-2">
              {unreadCount} unread notification(s)
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-3 rounded-lg"
            >
              <CheckCheck size={18} />
              Mark All as Read
            </button>
          )}

        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 text-red-700 p-4 rounded-lg mb-5"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (

          <div className="bg-white rounded-xl shadow-sm p-10 text-center">

            <Bell
              size={45}
              className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-xl font-semibold text-slate-900">
              No Notifications Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Updates about your complaints will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {notifications.map((item) => (

              <div
                key={item._id}
                className={`bg-white rounded-xl shadow-sm border p-5 ${
                  item.isRead
                    ? 'border-gray-100'
                    : 'border-blue-200 bg-blue-50/40'
                }`}
              >

                <div className="flex gap-4">

                  <div className="bg-blue-100 text-blue-700 rounded-full p-3 h-fit">
                    <AlertCircle size={22} />
                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="flex flex-wrap justify-between gap-2">

                      <h2 className="font-semibold text-slate-900">
                        {item.title}
                      </h2>

                      {!item.isRead && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full h-fit">
                          New
                        </span>
                      )}

                    </div>

                    <p className="text-gray-600 mt-2">
                      {item.message}
                    </p>

                    <p className="text-xs text-gray-500 mt-3">
                      {formatDate(item.createdAt)}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4">

                      {item.complaintId?._id && (
                        <Link
                          to={`/complaints/${item.complaintId._id}`}
                          className="text-sm text-blue-700 font-semibold"
                        >
                          View Complaint
                        </Link>
                      )}

                      {!item.isRead && (
                        <button
                          onClick={() => markAsRead(item._id)}
                          className="text-sm text-green-700 font-semibold"
                        >
                          Mark as Read
                        </button>
                      )}

                    </div>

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

export default Notifications;
