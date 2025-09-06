import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientService } from '../services/api';

const InputScreen = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    documentType: '',
    documentNumber: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Validar formulario en tiempo real
  useEffect(() => {
    const validateForm = () => {
      const newErrors = {};
      
      // Validar tipo de documento
      if (!formData.documentType) {
        newErrors.documentType = 'El tipo de documento es obligatorio';
      }
      
      // Validar número de documento
      if (!formData.documentNumber) {
        newErrors.documentNumber = 'El número de documento es obligatorio';
      } else if (formData.documentNumber.length < 8 || formData.documentNumber.length > 11) {
        newErrors.documentNumber = 'El número debe tener entre 8 y 11 caracteres';
      } else if (!/^\d+$/.test(formData.documentNumber)) {
        newErrors.documentNumber = 'El número solo puede contener dígitos';
      }
      
      setErrors(newErrors);
      setIsFormValid(Object.keys(newErrors).length === 0 && formData.documentType && formData.documentNumber);
    };

    validateForm();
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'documentNumber') {
      // Solo permitir números y limitar longitud
      const numericValue = value.replace(/\D/g, '').slice(0, 11);
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const formatDocumentNumber = (value) => {
    // Formatear con separadores de miles
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isFormValid) return;
    
    setIsLoading(true);
    
    try {
      const result = await clientService.getClient(formData.documentType, formData.documentNumber);
      
      if (result.success) {
        // Guardar datos en localStorage para la pantalla de resumen
        localStorage.setItem('clientData', JSON.stringify(result.data));
        localStorage.setItem('searchParams', JSON.stringify(formData));
        navigate('/summary');
      } else {
        // Mostrar error según el código de estado
        if (result.status === 400) {
          setErrors({ general: 'Datos inválidos. Verifica la información ingresada.' });
        } else if (result.status === 404) {
          setErrors({ general: 'Error interno del servidor. Intenta nuevamente.' });
        } else if (result.status === 500) {
          setErrors({ general: 'No se encontró cliente con dicha identificación.' });
        } else {
          setErrors({ general: result.error || 'Error al consultar el cliente.' });
        }
      }
    } catch (error) {
      setErrors({ general: 'Error de conexión. Verifica que el servidor esté ejecutándose.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 className="form-title">Consulta de Cliente</h2>
        <p className="text-muted text-center mb-4">Todos los campos son obligatorios</p>
        
        <form onSubmit={handleSubmit}>
          {/* Tipo de Documento */}
          <div className="field-group">
            <label className="field-label">Tipo de documento</label>
            <select
              className={`form-select ${errors.documentType ? 'is-invalid' : ''}`}
              name="documentType"
              value={formData.documentType}
              onChange={handleInputChange}
            >
              <option value="">Seleccione un tipo</option>
              <option value="C">Cédula de ciudadanía</option>
              <option value="P">Pasaporte</option>
            </select>
            {errors.documentType && (
              <div className="error-message">{errors.documentType}</div>
            )}
          </div>

          {/* Número de Documento */}
          <div className="field-group">
            <label className="field-label">Número de documento</label>
            <input
              type="text"
              className={`form-control ${errors.documentNumber ? 'is-invalid' : ''}`}
              name="documentNumber"
              value={formatDocumentNumber(formData.documentNumber)}
              onChange={handleInputChange}
              placeholder="Ingrese el número de documento"
              maxLength="15"
            />
            {errors.documentNumber && (
              <div className="error-message">{errors.documentNumber}</div>
            )}
          </div>

          {/* Error general */}
          {errors.general && (
            <div className="alert alert-danger" role="alert">
              {errors.general}
            </div>
          )}

          {/* Botón de búsqueda */}
          <button
            type="submit"
            className="btn btn-primary btn-search"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Buscando...
              </>
            ) : (
              'Buscar'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputScreen;




