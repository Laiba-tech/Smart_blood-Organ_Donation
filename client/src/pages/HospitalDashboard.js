import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/axios';
import toast from 'react-hot-toast';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const HospitalDashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  const loadStatistics = useCallback(async () => {
    try {
      const response = await api.get('/hospital/statistics');
      setStatistics(response.data.data);
    } catch (error) {
      toast.error('Failed to load statistics');
    }
  }, []);

  const loadDonors = useCallback(async () => {
    try {
      const response = await api.get('/donors');
      setDonors(response.data.data);
    } catch (error) {
      toast.error('Failed to load donors');
    }
  }, []);

  const loadRequests = useCallback(async () => {
    try {
      const url = filter === 'all' ? '/hospital/requests' : `/hospital/requests?status=${filter}`;
      const response = await api.get(url);
      setRequests(response.data.data);
    } catch (error) {
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadStatistics();
    loadDonors();
    loadRequests();
  }, [loadStatistics, loadDonors, loadRequests]);

  const verifyDonor = async (donorId) => {
    try {
      const response = await api.put(`/hospital/verify-donor/${donorId}`);
      if (response.data.success) {
        toast.success('Donor verified successfully');
        // Reload donors to get updated verification status
        await loadDonors();
        await loadStatistics();
      }
    } catch (error) {
      console.error('Verification error:', error);
      toast.error(error.response?.data?.message || 'Failed to verify donor');
    }
  };

  const approveRequest = async (requestId) => {
    try {
      await api.put(`/hospital/requests/${requestId}/approve`);
      toast.success('Request approved successfully');
      loadRequests();
      loadStatistics();
    } catch (error) {
      toast.error('Failed to approve request');
    }
  };

  const rejectRequest = async (requestId) => {
    try {
      await api.put(`/hospital/requests/${requestId}/reject`, {
        rejectionReason: 'Rejected by hospital',
      });
      toast.success('Request rejected');
      loadRequests();
      loadStatistics();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const completeRequest = async (requestId) => {
    try {
      await api.put(`/hospital/requests/${requestId}/complete`);
      toast.success('Request completed successfully');
      loadRequests();
      loadStatistics();
      loadDonors();
    } catch (error) {
      toast.error('Failed to complete request');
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
        Hospital Dashboard
      </h1>

      {/* Statistics Cards */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-600 dark:text-gray-400">Total Donors</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {statistics.donors.total}
            </p>
            <p className="text-sm text-green-600 dark:text-green-400">
              {statistics.donors.available} available
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-600 dark:text-gray-400">Total Recipients</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {statistics.recipients.total}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-600 dark:text-gray-400">Total Requests</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {statistics.requests.total}
            </p>
            <p className="text-sm text-yellow-600 dark:text-yellow-400">
              {statistics.requests.pending} pending
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {statistics.requests.completed}
            </p>
            <p className="text-sm text-blue-600 dark:text-blue-400">
              {statistics.requests.approved} approved
            </p>
          </div>
        </div>
      )}

      {/* Charts */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Blood Group Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statistics.bloodGroupDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Organ Type Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statistics.organTypeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ _id, percent }) => `${_id} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {statistics.organTypeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Donors Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Donors ({donors.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Blood Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Organ Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Verified
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {donors.map((donor) => (
                <tr key={donor._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {donor.user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {donor.bloodGroup}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 capitalize">
                    {donor.organType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      donor.availability === 'available'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    }`}>
                      {donor.availability}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {donor.user.isVerified ? (
                      <span className="text-green-600 dark:text-green-400">Yes</span>
                    ) : (
                      <span className="text-yellow-600 dark:text-yellow-400">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {!donor.user.isVerified && (
                      <button
                        onClick={() => verifyDonor(donor._id)}
                        className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300"
                      >
                        Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Requests Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Requests ({requests.length})
          </h2>
          <select
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="space-y-4">
          {requests.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">No requests</p>
          ) : (
            requests.map((request) => (
              <div
                key={request._id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      Request from {request.recipient?.user?.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Donor: {request.donor?.user?.name}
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
                    {request.hospitalNotes && (
                      <p className="text-blue-600 dark:text-blue-400 mt-2">
                        Notes: {request.hospitalNotes}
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
                <div className="flex space-x-2">
                  {request.status === 'pending' && (
                    <>
                      <button
                        onClick={() => approveRequest(request._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectRequest(request._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {request.status === 'approved' && (
                    <button
                      onClick={() => completeRequest(request._id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;

