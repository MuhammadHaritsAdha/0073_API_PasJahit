const bcrypt = require('bcrypt');
const db = require('../config/db');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  getRefreshTokenExpiryDate
} = require('../utils/token');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan kata sandi wajib diisi' });
    }

    const userResult = await db.query(
      'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
      [email.trim().toLowerCase()]
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({ message: 'Email atau kata sandi salah' });
    }

    const user = userResult.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email atau kata sandi salah' });
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    await db.query(
      `INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
       VALUES ($1, $2, $3)`,
      [user.id, hashToken(refreshToken), getRefreshTokenExpiryDate()]
    );

    return res.status(200).json({
      message: 'Login berhasil',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token wajib disertakan' });
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      return res.status(401).json({ message: 'Refresh token tidak valid atau kedaluwarsa' });
    }

    const tokenResult = await db.query(
      `SELECT id, user_id, expires_at, revoked_at
       FROM refresh_tokens
       WHERE token_hash = $1`,
      [hashToken(refreshToken)]
    );

    if (tokenResult.rows.length === 0) {
      return res.status(401).json({ message: 'Sesi refresh token tidak ditemukan' });
    }

    const storedToken = tokenResult.rows[0];
    if (storedToken.revoked_at || new Date(storedToken.expires_at) <= new Date()) {
      return res.status(401).json({ message: 'Refresh token sudah dicabut atau kedaluwarsa' });
    }

    const userResult = await db.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [payload.sub]
    );
    if (userResult.rows.length === 0) {
      return res.status(401).json({ message: 'Pengguna tidak ditemukan' });
    }

    const accessToken = signAccessToken(userResult.rows[0]);
    return res.status(200).json({ accessToken });
  } catch (err) {
    return next(err);
  }
}

async function logout(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token wajib disertakan' });
    }

    await db.query(
      `UPDATE refresh_tokens
       SET revoked_at = NOW()
       WHERE token_hash = $1 AND revoked_at IS NULL`,
      [hashToken(refreshToken)]
    );

    return res.status(200).json({ message: 'Logout berhasil' });
  } catch (err) {
    return next(err);
  }
}

module.exports = { login, refresh, logout };