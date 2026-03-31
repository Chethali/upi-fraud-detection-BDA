import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          <i className="fas fa-shield-alt me-2"></i>
          UPI Fraud Detection BDA
        </Link>
        <div className="navbar-nav ms-auto">
          <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/">
            <i className="fas fa-home me-1"></i>Home
          </Link>
          <Link className={`nav-link ${location.pathname === '/bda-demo' ? 'active' : ''}`} to="/bda-demo">
            <i className="fas fa-graduation-cap me-1"></i>BDA Demo
          </Link>
          <Link className={`nav-link ${location.pathname === '/upload' ? 'active' : ''}`} to="/upload">
            <i className="fas fa-upload me-1"></i>Analyze
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
