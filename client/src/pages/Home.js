import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            🩸 Smart Donation System
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Connecting Donors with Recipients, Saving Lives Together
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/register"
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-lg font-medium"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 border-2 border-primary-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-lg font-medium"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Donors
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Register as a donor and help save lives. Update your availability and respond to urgent requests.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">🏥</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Recipients
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Find matching donors nearby. Request blood or organs and get connected with verified donors.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">⚕️</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Hospitals
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Manage donations, verify donors, approve requests, and track all activities in one place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

