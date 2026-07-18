const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'recruitment_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test database connection
pool.getConnection()
  .then(async (conn) => {
    console.log('✓ Connected to MySQL Database');
    
    // Create table if it doesn't exist
    try {
      await conn.query(`
        CREATE TABLE IF NOT EXISTS recruits (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL UNIQUE,
          age INT NOT NULL,
          enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_email (email),
          INDEX idx_enrolled_at (enrolled_at)
        )
      `);
      console.log('✓ Recruits table verified/created');
    } catch (err) {
      console.error('✗ Table creation failed:', err.message);
    }
    
    conn.release();
  })
  .catch(err => {
    console.error('✗ Database connection failed:', err.message);
    process.exit(1);
  });

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is operational' });
});

// Get all recruits
app.get('/api/recruits', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM recruits ORDER BY enrolled_at DESC');
    conn.release();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recruits' });
  }
});

// Enlist a new recruit
app.post('/api/recruits', async (req, res) => {
  console.log('📋 Enlistment request received:', req.body);
  
  try {
    const { name, email, age } = req.body;

    // Validation
    if (!name || !email || !age) {
      console.log('❌ Missing fields:', { name, email, age });
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Ensure age is a number
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 150) {
      console.log('❌ Invalid age:', age);
      return res.status(400).json({ error: 'Age must be a valid number between 1 and 150' });
    }

    // Trim and validate email
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail.includes('@')) {
      console.log('❌ Invalid email:', email);
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    const conn = await pool.getConnection();
    const [result] = await conn.query(
      'INSERT INTO recruits (name, email, age) VALUES (?, ?, ?)',
      [name.trim(), trimmedEmail, ageNum]
    );
    conn.release();

    console.log('✓ Recruit enlisted successfully:', result.insertId);
    res.status(201).json({
      id: result.insertId,
      name,
      email: trimmedEmail,
      age: ageNum,
      message: '★ ENLISTMENT RECORDED ★',
    });
  } catch (err) {
    console.error('❌ Enlistment error:', err.message);
    console.error('Stack:', err.stack);
    
    // Check for duplicate email
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Email already enrolled in the Imperial Army' });
    }
    
    res.status(500).json({ 
      error: 'Failed to enlist recruit',
      details: err.message
    });
  }
});

// Get recruitment statistics
app.get('/api/stats', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [stats] = await conn.query(
      'SELECT COUNT(*) as total, AVG(age) as avg_age FROM recruits'
    );
    conn.release();
    res.json(stats[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Imperial Recruitment Server operational on port ${PORT}`);
  console.log(`📡 Visit http://localhost:${PORT}/api/health to verify`);
});
