import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/axios';
import toast from 'react-hot-toast';

const RecipientDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDonors, setShowDonors] = useState(false);
  const [requestForm, setRequestForm] = useState({
    donorId: '',
    message: '',
    urgency: 'medium',
  });

  const loadProfile = useCallback(async () => {
    try {
      const response = await api.get('/recipients/me/profile');
      setProfile(response.data.data);
      setRequestForm((prev) => ({
        ...prev,
        urgency: response.data.data.urgency || 'medium',
      }));
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadRequests = useCallback(async () => {
    try {
      const response = await api.get('/recipients/me/requests');
      setRequests(response.data.data);
    } catch (error) {
      toast.error('Failed to load requests');
    }
  }, []);

  useEffect(() => {
    loadProfile();
    loadRequests();
  }, [loadProfile, loadRequests]);

  const loadDonors = async () => {
    try {
      const response = await api.get('/recipients/me/find-donors');
      setDonors(response.data.data);
      setShowDonors(true);
      toast.success(`Found ${response.data.count} matching donors`);
    } catch (error) {
      toast.error('Failed to load donors');
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!requestForm.donorId) {
      toast.error('Please select a donor');
      return;
    }

    try {
      await api.post('/recipients/me/requests', requestForm);
      toast.success('Request created successfully');
      setRequestForm({ donorId: '', message: '', urgency: profile?.urgency || 'medium' });
      loadRequests();
      setShowDonors(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create request');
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
        Recipient Dashboard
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
              <p className="text-gray-600 dark:text-gray-400">Urgency</p>
              <p className={`font-medium ${
                profile.urgency === 'critical' ? 'text-red-600' :
                profile.urgency === 'high' ? 'text-orange-600' :
                profile.urgency === 'medium' ? 'text-yellow-600' : 'text-green-600'
              }`}>
                {profile.urgency}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Find Donors Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Find Donors
          </h2>
          <button
            onClick={loadDonors}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Search Donors
          </button>
        </div>

        {showDonors && (
          <div className="mt-4">
            {donors.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">
                No matching donors found
              </p>
            ) : (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Available Donors ({donors.length})
                </h3>
                {donors.map((donor) => (
                  <div
                    key={donor._id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {donor.user.name}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          {donor.user.email} | {donor.user.phone}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          {donor.user.address?.city}, {donor.user.address?.state}
                        </p>
                        {donor.distance && (
                          <p className="text-sm text-primary-600 dark:text-primary-400 mt-1">
                            Distance: {donor.distance} km
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          donor.availability === 'available'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}>
                          {donor.availability}
                        </span>
                        {donor.user.isVerified && (
                          <span className="mt-2 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            Verified
                          </span>
                        )}
                        <button
                          onClick={() => setRequestForm({ ...requestForm, donorId: donor._id })}
                          className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                        >
                          Request
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create Request Form */}
      {requestForm.donorId && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Create Donation Request
          </h2>
          <form onSubmit={handleCreateRequest} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
                rows="3"
                value={requestForm.message}
                onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
                placeholder="Optional message to the donor"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Urgency
              </label>
              <select
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
                value={requestForm.urgency}
                onChange={(e) => setRequestForm({ ...requestForm, urgency: e.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Submit Request
              </button>
              <button
                type="button"
                onClick={() => setRequestForm({ donorId: '', message: '', urgency: profile?.urgency || 'medium' })}
                className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* My Requests Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          My Requests ({requests.length})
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
                      Request to {request.donor?.user?.name}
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
                    request.status === 'completed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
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

export default RecipientDashboard;

