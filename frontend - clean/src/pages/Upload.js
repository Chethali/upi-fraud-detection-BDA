import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResult(response.data);
      if (response.data.success) {
        navigate(`/results/${response.data.filename}`);
      }
    } catch (error) {
      alert('Upload failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-primary text-white text-center py-4">
            <h3><i className="fas fa-upload me-3"></i>Upload UPI CSV</h3>
            <p className="mb-0">Big Data Processing with Apache Spark</p>
          </div>
          <div className="card-body p-5">
            <form onSubmit={handleUpload}>
              <div className="mb-4">
                <label className="form-label fw-bold fs-5">📁 Select CSV File</label>
                <div className="input-group input-group-lg">
                  <input 
                    type="file" 
                    className="form-control" 
                    accept=".csv"
                    onChange={handleFileChange}
                    disabled={uploading}
                    required
                  />
                  <span className="input-group-text">
                    <i className="fas fa-file-csv"></i>
                  </span>
                </div>
                <div className="form-text">
                  💡 Use <code>sample_data.csv</code> (100K transactions with 5% fraud)
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-lg w-100 py-3"
                disabled={!file || uploading}
              >
                {uploading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Processing with Spark...
                  </>
                ) : (
                  <>
                    <i className="fas fa-rocket me-3"></i>
                    🚀 Analyze with BDA Pipeline
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
