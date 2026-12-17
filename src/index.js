require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Cek status server
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: '0073_API_PasJahit',
    timestamp: new Date().toISOString()
  });
});

// Modul 1: Autentikasi (login, refresh, logout)
app.use('/api/auth', authRoutes);

// Handler 404 jika endpoint tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    message: 'Endpoint tidak ditemukan'
  });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: 'Terjadi kesalahan pada server'
  });
});

app.listen(PORT, () => {
  console.log(`Server PasJahit API berjalan di http://localhost:${PORT}`);
});