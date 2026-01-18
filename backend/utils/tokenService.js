const jwt = require('jsonwebtoken');
require('dotenv').config();

const tokenService = {
  // Generate access token (expires in 5 minutes)
  generateToken: (payload) => {
    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '5m' }
    );
  },

  // Generate refresh token (expires in 30 days)
  generateRefreshToken: (payload) => {
    return jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRE || '1d' }
    );
  },

  // Verify access token
  verifyToken: (token) => {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return null;
    }
  },

  // Verify refresh token
  verifyRefreshToken: (token) => {
    try {
      return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    } catch (error) {
      return null;
    }
  },

  // Decode token without verification (for getting payload)
  decodeToken: (token) => {
    try {
      return jwt.decode(token);
    } catch (error) {
      return null;
    }
  },

  // Check if token is expired
  isTokenExpired: (token) => {
    try {
      const decoded = jwt.decode(token);
      if (!decoded || !decoded.exp) return true;
      
      const currentTime = Math.floor(Date.now() / 1000);
      return decoded.exp < currentTime;
    } catch (error) {
      return true;
    }
  },

  // Refresh access token using refresh token
  refreshAccessToken: (refreshToken) => {
    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      
      // Remove iat and exp from payload
      const { iat, exp, ...payload } = decoded;
      
      // Generate new access token
      const newAccessToken = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '5m' }
      );
      
      return {
        success: true,
        accessToken: newAccessToken,
        expiresIn: '5m'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Invalid or expired refresh token'
      };
    }
  },

  // Get token expiration time in seconds
  getTokenExpiration: () => {
    const expire = process.env.JWT_EXPIRE || '5m';
    const match = expire.match(/^(\d+)([mhd])$/);
    
    if (!match) return 300; // Default 5 minutes (300 seconds)
    
    const [, value, unit] = match;
    const numValue = parseInt(value);
    
    switch(unit) {
      case 'm': // minutes
        return numValue * 60;
      case 'h': // hours
        return numValue * 60 * 60;
      case 'd': // days
        return numValue * 24 * 60 * 60;
      default:
        return 300; // 5 minutes default
    }
  }
};

module.exports = tokenService;