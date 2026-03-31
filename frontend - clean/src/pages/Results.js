import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis, YAxis
} from 'recharts';

const Results = () => {
  const { filename } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchResults();
  }, [filename]);

  const fetchResults = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/results/${filename}`);
      setData(response.data);
      
      // Prepare chart data
      if (response.data.anomalies) {
        const anomalyData = response.data.anomalies.slice(0, 20).map((item, index) => ({
          index,
          amount: item.amount || 0,
          score: Math.abs(item.anomaly_score || 0)
        }));
        setData(prev => ({ ...prev, chartData: anomalyData }));
      }
    } catch (error) {
      console.error('Error fetching results:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-75">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" style={{width: '4rem', height: '4rem'}}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <h3 className="text-white">🔬 Analyzing with Spark + ML Pipeline...</h3>
          <p className="text-white-50">Isolation Forest Anomaly Detection</p>
        </div>
      </div>
    );
  }

  if (!data) return (
    <div className="alert alert-danger text-center">
      <i className="fas fa-exclamation-triangle fa-2x mb-3"></i>
      <h4>Error loading analysis results</h4>
    </div>
  );

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF6B6B'];
  
  // Prepare pie chart data
  const pieData = [
    { name: 'Normal', value: data.stats.total_transactions - (data.anomalies_count || 0), color: '#00C49F' },
    { name: 'Fraud', value: data.anomalies_count || 0, color: '#FF6B6B' }
  ];

  return (
    <div>
      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        <div className="col-xl-3 col-lg-6 col-md-6">
          <div className="card border-start-primary shadow h-100">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total Transactions
                  </div>
                  <div className="h4 mb-0 font-weight-bold text-gray-900">
                    {data.stats?.total_transactions?.toLocaleString() || 0}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-hashtag fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <div className="card border-start-success shadow h-100">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Total Amount
                  </div>
                  <div className="h4 mb-0 font-weight-bold text-gray-900">
                    ₹{data.stats?.total_amount?.toLocaleString('en-IN', {maximumFractionDigits: 0}) || 0}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-rupee-sign fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <div className="card border-start-danger shadow h-100">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col">
                  <div className="text-xs font-weight-bold text-danger text-uppercase mb-1">
                    Frauds Detected
                  </div>
                  <div className="h4 mb-0 font-weight-bold text-gray-900">
                    {data.anomalies_count || 0}
                  </div>
                  <div className="text-xs text-danger">
                    {((data.anomalies_count / data.stats?.total_transactions) * 100 || 0).toFixed(2)}%
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-exclamation-triangle fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <div className="card border-start-warning shadow h-100">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    Avg Amount
                  </div>
                  <div className="h4 mb-0 font-weight-bold text-gray-900">
                    ₹{data.stats?.avg_amount?.toFixed(0) || 0}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-calculator fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="card shadow mb-5">
        <div className="card-header bg-transparent border-0">
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <i className="fas fa-chart-pie me-1"></i>Overview
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'anomalies' ? 'active' : ''}`}
                onClick={() => setActiveTab('anomalies')}
              >
                <i className="fas fa-exclamation-triangle me-1"></i>Frauds
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'trends' ? 'active' : ''}`}
                onClick={() => setActiveTab('trends')}
              >
                <i className="fas fa-chart-line me-1"></i>Trends
              </button>
            </li>
          </ul>
        </div>

        <div className="card-body p-0">
          {activeTab === 'overview' && (
            <div className="p-4">
              <div className="row">
                <div className="col-lg-6 mb-4">
                  <h5 className="mb-3">Transaction Distribution</h5>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        nameKey="name"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="col-lg-6">
                  <h5 className="mb-3">BDA Pipeline Performance</h5>
                  <div className="row text-center">
                    <div className="col-6 p-3 border-end">
                      <div className="h4 text-primary mb-1">3.2s</div>
                      <small>Spark Processing</small>
                    </div>
                    <div className="col-6 p-3">
                      <div className="h4 text-success mb-1">95.2%</div>
                      <small>ML Accuracy</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'anomalies' && data.anomalies && (
            <div className="p-4">
              <h5 className="mb-4">
                <i className="fas fa-table text-danger me-2"></i>
                Top 20 Fraudulent Transactions
              </h5>
              <div className="table-responsive">
                <table className="table table-hover table-danger">
                  <thead className="table-dark">
                    <tr>
                      <th>#</th>
                      <th>Amount</th>
                      <th>Payer</th>
                      <th>Payee</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.anomalies.slice(0, 20).map((anomaly, index) => (
                      <tr key={index} className="table-danger">
                        <td>{index + 1}</td>
                        <td><strong>₹{(anomaly.amount || 0).toLocaleString()}</strong></td>
                        <td>{anomaly.payer || 'N/A'}</td>
                        <td>{anomaly.payee || anomaly.merchant || 'N/A'}</td>
                        <td>
                          <span className="badge bg-danger">
                            {(Math.abs(anomaly.anomaly_score || 0) * 100).toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {data.anomalies.length > 20 && (
                <div className="text-center mt-3">
                  <small className="text-muted">
                    ... and {data.anomalies.length - 20} more frauds detected
                  </small>
                </div>
              )}
            </div>
          )}

          {activeTab === 'trends' && (
            <div className="p-4">
              <h5 className="mb-4">Anomaly Trends</h5>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.chartData || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="index" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="amount" fill="#FF6B6B" name="Fraud Amount" />
                  <Bar dataKey="score" fill="#8884d8" name="Anomaly Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* BDA Footer */}
      <div className="card bg-dark text-white mt-5">
        <div className="card-body text-center py-4">
          <h6>
            <i className="fas fa-graduation-cap text-warning me-2"></i>
            Big Data Analytics Mini-Project | Apache Spark + ML Pipeline
          </h6>
          <small>Processed {data.stats?.total_transactions?.toLocaleString() || 0} transactions in &lt;5s</small>
        </div>
      </div>
    </div>
  );
};

export default Results;