const pool = require('../config/database');
const crypto = require('crypto');

class PasswordReset {
  // Create password reset token
  static async createToken(userId) {
    // Delete any existing tokens for this user
    await pool.execute('DELETE FROM password_resets WHERE user_id = ?', [userId]);

    // Generate token
    const token = crypto.randomBytes(32).toString('hex');
    
    // Set expiry to 1 hour from now
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1);

    await pool.execute(
      'INSERT INTO password_resets (user_id, token, expires_at) VALUES (?, ?, ?)',
      [userId, token, expiresAt]
    );

    return token;
  }

  // Validate token
  static async validateToken(token) {
    const [rows] = await pool.execute(
      `SELECT pr.*, u.email, u.first_name, u.last_name 
       FROM password_resets pr 
       JOIN users u ON pr.user_id = u.id 
       WHERE pr.token = ? AND pr.is_used = FALSE AND pr.expires_at > NOW()`,
      [token]
    );

    return rows[0] || null;
  }

  // Mark token as used
  static async markAsUsed(token) {
    await pool.execute(
      'UPDATE password_resets SET is_used = TRUE WHERE token = ?',
      [token]
    );
    return true;
  }

  // Clean up expired tokens
  static async cleanupExpiredTokens() {
    await pool.execute(
      'DELETE FROM password_resets WHERE expires_at <= NOW() OR is_used = TRUE'
    );
    return true;
  }
}

module.exports = PasswordReset;