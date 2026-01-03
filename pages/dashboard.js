import { useAuth } from '../contexts/authContext';
import { useState } from 'react';

const Dashboard = () => {
  const { user, logout, loading } = useAuth();
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadStatus('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploadStatus('Uploading...');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setUploadStatus('File uploaded successfully!');
        setFile(null); // Reset file input
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error(error);
      setUploadStatus('Failed to upload file.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>No user found. Redirecting...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Dashboard</h1>
      <div className="bg-white shadow-md rounded p-4">
        <h2 className="mt-6 text-lg leading-8 text-gray-600">Hola {user.firstname || 'N/A'}!</h2>

        {/* File Upload Section */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Upload Data File</label>
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={handleFileChange}
            className="mt-2 block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
          />
          <button
            onClick={handleUpload}
            className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            Upload
          </button>
          {uploadStatus && <p className="mt-2 text-sm text-gray-600">{uploadStatus}</p>}
        </div>

        <button
          onClick={logout}
          className="mt-8 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
