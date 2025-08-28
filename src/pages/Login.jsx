import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('Por favor complete todos los campos');
      return;
    }

    try {
      const result = await login(formData);
      if (result.success) {
        navigate('/ponentes');
      } else {
        setError(result.message || 'Credenciales inválidas');
      }
    } catch (err) {
      setError('Error al iniciar sesión');
    }
  };

  const demoUsers = [
    { email: 'admin@conferencias.com', password: '123456789', role: 'Administrador Backend' },
    { email: 'admin@conferencias.edu', password: 'conferencias123', role: 'Administrador Demo' },
    { email: 'organizador@conferencias.edu', password: 'org123', role: 'Organizador Demo' }
  ];

  const fillDemoUser = (user) => {
    setFormData({
      email: user.email,
      password: user.password
    });
    setError('');
  };

  return (
    <div className="min-vh-100 d-flex">
      <div className="row w-100 m-0">
        {/* Panel Izquierdo - Información */}
        <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center p-0">
          <div className="w-100 h-100 position-relative d-flex align-items-center justify-content-center" 
               style={{ 
                 background: 'linear-gradient(135deg, #FF6B35, #F7931E)',
                 minHeight: '100vh'
               }}>
            <div className="text-center text-white p-5">
              <div className="mb-4">
                <i className="bi bi-calendar-event" style={{ fontSize: '4rem' }}></i>
              </div>
              <h2 className="display-4 fw-bold mb-4">Sistema de Conferencias</h2>
              <p className="lead mb-4">
                Gestiona tus eventos académicos de manera profesional
              </p>
              <div className="row g-3 mt-4">
                <div className="col-md-4">
                  <div className="text-center">
                    <i className="bi bi-person-badge fs-1 mb-3"></i>
                    <h5>Ponentes</h5>
                    <p className="small">Expertos internacionales</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <i className="bi bi-building fs-1 mb-3"></i>
                    <h5>Salas</h5>
                    <p className="small">Espacios modernos</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <i className="bi bi-calendar-event fs-1 mb-3"></i>
                    <h5>Conferencias</h5>
                    <p className="small">Eventos de calidad</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Derecho - Formulario */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">
          <div className="w-100" style={{ maxWidth: '450px' }}>
            {/* Logo móvil */}
            <div className="text-center mb-4 d-lg-none">
              <div className="display-1" style={{ color: '#FF6B35' }}>
                <i className="bi bi-calendar-event"></i>
              </div>
              <h3 className="fw-bold text-primary">Sistema de Conferencias</h3>
            </div>

            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h3 className="fw-bold text-dark mb-2">Bienvenido</h3>
                  <p className="text-muted">Ingresa tus credenciales para continuar</p>
                </div>

                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      <i className="bi bi-envelope me-2"></i>Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ejemplo@conferencias.edu"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">
                      <i className="bi bi-lock me-2"></i>Contraseña
                    </label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control form-control-lg"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Tu contraseña"
                        required
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                      </button>
                    </div>
                  </div>

                  <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-primary btn-lg py-3 rounded-pill">
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Iniciar Sesión
                    </button>
                  </div>
                </form>

                <div className="text-center">
                  <Link to="/" className="text-decoration-none text-muted">
                    <i className="bi bi-arrow-left me-1"></i>
                    Volver al inicio
                  </Link>
                </div>

                {/* Usuarios Demo */}
                <div className="mt-5 pt-4 border-top">
                  <h6 className="text-center text-muted mb-3">Usuarios de Demostración</h6>
                  <div className="row g-2">
                    {demoUsers.map((user, index) => (
                      <div key={index} className="col-12">
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm w-100 text-start"
                          onClick={() => fillDemoUser(user)}
                        >
                          <div className="d-flex align-items-center">
                            <i className="bi bi-person-fill me-2"></i>
                            <div>
                              <div className="fw-semibold">{user.role}</div>
                              <small className="text-muted">{user.email}</small>
                            </div>
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
