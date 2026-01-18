const User = require('../models/user');
const PasswordReset = require('../models/passwordreset');
const { generateToken, verifyToken } = require('../utils/tokenService');
const { sendResetEmail } = require('../utils/emailService');
const { validationResult } = require('express-validator');

const authController = {
  // Register new user
  register: async (req, res) => {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { 
        first_name, 
        last_name, 
        email, 
        password, 
        confirm_password,
        phone_number, 
        address, 
        date_of_birth,
        country_code 
      } = req.body;

      // Check if passwords match
      if (password !== confirm_password) {
        return res.status(400).json({
          success: false,
          error: 'Passwords do not match'
        });
      }

      // Check if user already exists
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'User with this email already exists'
        });
      }

      // Create new user
      const userData = {
        first_name,
        last_name,
        email,
        password,
        phone_number,
        address,
        date_of_birth,
        country_code
      };

      const user = await User.create(userData);

      // Generate JWT token
      const token = generateToken({ userId: user.id, email: user.email });

      // Remove password from response
      delete user.password;

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user,
          token
        }
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        error: 'Registration failed. Please try again.'
      });
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Email and password are required'
        });
      }

      // Check if user exists
      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Invalid credentials'
        });
      }

      // Verify password
      const isValidPassword = await User.verifyPassword(email, password);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          error: 'Invalid credentials'
        });
      }

      // Check if account is active
      if (user.account_status !== 'active') {
        return res.status(403).json({
          success: false,
          error: 'Account is not active. Please contact support.'
        });
      }

      // Generate JWT token
      const token = generateToken({ 
        userId: user.id, 
        email: user.email,
        userType: user.user_type 
      });

      // Remove password from response
      delete user.password;

      // Get user stats
      const stats = await User.getUserStats(user.id);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user,
          token,
          stats
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        error: 'Login failed. Please try again.'
      });
    }
  },

  

}

