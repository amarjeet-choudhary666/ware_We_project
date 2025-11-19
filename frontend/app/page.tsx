'use client';

import { useState, useEffect } from 'react';

interface HistoryItem {
  id: number;
  method: string;
  url: string;
  headers?: Record<string, string>;
  body?: string;
  response: string;
  statusCode: number;
  timestamp: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function Home() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://ware-we-project.onrender.com';
  
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState('');
  const [body, setBody] = useState('');
  const [response, setResponse] = useState('');
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'body' | 'headers'>('body');
  const [responseTab, setResponseTab] = useState<'pretty' | 'raw'>('pretty');

  const sendRequest = async () => {
    setLoading(true);
    try {
      const parsedHeaders = headers ? JSON.parse(headers) : {};
      const res = await fetch(`${API_URL}/api/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          method,
          url,
          headers: parsedHeaders,
          body,
        }),
      });
      const data = await res.json();
      setResponse(JSON.stringify(data.data || data.error, null, 2));
      setStatusCode(data.status || data.historyId ? 200 : 500);
      fetchHistory(); // Refresh history
    } catch (error) {
      setResponse('Error: ' + (error as Error).message);
      setStatusCode(500);
    }
    setLoading(false);
  };

  const fetchHistory = async (page = 1) => {
    try {
      const res = await fetch(`${API_URL}/api/history?page=${page}&limit=10`);
      const data = await res.json();
      setHistory(data.data);
      setPagination(data.pagination);
      setCurrentPage(page);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setMethod(item.method);
    setUrl(item.url);
    setHeaders(item.headers ? JSON.stringify(item.headers, null, 2) : '');
    setBody(item.body || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getMethodColor = (m: string) => {
    switch (m) {
      case 'GET': return 'text-green-600 bg-green-50 border-green-200';
      case 'POST': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'PUT': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'DELETE': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-linear-to-br from-orange-500 to-orange-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-800">REST Client</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Request Builder */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="p-6">
            <div className="flex gap-3 mb-4">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className={`px-4 py-2 rounded-md border font-semibold text-sm ${getMethodColor(method)}`}
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
                placeholder="Enter request URL"
              />
              <button
                onClick={sendRequest}
                disabled={loading}
                className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-4">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab('body')}
                  className={`pb-3 px-1 font-medium text-sm border-b-2 transition ${
                    activeTab === 'body'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Body
                </button>
                <button
                  onClick={() => setActiveTab('headers')}
                  className={`pb-3 px-1 font-medium text-sm border-b-2 transition ${
                    activeTab === 'headers'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Headers
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'body' && (
              <div>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm text-gray-800 h-48"
                  placeholder="Enter request body (JSON, XML, text, etc.)"
                />
              </div>
            )}

            {activeTab === 'headers' && (
              <div>
                <textarea
                  value={headers}
                  onChange={(e) => setHeaders(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm text-gray-800 h-48"
                  placeholder='{"Content-Type": "application/json", "Authorization": "Bearer token"}'
                />
              </div>
            )}
          </div>
        </div>

        {/* Response Section */}
        {response && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Response</h2>
                {statusCode && (
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      statusCode < 300 
                        ? 'bg-green-100 text-green-700' 
                        : statusCode < 400
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {statusCode}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-b border-gray-200 mb-4">
                <div className="flex gap-6">
                  <button
                    onClick={() => setResponseTab('pretty')}
                    className={`pb-3 px-1 font-medium text-sm border-b-2 transition ${
                      responseTab === 'pretty'
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Pretty
                  </button>
                  <button
                    onClick={() => setResponseTab('raw')}
                    className={`pb-3 px-1 font-medium text-sm border-b-2 transition ${
                      responseTab === 'raw'
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Raw
                  </button>
                </div>
              </div>

              <pre className="bg-gray-50 p-4 rounded-md overflow-auto max-h-96 text-sm font-mono text-gray-800 border border-gray-200">
                {response}
              </pre>
            </div>
          </div>
        )}

        {/* History Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">History</h2>
              {pagination && (
                <span className="text-sm text-gray-600">
                  {pagination.total} request{pagination.total !== 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {history.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>No requests yet. Send your first request to see it here.</p>
                </div>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-orange-300 hover:shadow-sm transition cursor-pointer"
                    onClick={() => loadHistoryItem(item)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold border ${getMethodColor(item.method)}`}>
                          {item.method}
                        </span>
                        <span className="text-sm font-medium text-gray-800 truncate max-w-md">
                          {item.url}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          item.statusCode < 300 
                            ? 'bg-green-100 text-green-700' 
                            : item.statusCode < 400
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {item.statusCode}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(item.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>

            {pagination && pagination.pages > 1 && (
              <div className="mt-6 flex justify-center items-center gap-2">
                <button
                  onClick={() => fetchHistory(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm text-gray-700">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  onClick={() => fetchHistory(currentPage + 1)}
                  disabled={currentPage === pagination.pages}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
