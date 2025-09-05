# 📋 Consulta de Cliente - Aplicación Full Stack

Una aplicación web completa para consultar información básica de clientes mediante tipo y número de documento. Desarrollada como prueba práctica que incluye backend REST API y frontend React.

## 🚀 Características

- **Frontend React** con dos pantallas: entrada de datos y resumen
- **Backend REST API** con base de datos SQLite
- **Validaciones completas** en frontend y backend
- **Diseño responsive** con Bootstrap
- **Manejo de errores HTTP** (200, 400, 404, 500)
- **Formateo automático** de números con separadores de miles

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **SQLite3** - Base de datos
- **CORS** - Middleware para CORS

### Frontend
- **React 18** - Biblioteca de UI
- **Vite** - Herramienta de build
- **React Router DOM** - Enrutamiento
- **Bootstrap 5.3.2** - Framework CSS
- **Axios** - Cliente HTTP

## 📁 Estructura del Proyecto

```
client-consultation-app/
├── backend/                 # Servidor Node.js + Express
│   ├── server.js           # API REST principal
│   ├── package.json        # Dependencias backend
│   └── database.sqlite     # Base de datos SQLite
└── frontend/               # Aplicación React
    ├── src/
    │   ├── components/     # Componentes React
    │   │   ├── InputScreen.jsx    # Pantalla de entrada
    │   │   └── SummaryScreen.jsx  # Pantalla de resumen
    │   ├── services/       # Servicios de API
    │   │   └── api.js      # Cliente HTTP
    │   ├── App.jsx         # Aplicación principal
    │   └── App.css         # Estilos personalizados
    └── package.json        # Dependencias frontend
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm

### 1. Clonar el repositorio
```bash
git clone https://github.com/DanielRueda312/client-consultation-app.git
cd client-consultation-app
```

### 2. Instalar dependencias del backend
```bash
cd backend
npm install
```

### 3. Ejecutar el backend
```bash
npm start
# o para desarrollo con auto-reload:
npm run dev
```
El backend estará disponible en: `http://localhost:3001`

### 4. Instalar dependencias del frontend
```bash
cd ../frontend
npm install
```

### 5. Ejecutar el frontend
```bash
npm run dev
```
El frontend estará disponible en: `http://localhost:3000`

## 📋 Funcionalidades

### Pantalla de Entrada
- **Dropdown** para seleccionar tipo de documento (Cédula/Pasaporte)
- **Campo de número** con validación de 8-11 dígitos
- **Formateo automático** con separadores de miles
- **Validación en tiempo real** - botón se activa solo con datos válidos
- **Manejo de errores** con mensajes específicos

### Pantalla de Resumen
- **Visualización completa** de datos del cliente
- **Información del documento** consultado
- **Botón "Volver"** para regresar a la entrada
- **Diseño limpio** y organizado

### API Backend
- **Endpoint**: `GET /api/client`
- **Parámetros**: `document_type` (C/P) y `document_number`
- **Respuestas**:
  - `200` - Cliente encontrado
  - `400` - Datos inválidos
  - `404` - Cliente no encontrado
  - `500` - Error interno

## 🧪 Datos de Prueba

La aplicación incluye datos de prueba pre-cargados:

| Tipo | Número | Nombre | Ciudad |
|------|--------|--------|--------|
| C | 1039454860 | Jhenny María Pérez García | Bogotá |
| P | 1234567890 | Carlos Alberto Rodríguez López | Medellín |
| C | 9876543210 | Ana Sofía Martínez Hernández | Cali |

## 🔧 Scripts Disponibles

### Backend
```bash
npm start          # Ejecutar servidor
npm run dev        # Ejecutar con nodemon
```

### Frontend
```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build para producción
npm run preview    # Preview del build
```

## 📱 Capturas de Pantalla

### Pantalla de Entrada
- Formulario con validaciones
- Botón activo/inactivo según validación
- Formateo automático de números

### Pantalla de Resumen
- Información completa del cliente
- Diseño organizado y limpio
- Navegación de regreso

## 🎯 Criterios de Aceptación Cumplidos

- ✅ **Componentes independientes** - Cada pantalla es un componente React separado
- ✅ **Código fuente completo** - Aplicación full-stack funcional
- ✅ **Diseño similar** - Implementación fiel a los mockups
- ✅ **Bootstrap indispensable** - Framework CSS integrado
- ✅ **Valores agregados** - Consumo de API real y uso de grillas

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

Desarrollado como prueba práctica técnica por Daniel Felipe Rueda Mariño.

---

**¡Gracias por revisar el proyecto!** 🚀
