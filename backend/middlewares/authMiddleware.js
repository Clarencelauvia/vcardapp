const { verifyToken } = require('../utils/tokenService');

const authMiddleware = {
  // Middleware to verify JWT token
  verifyToken: (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Access denied. No token provided.'
      });
    }

    const token = authHeader.split(' ')[1];
    
    try {
      const decoded = verifyToken(token);
      
      if (!decoded) {
        return res.status(401).json({
          success: false,
          error: 'Invalid or expired token'
        });
      }

      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
  },

  // Middleware for optional authentication 
  optionalAuth: (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = verifyToken(token);
      
      if (decoded) {
        req.user = decoded;
      }
    }
    
    next();
  },

  // Middleware to check user role
  requireRole: (role) => {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required'
        });
      }

      if (req.user.userType !== role) {
        return res.status(403).json({
          success: false,
          error: 'Insufficient permissions'
        });
      }

      next();
    };
  },

  // Middleware to check if token is about to expire (for auto-refresh)
  checkTokenExpiry: (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = verifyToken(token);
      
      if (decoded) {
        const now = Math.floor(Date.now() / 1000);
        const expiresIn = decoded.exp - now;
        
        // If token expires in less than 1 minute, add header for frontend to refresh
        if (expiresIn < 60) {
          res.set('X-Token-Expiring-Soon', 'true');
          res.set('X-Token-Expires-In', expiresIn.toString());
        }
      }
    }
    
    next();
  }
};

module.exports = authMiddleware;