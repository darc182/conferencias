import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ConfigProvider } from './context/ConfigContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Ponentes from './pages/Ponentes';
import Salas from './pages/Salas';
import Conferencias from './pages/Conferencias';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <ConfigProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              
              {/* Rutas protegidas */}
              <Route path="/ponentes" element={
                <ProtectedRoute>
                  <Navbar />
                  <Ponentes />
                </ProtectedRoute>
              } />
              
              <Route path="/salas" element={
                <ProtectedRoute>
                  <Navbar />
                  <Salas />
                </ProtectedRoute>
              } />
              
              <Route path="/conferencias" element={
                <ProtectedRoute>
                  <Navbar />
                  <Conferencias />
                </ProtectedRoute>
              } />
              
              {/* Redirección por defecto */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
