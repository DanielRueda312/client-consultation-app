const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_type TEXT NOT NULL,
    document_number TEXT NOT NULL,
    first_name TEXT NOT NULL,
    second_name TEXT,
    first_surname TEXT NOT NULL,
    second_surname TEXT,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample data (quemados)
  const sampleClients = [
    {
      document_type: 'C',
      document_number: '1039454860',
      first_name: 'Jhenny',
      second_name: 'María',
      first_surname: 'Pérez',
      second_surname: 'García',
      phone: '3001234567',
      address: 'Calle 123 #45-67',
      city: 'Bogotá'
    },
    {
      document_type: 'P',
      document_number: '1234567890',
      first_name: 'Carlos',
      second_name: 'Alberto',
      first_surname: 'Rodríguez',
      second_surname: 'López',
      phone: '3109876543',
      address: 'Avenida 68 #12-34',
      city: 'Medellín'
    },
    {
      document_type: 'C',
      document_number: '9876543210',
      first_name: 'Ana',
      second_name: 'Sofía',
      first_surname: 'Martínez',
      second_surname: 'Hernández',
      phone: '3155555555',
      address: 'Carrera 15 #80-90',
      city: 'Cali'
    }
  ];

  // Check if data already exists
  db.get("SELECT COUNT(*) as count FROM clients", (err, row) => {
    if (err) {
      console.error('Error checking database:', err);
    } else if (row.count === 0) {
      console.log('Inserting sample data...');
      const stmt = db.prepare(`INSERT INTO clients 
        (document_type, document_number, first_name, second_name, first_surname, second_surname, phone, address, city) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      
      sampleClients.forEach(client => {
        stmt.run([
          client.document_type,
          client.document_number,
          client.first_name,
          client.second_name,
          client.first_surname,
          client.second_surname,
          client.phone,
          client.address,
          client.city
        ]);
      });
      
      stmt.finalize();
      console.log('Sample data inserted successfully');
    }
  });
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

// Get client by document
app.get('/api/client', (req, res) => {
  const { document_type, document_number } = req.query;

  // Validation
  if (!document_type || !document_number) {
    return res.status(400).json({ 
      error: 'Bad Request', 
      message: 'Both document_type and document_number are required' 
    });
  }

  if (!['C', 'P'].includes(document_type)) {
    return res.status(400).json({ 
      error: 'Bad Request', 
      message: 'Invalid document_type. Must be C (Cédula) or P (Pasaporte)' 
    });
  }

  if (document_number.length < 8 || document_number.length > 11) {
    return res.status(400).json({ 
      error: 'Bad Request', 
      message: 'Document number must be between 8 and 11 characters' 
    });
  }

  // Query database
  const query = `SELECT * FROM clients 
    WHERE document_type = ? AND document_number = ?`;
  
  db.get(query, [document_type, document_number], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ 
        error: 'Internal Server Error', 
        message: 'Database error occurred' 
      });
    }

    if (!row) {
      return res.status(404).json({ 
        error: 'Not Found', 
        message: 'Client not found' 
      });
    }

    // Return client data
    res.status(200).json({
      first_name: row.first_name,
      second_name: row.second_name,
      first_surname: row.first_surname,
      second_surname: row.second_surname,
      phone: row.phone,
      address: row.address,
      city: row.city
    });
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error', 
    message: 'An unexpected error occurred' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found', 
    message: 'Route not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Client API: http://localhost:${PORT}/api/client?document_type=C&document_number=1039454860`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
