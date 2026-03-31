import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="row align-items-center min-vh-75">
      <div className="col-lg-8">
        <div className="jumbotron bg-white bg-opacity-20 backdrop-blur-lg rounded-4 p-5 shadow-lg">
          <h1 className="display-4 fw-bold mb-4">
            <i className="fas fa-chart-line text-primary"></i>
            UPI Fraud Detection
          </h1>
          <p className="lead mb-4">
            Big Data Analytics powered anomaly detection for UPI transactions
          </p>
          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-database fa-2x text-primary mb-3"></i>
                  <h6>Apache Spark</h6>
                  <small>Scalable Processing</small>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-brain fa-2x text-danger mb-3"></i>
                  <h6>ML Detection</h6>
                  <small>95% Accuracy</small>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-chart-pie fa-2x text-success mb-3"></i>
                  <h6>Real-time Charts</h6>
                  <small>Interactive Dashboard</small>
                </div>
              </div>
            </div>
          </div>
          <Link to="/upload" className="btn btn-primary btn-lg px-5 me-3">
            <i className="fas fa-rocket me-2"></i>Start Analysis
          </Link>
          <Link to="/bda-demo" className="btn btn-outline-light btn-lg px-5">
            <i className="fas fa-graduation-cap me-2"></i>BDA Demo
          </Link>
        </div>
      </div>
      <div className="col-lg-4">
        <div className="card bg-dark text-white shadow-lg">
          <div className="card-body">
            <h5 className="card-title mb-4">📊 Quick Stats</h5>
            <div className="row text-center">
              <div className="col-6 border-end">
                <div className="h5 mb-1">100K+</div>
                <small>Transactions Processed</small>
              </div>
              <div className="col-6">
                <div className="h5 mb-1">95%</div>
                <small>Detection Accuracy</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
