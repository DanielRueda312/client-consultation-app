import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SummaryScreen = () => {
  const navigate = useNavigate();
  const [clientData, setClientData] = useState(null);
  const [searchParams, setSearchParams] = useState(null);

  useEffect(() => {
    // Cargar datos del cliente desde localStorage
    const savedClientData = localStorage.getItem('clientData');
    const savedSearchParams = localStorage.getItem('searchParams');
    
    if (savedClientData && savedSearchParams) {
      setClientData(JSON.parse(savedClientData));
      setSearchParams(JSON.parse(savedSearchParams));
    } else {
      // Si no hay datos, redirigir a la pantalla de entrada
      navigate('/');
    }
  }, [navigate]);

  const handleBack = () => {
    // Limpiar datos del localStorage
    localStorage.removeItem('clientData');
    localStorage.removeItem('searchParams');
    navigate('/');
  };

  if (!clientData || !searchParams) {
    return (
      <div className="container">
        <div className="summary-container">
          <div className="loading">Cargando información del cliente...</div>
        </div>
      </div>
    );
  }

  const getDocumentTypeLabel = (type) => {
    return type === 'C' ? 'Cédula de ciudadanía' : 'Pasaporte';
  };

  return (
    <div className="container">
      <div className="summary-container">
        <h2 className="form-title">Información del Cliente</h2>
        
        {/* Información del documento consultado */}
        <div className="mb-4">
          <h5 className="text-muted">Documento consultado:</h5>
          <p className="mb-1">
            <strong>{getDocumentTypeLabel(searchParams.documentType)}</strong>
          </p>
          <p className="text-muted">
            Número: {searchParams.documentNumber.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
          </p>
        </div>

        {/* Información básica del cliente */}
        <div className="client-info">
          <h5 className="mb-3">Información básica</h5>
          
          <div className="info-item">
            <span className="info-label">Primer nombre:</span>
            <span className="info-value">{clientData.first_name || 'No disponible'}</span>
          </div>
          
          {clientData.second_name && (
            <div className="info-item">
              <span className="info-label">Segundo nombre:</span>
              <span className="info-value">{clientData.second_name}</span>
            </div>
          )}
          
          <div className="info-item">
            <span className="info-label">Primer apellido:</span>
            <span className="info-value">{clientData.first_surname || 'No disponible'}</span>
          </div>
          
          {clientData.second_surname && (
            <div className="info-item">
              <span className="info-label">Segundo apellido:</span>
              <span className="info-value">{clientData.second_surname}</span>
            </div>
          )}
          
          <div className="info-item">
            <span className="info-label">Teléfono:</span>
            <span className="info-value">{clientData.phone || 'No disponible'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Dirección:</span>
            <span className="info-value">{clientData.address || 'No disponible'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Ciudad de residencia:</span>
            <span className="info-value">{clientData.city || 'No disponible'}</span>
          </div>
        </div>

        {/* Botón para volver */}
        <div className="mt-4">
          <button
            type="button"
            className="btn btn-secondary btn-back"
            onClick={handleBack}
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryScreen;




