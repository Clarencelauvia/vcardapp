const pool = require('../config/database');
const crypto = require('crypto');

class VirtualCard {
  // Generate card number based on type
  static generateCardNumber(type) {
    const randomDigits = () => Math.floor(1000 + Math.random() * 9000);
    
    switch(type) {
      case 'visa':
        return `4${randomDigits()} ${randomDigits()} ${randomDigits()} ${randomDigits()}`;
      case 'mastercard':
        return `5${randomDigits()} ${randomDigits()} ${randomDigits()} ${randomDigits()}`;
      case 'PayPal':
        return `user${crypto.randomBytes(4).toString('hex')}@paypal.com`;
      case 'Momo':
        const prefixes = ['677', '655', '699', '650'];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        return `+237 ${prefix} ${randomDigits()}`;
      case 'UBA':
        return `1034${crypto.randomBytes(6).toString('hex').slice(0, 12).toUpperCase()}`;
      default:
        return crypto.randomBytes(8).toString('hex').toUpperCase();
    }
  }

  // Generate CVV
  static generateCVV() {
    return Math.floor(100 + Math.random() * 900).toString();
  }

  // Generate expiry date (2-5 years from now)
  static generateExpiryDate() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear() + Math.floor(Math.random() * 3) + 2;
    return `${month}/${year.toString().slice(-2)}`;
  }

  // Create new virtual card
  static async create(cardData) {
    const {
      user_id,
      card_type,
      card_name,
      currency = 'CFA',
      spending_limit,
      card_color,
      initial_balance = 0
    } = cardData;

    const cardNumber = this.generateCardNumber(card_type);
    const cvv = ['visa', 'mastercard'].includes(card_type) ? this.generateCVV() : null;
    const expiryDate = ['visa', 'mastercard'].includes(card_type) ? this.generateExpiryDate() : null;

    const [result] = await pool.execute(
      `INSERT INTO virtual_cards 
       (user_id, card_name, card_number, card_holder, expiry_date, cvv, balance, currency, 
        card_type, spending_limit, card_color, card_details) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        card_name || `${card_type.charAt(0).toUpperCase() + card_type.slice(1)} Card`,
        cardNumber,
        await this.getCardHolderName(user_id),
        expiryDate,
        cvv,
        initial_balance,
        currency,
        card_type,
        spending_limit || null,
        card_color || this.getDefaultCardColor(card_type),
        JSON.stringify({ created_via: 'api', version: '1.0' })
      ]
    );

    return this.findById(result.insertId);
  }

  // Get card holder name
  static async getCardHolderName(userId) {
    const [rows] = await pool.execute(
      'SELECT CONCAT(UPPER(first_name), " ", UPPER(last_name)) as full_name FROM users WHERE id = ?',
      [userId]
    );
    return rows[0]?.full_name || 'CARD HOLDER';
  }

  // Get default card color based on type
  static getDefaultCardColor(type) {
    const colors = {
      'visa': 'from-cyan-500 to-blue-600',
      'mastercard': 'from-purple-500 to-pink-600',
      'PayPal': 'from-blue-500 to-cyan-600',
      'Momo': 'from-green-500 to-emerald-600',
      'UBA': 'from-red-500 to-orange-600'
    };
    return colors[type] || 'from-gray-500 to-gray-700';
  }

  // Find card by ID
  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT vc.*, u.first_name, u.last_name, u.email 
       FROM virtual_cards vc 
       JOIN users u ON vc.user_id = u.id 
       WHERE vc.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  // Get all cards for a user
  static async findByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM virtual_cards WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  // Update card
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
      `UPDATE virtual_cards SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  // Toggle card active status
  static async toggleActive(id) {
    const card = await this.findById(id);
    if (!card) return null;

    await pool.execute(
      'UPDATE virtual_cards SET is_active = ? WHERE id = ?',
      [!card.is_active, id]
    );

    return this.findById(id);
  }

  // Update card balance
  static async updateBalance(id, amount, operation = 'add') {
    const card = await this.findById(id);
    if (!card) return null;

    const newBalance = operation === 'add' 
      ? parseFloat(card.balance) + parseFloat(amount)
      : parseFloat(card.balance) - parseFloat(amount);

    if (newBalance < 0) {
      throw new Error('Insufficient balance');
    }

    await pool.execute(
      'UPDATE virtual_cards SET balance = ? WHERE id = ?',
      [newBalance, id]
    );

    return this.findById(id);
  }

  // Delete card
  static async delete(id) {
    await pool.execute('DELETE FROM virtual_cards WHERE id = ?', [id]);
    return true;
  }

  // Get card analytics
  static async getCardAnalytics(cardId) {
    const [transactions] = await pool.execute(
      `SELECT 
        COUNT(*) as total_transactions,
        SUM(CASE WHEN transaction_type = 'debit' THEN amount ELSE 0 END) as total_spent,
        SUM(CASE WHEN transaction_type = 'credit' THEN amount ELSE 0 END) as total_received,
        MAX(transaction_date) as last_used
       FROM transactions 
       WHERE card_id = ? AND status = 'completed'`,
      [cardId]
    );

    return transactions[0] || {
      total_transactions: 0,
      total_spent: 0,
      total_received: 0,
      last_used: null
    };
  }
}

module.exports = VirtualCard;