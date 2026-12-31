
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Camera,
  ArrowLeft,
  Upload,
  Navigation
} from 'lucide-react';

import api from '../services/api';

const ReportComplaint = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    address: '',
    latitude: '',
    longitude: ''
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a JPEG, PNG or WebP image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5 MB.');
      return;
    }

    setError('');
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('GPS location is not supported by your browser.');
      return;
    }

    setLocationLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((previous) => ({
          ...previous,
          latitude: String(position.coords.latitude),
          longitude: String(position.coords.longitude)
        }));

        setLocationLoading(false);
      },
      () => {
        setError(
          'Unable to get your location. Allow location permission and try again.'
        );
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      formData.latitude === '' ||
      formData.longitude === ''
    ) {
      setError('Please capture your GPS location before submitting.');
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (photo) {
      data.append('photo', photo);
    }

    try {
      setLoading(true);

      await api.post('/complaints', data);

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to submit complaint. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="bg-white border-b px-5 py-4">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-blue-700 font-semibold"
          >
            <ArrowLeft size={19} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-10">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Report a Civic Problem
          </h1>

          <p className="text-gray-500 mt-2">
            Help improve your community by reporting a public issue.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 md:p-8 space-y-6"
        >

          {error && (
            <div
              role="alert"
              className="bg-red-50 text-red-700 p-3 rounded-lg text-sm"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="category"
              className="block text-sm font-semibold mb-2"
            >
              Problem Category *
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a category</option>
              <option value="Potholes">Road & Potholes</option>
              <option value="Garbage">Garbage & Waste</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Drainage">Drainage</option>
              <option value="Street Lights">Street Lights</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold mb-2"
            >
              Problem Title *
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Large pothole near main road"
              maxLength={120}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold mb-2"
            >
              Problem Description *
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the problem in detail..."
              rows={5}
              maxLength={2000}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-3">
              Upload Problem Photo (Optional)
            </label>

            <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500">

              <Camera size={35} className="text-blue-700 mb-3" />

              <span className="font-semibold text-gray-700">
                Take a photo or choose from gallery
              </span>

              <span className="text-xs text-gray-500 mt-2">
                JPEG, PNG or WebP — Maximum 5 MB
              </span>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                capture="environment"
                onChange={handlePhotoChange}
                className="hidden"
              />

            </label>

            {photoPreview && (
              <div className="mt-4">
                <img
                  src={photoPreview}
                  alt="Complaint preview"
                  className="w-full max-h-64 object-cover rounded-lg"
                />

                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(photoPreview);
                    setPhoto(null);
                    setPhotoPreview('');
                  }}
                  className="text-red-600 text-sm mt-2"
                >
                  Remove Photo
                </button>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="address"
              className="block text-sm font-semibold mb-2"
            >
              Problem Address (Optional)
            </label>

            <input
              id="address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter street, area or landmark"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-blue-50 rounded-xl p-5">

            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <MapPin size={20} className="text-blue-700" />
              GPS Location *
            </h3>

            <p className="text-sm text-gray-600 mt-2">
              Capture your current location so authorities can find the reported problem.
            </p>

            <button
              type="button"
              onClick={getLocation}
              disabled={locationLoading}
              className="mt-4 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white px-4 py-3 rounded-lg flex items-center gap-2"
            >
              <Navigation size={18} />
              {locationLoading
                ? 'Getting Location...'
                : 'Use My Current Location'}
            </button>

            {formData.latitude !== '' && (
              <p className="text-sm text-green-700 mt-3 break-all">
                Location captured: {formData.latitude}, {formData.longitude}
              </p>
            )}

          </div>

          <button
            type="submit"
            disabled={loading || locationLoading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2"
          >
            <Upload size={20} />
            {loading ? 'Submitting Complaint...' : 'Submit Complaint'}
          </button>

        </form>

      </main>

    </div>
  );
};

export default ReportComplaint;
