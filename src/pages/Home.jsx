import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container-fluid p-0">
      <div className="py-5" style={{ 
        background: 'linear-gradient(135deg, #FF6B35, #F7931E)',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
              <h1 className="display-3 fw-bold text-white mb-4">
                <i className="bi bi-calendar-event me-3"></i>
                Sistema de Conferencias
              </h1>
              <p className="lead text-white mb-4">
                Plataforma integral para la gestión de conferencias académicas y profesionales.
                Organiza eventos, gestiona ponentes y optimiza el uso de espacios de manera eficiente.
              </p>
              <Link to="/login" className="btn btn-light btn-lg px-5 py-3 rounded-pill">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Iniciar Sesión
              </Link>
            </div>
            <div className="col-lg-6 d-flex justify-content-center">
              <div className="card border-0 shadow-lg rounded-4" style={{ maxWidth: '450px' }}>
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <div className="bg-primary text-white rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-calendar-event" style={{ fontSize: '2rem' }}></i>
                    </div>
                    <h3 className="fw-bold">Funcionalidades principales</h3>
                  </div>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-person-badge text-primary"></i>
                      </div>
                      <span>Gestión completa de ponentes</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-building text-primary"></i>
                      </div>
                      <span>Administración de salas y espacios</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-calendar-event text-primary"></i>
                      </div>
                      <span>Programación de conferencias</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-bar-chart text-primary"></i>
                      </div>
                      <span>Reportes y estadísticas</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm conference-card">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-people-fill text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Gestión de Ponentes</h4>
                <p className="text-muted">Administra fácilmente la información de ponentes, especialidades y disponibilidad.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm conference-card">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-geo-alt text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Control de Espacios</h4>
                <p className="text-muted">Optimiza el uso de salas y auditorios con control de capacidad y equipamiento.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm conference-card">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-calendar-check text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Programación</h4>
                <p className="text-muted">Organiza eventos con calendario inteligente y gestión de horarios sin conflictos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
