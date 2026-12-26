require('dotenv').config();
const express = require('express');
const cors = require('cors');

const openapiDocument = require('./docs/openapi.json');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const customerRoutes = require('./routes/customerRoutes');
const garmentModelRoutes = require('./routes/garmentModelRoutes');
const orderRoutes = require('./routes/orderRoutes');
const fittingRoutes = require('./routes/fittingRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint JSON spesifikasi OpenAPI
app.get('/api-docs/openapi.json', (req, res) => {
  res.status(200).json(openapiDocument);
});

// Halaman Dokumentasi Swagger UI (CDN, aman untuk Vercel Serverless)
app.get('/api-docs', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>PasJahit REST API Docs</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-bundle.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = () => {
      SwaggerUIBundle({
        url: '/api-docs/openapi.json',
        dom_id: '#swagger-ui',
        presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
        layout: 'StandaloneLayout'
      });
    };
  </script>
</body>
</html>`);
});

// Cek status server
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: '0073_API_PasJahit',
    timestamp: new Date().toISOString()
  });
});

// Daftarkan rute API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/garment-models', garmentModelRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/fittings', fittingRoutes);

// Handler 404
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Server PasJahit API berjalan di http://localhost:${PORT}`);
    console.log(`Swagger UI tersedia di http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;