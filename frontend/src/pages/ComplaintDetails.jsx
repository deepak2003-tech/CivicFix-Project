import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  ClipboardList,
  Image as ImageIcon
} from 'lucide-react';

import api from '../services/api';

const ComplaintDetails = () => {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await api.get(`/complaints/${id}`);

        setComplaint(response.data.complaint);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load complaint details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id]);

  const getStatusStyle = (status) => {
    const styles = {
      Pending: 'bg-yellow-100 text-yellow-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      Resolved: 'bg-green-100 text-green-800',
      Rejected: 'bg-red-100 text-red-800'
    };

    return styles[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-gray-500">Loading complaint details...</p>
      </div>
    );
  }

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

        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Complaint Details
        </h1>

        <p className="text-gray-500 mb-8">
          View the information and latest status of your reported problem.
        </p>

        {error ? (
          <div className="bg-red-50 text-red-700 rounded-xl p-5">
            {error}
          </div>
        ) : !complaint ? (
          <div className="bg-white rounded-xl p-8 text-center">
            Complaint details were not found.
          </div>
        ) : (

          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 space-y-7">

            <div className="flex flex-wrap justify-between items-center gap-3">

              <div>
                <p className="text-sm text-gray-500">
                  Complaint ID
                </p>

                <h2 className="text-xl font-bold text-slate-900">
                  {complaint.complaintId}
                </h2>
              </div>

              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(complaint.status)}`}
              >
                {complaint.status}
              </span>

            </div>

            <hr />

            <section>
              <h3 className="text-sm text-gray-500 mb-1">
                Problem Title
              </h3>

              <p className="text-lg font-semibold text-slate-900">
                {complaint.title}
              </p>
            </section>

            <section>
              <h3 className="text-sm text-gray-500 mb-1">
                Category
              </h3>

              <p className="font-medium text-slate-800">
                {complaint.category}
              </p>
            </section>

            <section>
              <h3 className="text-sm text-gray-500 mb-2">
                Description
              </h3>

              <p className="text-gray-700 whitespace-pre-wrap">
                {complaint.description}
              </p>
            </section>

            <section>
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                <ImageIcon size={19} />
                Problem Photo
              </h3>

              {complaint.imageUrl ? (
                <img
                  src={complaint.imageUrl}
                  alt="Reported civic problem"
                  className="w-full max-h-96 object-contain bg-gray-50 rounded-xl"
                />
              ) : (
                <p className="text-sm text-gray-500">
                  No photo was uploaded.
                </p>
              )}
            </section>

            <section>
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                <MapPin size={19} />
                Reported Location
              </h3>

              <p className="text-gray-700">
                {complaint.address || 'Address not provided'}
              </p>

              <p className="text-sm text-gray-500 mt-2 break-all">
                Latitude: {complaint.latitude}
                <br />
                Longitude: {complaint.longitude}
              </p>

              {Number.isFinite(Number(complaint.latitude)) &&
                Number.isFinite(Number(complaint.longitude)) && (
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${encodeURIComponent(complaint.latitude)}&mlon=${encodeURIComponent(complaint.longitude)}#map=17/${encodeURIComponent(complaint.latitude)}/${encodeURIComponent(complaint.longitude)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-3 text-blue-700 font-semibold text-sm"
                  >
                    View on OpenStreetMap
                  </a>
                )}
            </section>

            <section>
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                <ClipboardList size={19} />
                Status Information
              </h3>

              <div className="bg-slate-50 rounded-xl p-4 space-y-3">

                <p className="text-sm text-gray-600">
                  Current Status:
                  <strong className="text-slate-900 ml-2">
                    {complaint.status}
                  </strong>
                </p>

                <p className="text-sm text-gray-600">
                  Admin Remarks:
                </p>

                <p className="text-gray-800">
                  {complaint.adminRemarks || 'No remarks provided yet.'}
                </p>

                {complaint.resolvedAt && (
                  <p className="text-sm text-green-700">
                    Resolved on: {formatDate(complaint.resolvedAt)}
                  </p>
                )}

              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                <CalendarDays size={19} />
                Submission Date
              </h3>

              <p className="text-gray-600">
                {formatDate(complaint.createdAt)}
              </p>
            </section>

          </div>

        )}

      </main>

    </div>
  );
};

export default ComplaintDetails;
