const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Create new user
  static async create(userData) {
    const {
      first_name,
      last_name,
      email,
      password,
      phone_number,
      address,
      date_of_birth,
      country_code = '+237'
    } = userData;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.execute(
      `INSERT INTO users 
       (first_name, last_name, email, password, phone_number, address, date_of_birth, country_code) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, email, hashedPassword, phone_number, address, date_of_birth, country_code]
    );

    return this.findById(result.insertId);
  }

  // Find user by ID
  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, first_name, last_name, email, phone_number, address, date_of_birth, country_code, account_status, user_type, email_verified, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  // Find user by email
  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  // Update user
  static async update(id, updateData) {
    const fields = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);

    await pool.execute(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  // Verify password
  static async verifyPassword(email, password) {
    const user = await this.findByEmail(email);
    if (!user) return false;
    
    return await bcrypt.compare(password, user.password);
  }

  // Update password
  static async updatePassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    await pool.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, id]
    );
    
    return true;
  }

  // Delete user
  static async delete(id) {
    await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    return true;
  }

  // Get user statistics
  static async getUserStats(userId) {
    const [cards] = await pool.execute(
      'SELECT COUNT(*) as total_cards, SUM(balance) as total_balance FROM virtual_cards WHERE user_id = ? AND is_active = TRUE',
      [userId]
    );

    const [transactions] = await pool.execute(
      `SELECT 
        COUNT(*) as total_transactions,
        SUM(CASE WHEN transaction_type = 'debit' THEN amount ELSE 0 END) as total_spent,
        SUM(CASE WHEN transaction_type = 'credit' THEN amount ELSE 0 END) as total_earned
       FROM transactions 
       WHERE user_id = ? AND status = 'completed' 
       AND transaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)`,
      [userId]
    );

    return {
      total_cards: cards[0].total_cards || 0,
      total_balance: cards[0].total_balance || 0,
      total_transactions: transactions[0].total_transactions || 0,
      monthly_spent: transactions[0].total_spent || 0,
      monthly_earned: transactions[0].total_earned || 0
    };
  }
}

module.exports = User;