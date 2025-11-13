import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/axios';
import toast from 'react-hot-toast';

const DonorDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availability, setAvailability] = useState('available');

  const loadProfile = useCallback(async () => {
    try {
      const response = await api.get('/donors/me/profile');
      setProfile(response.data.data);
      setAvailability(response.data.data.availability);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadRequests = useCallback(async () => {
    try {
      const response = await api.get('/donors/me/requests');
      setRequests(response.data.data);
    } catch (error) {
      toast.error('Failed to load requests');
    }
  }, []);

  useEffect(() => {
    loadProfile();
    loadRequests();
  }, [loadProfile, loadRequests]);

  const updateAvailability = async (newAvailability) => {
    try {
      await api.put('/donors/me/availability', { availability: newAvailability });
      setAvailability(newAvailability);
      toast.success('Availability updated successfully');
    } catch (error) {
      toast.error('Failed to update availability');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Donor Dashboard
      </h1>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          My Profile
        </h2>
        {profile && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Name</p>
              <p className="text-gray-900 dark:text-white font-medium">
                {profile.user.name}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Email</p>
              <p className="text-gray-900 dark:text-white font-medium">
                {profile.user.email}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Blood Group</p>
              <p className="text-gray-900 dark:text-white font-medium">
                {profile.bloodGroup}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Organ Type</p>
              <p className="text-gray-900 dark:text-white font-medium capitalize">
                {profile.organType}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">City</p>
              <p className="text-gray-900 dark:text-white font-medium">
                {profile.user.address?.city || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Donation Count</p>
              <p className="text-gray-900 dark:text-white font-medium">
                {profile.donationCount}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Verification Status</p>
              <p className={`font-medium ${profile.user.isVerified ? 'text-green-600' : 'text-yellow-600'}`}>
                {profile.user.isVerified ? 'Verified' : 'Pending Verification'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Availability Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Availability Status
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={() => updateAvailability('available')}
            className={`px-6 py-2 rounded-lg font-medium ${
              availability === 'available'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Available
          </button>
          <button
            onClick={() => updateAvailability('unavailable')}
            className={`px-6 py-2 rounded-lg font-medium ${
              availability === 'unavailable'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Unavailable
          </button>
          <button
            onClick={() => updateAvailability('pending')}
            className={`px-6 py-2 rounded-lg font-medium ${
              availability === 'pending'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Pending
          </button>
        </div>
      </div>

      {/* Requests Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Donation Requests ({requests.length})
        </h2>
        {requests.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">No requests yet</p>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request._id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      Request from {request.recipient?.user?.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Blood Group: {request.bloodGroup} | Organ: {request.organType}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Urgency: <span className={`font-medium ${
                        request.urgency === 'critical' ? 'text-red-600' :
                        request.urgency === 'high' ? 'text-orange-600' :
                        request.urgency === 'medium' ? 'text-yellow-600' : 'text-green-600'
                      }`}>{request.urgency}</span>
                    </p>
                    {request.message && (
                      <p className="text-gray-600 dark:text-gray-400 mt-2">
                        {request.message}
                      </p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    request.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    request.status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {request.status}
                  </span>
                </div>
                {request.distance && (
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    Distance: {request.distance} km
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;

