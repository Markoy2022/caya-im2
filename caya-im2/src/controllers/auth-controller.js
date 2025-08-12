const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createUser, ifEmailExists } = require('../models/auth-model');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await ifEmailExists(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await createUser(name, email, hashedPassword);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt with email:', email); // Debug log

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await ifEmailExists(email);
    console.log('User found:', !!user); // Debug log

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log('Password valid:', isPasswordValid); // Debug log

    // ...existing code...
  } catch (error) {
    console.error('Detailed login error:', error); // Enhanced error logging
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { register, login };