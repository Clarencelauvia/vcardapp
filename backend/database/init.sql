-- Create database
CREATE DATABASE IF NOT EXISTS vcard_app;
USE vcard_app;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    address TEXT,
    date_of_birth DATE,
    country_code VARCHAR(10) DEFAULT '+237',
    account_status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    user_type ENUM('basic', 'premium', 'admin') DEFAULT 'basic',
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_account_status (account_status)
);

-- Virtual cards table
CREATE TABLE virtual_cards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    card_name VARCHAR(100),
    card_number VARCHAR(255) NOT NULL,
    card_holder VARCHAR(255) NOT NULL,
    expiry_date VARCHAR(10),
    cvv VARCHAR(10),
    balance DECIMAL(15, 2) DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'CFA',
    card_type ENUM('visa', 'mastercard', 'PayPal', 'Momo', 'UBA', 'other') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    spending_limit DECIMAL(15, 2),
    card_color VARCHAR(50),
    card_details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_card_type (card_type),
    INDEX idx_is_active (is_active)
);

-- Transactions table
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    card_id INT,
    transaction_type ENUM('credit', 'debit', 'transfer') NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    description VARCHAR(255),
    merchant VARCHAR(255),
    category VARCHAR(100),
    status ENUM('completed', 'pending', 'failed', 'cancelled') DEFAULT 'pending',
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reference_id VARCHAR(100) UNIQUE,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (card_id) REFERENCES virtual_cards(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_transaction_date (transaction_date),
    INDEX idx_category (category)
);

-- Password reset tokens table
CREATE TABLE password_resets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_token (token),
    INDEX idx_user_id (user_id)
);

-- Sessions table 
CREATE TABLE user_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(500) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_token (token(255)),
    INDEX idx_user_id (user_id)
);

-- Card usage analytics
CREATE TABLE card_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    card_id INT,
    total_spent DECIMAL(15, 2) DEFAULT 0.00,
    total_transactions INT DEFAULT 0,
    monthly_spent DECIMAL(15, 2) DEFAULT 0.00,
    last_used TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (card_id) REFERENCES virtual_cards(id) ON DELETE CASCADE
);


INSERT INTO transaction_categories (name, description) VALUES
('Entertainment', 'Netflix, Spotify, Movies, Games'),
('Shopping', 'Amazon, eBay, Online Stores'),
('Food & Drink', 'Restaurants, Groceries, Delivery'),
('Transportation', 'Uber, Taxi, Fuel, Public Transport'),
('Utilities', 'Electricity, Water, Internet, Phone'),
('Healthcare', 'Medicines, Hospitals, Insurance'),
('Education', 'Courses, Books, Software'),
('Travel', 'Flights, Hotels, Vacations'),
('Income', 'Salary, Freelance, Refunds'),
('Transfer', 'Bank Transfers, Money Transfers');

-
INSERT INTO card_types_config (type, display_name, icon, color_gradient, supports_cvv, supports_expiry) VALUES
('visa', 'VISA Card', 'RiVisaLine', 'from-cyan-500 to-blue-600', TRUE, TRUE),
('mastercard', 'Mastercard', 'SiMastercard', 'from-purple-500 to-pink-600', TRUE, TRUE),
('PayPal', 'PayPal Account', 'FaPaypal', 'from-blue-500 to-cyan-600', FALSE, FALSE),
('Momo', 'Mobile Money', 'FaMobileAlt', 'from-green-500 to-emerald-600', FALSE, FALSE),
('UBA', 'UBA Account', 'FaUniversity', 'from-red-500 to-orange-600', FALSE, FALSE);