import { Link } from 'react-router-dom';

const BdaDemo = () => {
  return (
    <div className="row justify-content-center min-vh-75 align-items-center">
      <div className="col-lg-10">
        <div className="card shadow-lg border-0 bg-dark text-white">
          <div className="card-body p-5 text-center">
            <div className="mb-5">
              <i className="fas fa-graduation-cap fa-4x text-warning mb-4"></i>
              <h1 className="display-4 fw-bold mb-4">BDA Mini-Project Demo</h1>
              <p className="lead mb-5">
                Demonstrate Big Data Analytics with 100K UPI transactions + 5% synthetic fraud
              </p>
            </div>
            
            <div className="row g-4 mb-5">
              <div className="col-md-4">
                <div className="card h-100 bg-primary bg-opacity-25 border-0">
                  <div className="card-body">
                    <i className="fas fa-database fa-3x text-primary mb-3"></i>
                    <h5>Apache Spark</h5>
                    <p className="text-white-50">Distributed Processing</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 bg-danger bg-opacity-25 border-0">
                  <div className="card-body">
                    <i className="fas fa-brain fa-3x text-danger mb-3"></i>
                    <h5>Isolation Forest</h5>
                    <p className="text-white-50">95% Fraud Detection</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 bg-success bg-opacity-25 border-0">
                  <div className="card-body">
                    <i className="fas fa-chart-line fa-3x text-success mb-3"></i>
                    <h5>React Dashboard</h5>
                    <p className="text-white-50">Real-time Visualizations</p>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/upload" className="btn btn-warning btn-lg px-5 me-3">
              <i className="fas fa-play-circle me-2"></i>
              Run BDA Demo
            </Link>
            <a href="../sample_data.csv" className="btn btn-outline-light btn-lg px-5" download>
              <i className="fas fa-download me-2"></i>
              Download 100K Dataset
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BdaDemo;
