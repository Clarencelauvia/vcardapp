const pool = require('../config/database');
const crypto = require('crypto');

class Transaction {
  // Generate unique reference ID
  static generateReferenceId() {
    const timestamp = Date.now().toString(36);
    const random = crypto.randomBytes(4).toString('hex');
    return `TX${timestamp.toUpperCase()}${random.toUpperCase()}`;
  }

  // Create new transaction
  static async create(transactionData) {
    const {
      user_id,
      card_id = null,
      transaction_type,
      amount,
      description,
      merchant,
      category = 'Other',
      status = 'pending',
      metadata = {}
    } = transactionData;

    const reference_id = this.generateReferenceId();

    const [result] = await pool.execute(
      `INSERT INTO transactions 
       (user_id, card_id, transaction_type, amount, description, merchant, category, 
        status, reference_id, metadata) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        card_id,
        transaction_type,
        amount,
        description,
        merchant,
        category,
        status,
        reference_id,
        JSON.stringify(metadata)
      ]
    );

    // If transaction is completed and involves a card, update card balance
    if (status === 'completed' && card_id) {
      if (transaction_type === 'debit') {
        await this.updateCardBalance(card_id, -amount);
      } else if (transaction_type === 'credit') {
        await this.updateCardBalance(card_id, amount);
      }
    }

    return this.findById(result.insertId);
  }

  // Update card balance
  static async updateCardBalance(cardId, amount) {
    const [rows] = await pool.execute(
      'SELECT balance FROM virtual_cards WHERE id = ?',
      [cardId]
    );

    if (rows.length === 0) return;

    const newBalance = parseFloat(rows[0].balance) + parseFloat(amount);
    
    await pool.execute(
      'UPDATE virtual_cards SET balance = ? WHERE id = ?',
      [newBalance, cardId]
    );
  }

  // Find transaction by ID
  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT t.*, 
              vc.card_number, vc.card_type,
              u.first_name, u.last_name, u.email
       FROM transactions t
       LEFT JOIN virtual_cards vc ON t.card_id = vc.id
       JOIN users u ON t.user_id = u.id
       WHERE t.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  // Get all transactions for a user
  static async findByUserId(userId, filters = {}) {
    let query = `
      SELECT t.*, vc.card_number, vc.card_type
      FROM transactions t
      LEFT JOIN virtual_cards vc ON t.card_id = vc.id
      WHERE t.user_id = ?
    `;
    
    const values = [userId];
    let paramIndex = 1;

    // Apply filters
    if (filters.startDate) {
      query += ` AND t.transaction_date >= ?`;
      values.push(filters.startDate);
    }

    if (filters.endDate) {
      query += ` AND t.transaction_date <= ?`;
      values.push(filters.endDate);
    }

    if (filters.type) {
      query += ` AND t.transaction_type = ?`;
      values.push(filters.type);
    }

    if (filters.status) {
      query += ` AND t.status = ?`;
      values.push(filters.status);
    }

    if (filters.category) {
      query += ` AND t.category = ?`;
      values.push(filters.category);
    }

    if (filters.cardId) {
      query += ` AND t.card_id = ?`;
      values.push(filters.cardId);
    }

    // Search by description or merchant
    if (filters.search) {
      query += ` AND (t.description LIKE ? OR t.merchant LIKE ?)`;
      values.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    // Order and limit
    query += ` ORDER BY t.transaction_date DESC`;
    
    if (filters.limit) {
      query += ` LIMIT ?`;
      values.push(parseInt(filters.limit));
    }

    if (filters.offset) {
      query += ` OFFSET ?`;
      values.push(parseInt(filters.offset));
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  }

  // Update transaction status
  static async updateStatus(id, status, metadata = {}) {
    const transaction = await this.findById(id);
    if (!transaction) return null;

    // If status changed to completed and card is involved, update balance
    if (status === 'completed' && transaction.status !== 'completed' && transaction.card_id) {
      if (transaction.transaction_type === 'debit') {
        await this.updateCardBalance(transaction.card_id, -transaction.amount);
      } else if (transaction.transaction_type === 'credit') {
        await this.updateCardBalance(transaction.card_id, transaction.amount);
      }
    }

    const updateData = { status, ...metadata };
    const fields = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    values.push(id);

    await pool.execute(
      `UPDATE transactions SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  // Get transaction statistics for a user
  static async getUserTransactionStats(userId, period = 'month') {
    let dateFilter = '';
    switch(period) {
      case 'day':
        dateFilter = 'AND t.transaction_date >= CURDATE()';
        break;
      case 'week':
        dateFilter = 'AND t.transaction_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)';
        break;
      case 'month':
        dateFilter = 'AND t.transaction_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)';
        break;
      case 'year':
        dateFilter = 'AND t.transaction_date >= DATE_SUB(CURDATE(), INTERVAL 365 DAY)';
        break;
    }

    const [stats] = await pool.execute(
      `SELECT 
        COUNT(*) as total_transactions,
        SUM(CASE WHEN t.transaction_type = 'debit' THEN t.amount ELSE 0 END) as total_spent,
        SUM(CASE WHEN t.transaction_type = 'credit' THEN t.amount ELSE 0 END) as total_received,
        SUM(CASE WHEN t.transaction_type = 'debit' AND t.category = 'Shopping' THEN t.amount ELSE 0 END) as shopping_spent,
        SUM(CASE WHEN t.transaction_type = 'debit' AND t.category = 'Entertainment' THEN t.amount ELSE 0 END) as entertainment_spent,
        AVG(t.amount) as average_transaction
       FROM transactions t
       WHERE t.user_id = ? 
       AND t.status = 'completed'
       ${dateFilter}`,
      [userId]
    );

    const [categoryStats] = await pool.execute(
      `SELECT 
        t.category,
        COUNT(*) as transaction_count,
        SUM(t.amount) as total_amount
       FROM transactions t
       WHERE t.user_id = ? 
       AND t.status = 'completed'
       AND t.transaction_type = 'debit'
       ${dateFilter}
       GROUP BY t.category
       ORDER BY total_amount DESC
       LIMIT 5`,
      [userId]
    );

    return {
      ...stats[0],
      categories: categoryStats
    };
  }

  // Delete transaction (admin only)
  static async delete(id) {
    await pool.execute('DELETE FROM transactions WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Transaction;