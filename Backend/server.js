import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import db from './config.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//login , signup

app.post('/store/signup', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO customer (name, email, password, phone) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, phone || null]
    );

    res.status(201).json({
      message: 'Account created successfully',
      user: {
        id: result.insertId,
        name,
        email,
        phone: phone || null,
        role: 'user'
      }
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});

app.post('/store/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const [rows] = await db.query('SELECT * FROM customer WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//CUSTOMERS RUD (customer table)

app.get('/store/customers', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, phone, role FROM customer'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/store/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, role } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const [result] = await db.query(
      'UPDATE customer SET name = ?, email = ?, phone = ?, role = ? WHERE id = ?',
      [name, email, phone || null, role || 'user', id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json({
      message: 'Customer updated successfully',
      customer: { id: Number(id), name, email, phone: phone || null, role: role || 'user' }
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});

app.delete('/store/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM customer WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json({ message: 'Customer deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PRODUCTS CRUD

app.post('/store/products', async (req, res) => {
  try {
    const { image, name, description, price, stock } = req.body;

    if (!name || price === undefined || price === '') {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    const [result] = await db.query(
      'INSERT INTO products (image, name, description, price, stock) VALUES (?, ?, ?, ?, ?)',
      [image || null, name, description || null, price, stock ?? 0]
    );

    res.status(201).json({
      message: 'Product created successfully',
      product: {
        id: result.insertId,
        image: image || null,
        name,
        description: description || null,
        price: Number(price),
        stock: stock ?? 0
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/store/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/store/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { image, name, description, price, stock } = req.body;

    if (!name || price === undefined || price === '') {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    const [result] = await db.query(
      'UPDATE products SET image = ?, name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
      [image || null, name, description || null, price, stock ?? 0, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      message: 'Product updated successfully',
      product: {
        id: Number(id),
        image: image || null,
        name,
        description: description || null,
        price: Number(price),
        stock: stock ?? 0
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/store/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});