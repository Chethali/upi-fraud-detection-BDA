import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import BdaDemo from './pages/BdaDemo';
import Home from './pages/Home';
import Results from './pages/Results';
import Upload from './pages/Upload';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container-fluid px-4 py-4 min-vh-100 bg-gradient" 
             style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/results/:filename" element={<Results />} />
            <Route path="/bda-demo" element={<BdaDemo />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
