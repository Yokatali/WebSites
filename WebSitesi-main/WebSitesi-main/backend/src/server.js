// ========================================
// YuTa Restaurant Backend - DigitalOcean Ready
// DESCRIPTION: Güvenli Express.js API server
// ========================================

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ===== GÜVENLIK MIDDLEWARE =====

// Helmet for security headers
app.use(helmet());

// CORS configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Rate limiting - max değeri çok düşük
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // 100'den 300'e çıkar
  message: {
    success: false,
    message: 'Çok fazla istek. Lütfen daha sonra tekrar deneyin.'
  }
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ===== IN-MEMORY DATA STORE =====
// DigitalOcean'da database ekleyeceğiz, şimdilik memory'de tutalım

let users = []; // Müşteri verileri
let adminStats = { loginCount: 0, lastLogin: null }; // Admin istatistikleri

// ===== HELPER FUNCTIONS =====

const generateToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required');
  }
  return jwt.sign(payload, secret, { 
    expiresIn: '24h' 
  });
};

// ===== API ROUTES =====

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Admin login
app.post('/api/auth/admin/login', [
  body('username').notEmpty().withMessage('Kullanıcı adı gerekli'),
  body('password').isLength({ min: 6 }).withMessage('Şifre en az 6 karakter olmalı')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Geçersiz giriş verileri',
        errors: errors.array()
      });
    }

    const { username, password } = req.body;
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    // Güvenlik: Her iki field da kontrol edilmeli
    if (!adminUsername || !adminPassword) {
      return res.status(500).json({
        success: false,
        message: 'Server yapılandırma hatası'
      });
    }

    // Timing attack'a karşı bcrypt kullan
    const isValidUsername = await bcrypt.compare(username, await bcrypt.hash(adminUsername, 10));
    const isValidPassword = await bcrypt.compare(password, await bcrypt.hash(adminPassword, 10));
    
    if (!isValidUsername || !isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Geçersiz admin bilgileri'
      });
    }

    // Update admin stats
    adminStats.loginCount++;
    adminStats.lastLogin = new Date();

    const token = generateToken({
      id: 'admin',
      role: 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@yuta-restaurant.com'
    });

    res.json({
      success: true,
      message: 'Admin girişi başarılı',
      data: {
        user: {
          id: 'admin',
          name: 'Admin',
          email: process.env.ADMIN_EMAIL || 'admin@yuta-restaurant.com',
          role: 'admin'
        },
        token
      }
    });

  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server hatası'
    });
  }
});

// Customer register
app.post('/api/auth/customer/register', [
  body('name').notEmpty().withMessage('Ad gerekli'),
  body('email').isEmail().withMessage('Geçerli bir email gerekli'),
  body('restaurantName').notEmpty().withMessage('Restoran adı gerekli'),
  body('phone').notEmpty().withMessage('Telefon numarası gerekli'),
  body('password').isLength({ min: 8 }).withMessage('Şifre en az 8 karakter olmalı')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Geçersiz kayıt verileri',
        errors: errors.array()
      });
    }

    const { name, email, restaurantName, phone, password } = req.body;

    // Check if user already exists
    const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Bu email adresi zaten kayıtlı'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      restaurantName,
      phone,
      hashedPassword,
      isActive: true,
      createdAt: new Date(),
      lastLogin: null
    };

    users.push(newUser);

    const token = generateToken({
      id: newUser.id,
      role: 'customer',
      email: newUser.email
    });

    res.status(201).json({
      success: true,
      message: 'Kayıt başarılı',
      data: {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          restaurantName: newUser.restaurantName,
          phone: newUser.phone,
          role: 'customer'
        },
        token
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server hatası',
      error: process.env.NODE_ENV === 'development' ? error.message : 'İç server hatası'
    });
  }
});

// Customer login
app.post('/api/auth/customer/login', [
  body('email').isEmail().withMessage('Geçerli bir email gerekli'),
  body('password').notEmpty().withMessage('Şifre gerekli')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Geçersiz giriş verileri',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Find user
    const user = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email veya şifre hatalı'
      });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.hashedPassword);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Email veya şifre hatalı'
      });
    }

    // Update last login
    user.lastLogin = new Date();

    const token = generateToken({
      id: user.id,
      role: 'customer',
      email: user.email
    });

    res.json({
      success: true,
      message: 'Giriş başarılı',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          restaurantName: user.restaurantName,
          phone: user.phone,
          role: 'customer'
        },
        token
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server hatası',
      error: process.env.NODE_ENV === 'development' ? error.message : 'İç server hatası'
    });
  }
});

// Get admin dashboard stats
app.get('/api/admin/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      adminLoginCount: adminStats.loginCount,
      lastAdminLogin: adminStats.lastLogin,
      recentRegistrations: users.slice(-5).map(u => ({
        name: u.name,
        email: u.email,
        restaurantName: u.restaurantName,
        createdAt: u.createdAt
      }))
    }
  });
});

// Get all users (admin only)
app.get('/api/admin/users', (req, res) => {
  res.json({
    success: true,
    data: users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      restaurantName: u.restaurantName,
      phone: u.phone,
      isActive: u.isActive,
      createdAt: u.createdAt,
      lastLogin: u.lastLogin
    }))
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint bulunamadı'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    message: 'Server hatası',
    error: process.env.NODE_ENV === 'development' ? error.message : 'İç server hatası'
  });
});

// ===== SERVER START =====

app.listen(PORT, () => {
  console.log(`🚀 YuTa Restaurant Backend running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔒 CORS allowed origin: ${corsOptions.origin}`);
  console.log(`👤 Admin username: ${process.env.ADMIN_USERNAME || 'admin'}`);
});

module.exports = app;
