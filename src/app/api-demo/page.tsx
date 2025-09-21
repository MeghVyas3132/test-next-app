'use client';

import { useState } from 'react';

interface ApiResponse {
  message: string;
  timestamp: string;
  data?: any;
}

export default function ApiDemo() {
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const makeApiCall = async (endpoint: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/${endpoint}`);
      const data = await response.json();
      setResponse(data);
    } catch (error) {
      setResponse({
        message: 'Error occurred while fetching data',
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">API Demo</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Endpoints</h2>
        <div className="space-y-4">
          <button
            onClick={() => makeApiCall('hello')}
            className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <p className="font-medium text-indigo-600">GET /api/hello</p>
            <p className="text-sm text-gray-600">Basic greeting endpoint</p>
          </button>
          
          <button
            onClick={() => makeApiCall('time')}
            className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <p className="font-medium text-indigo-600">GET /api/time</p>
            <p className="text-sm text-gray-600">Current server time</p>
          </button>
          
          <button
            onClick={() => makeApiCall('random')}
            className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <p className="font-medium text-indigo-600">GET /api/random</p>
            <p className="text-sm text-gray-600">Random data generation</p>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
        </div>
      ) : response && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Response</h2>
          <pre className="bg-gray-50 p-4 rounded-lg overflow-auto">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}