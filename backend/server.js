const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'expenses.db');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// Routes

// Get all expenses
app.get('/api/expenses', (req, res) => {
  db.all('SELECT * FROM expenses ORDER BY date DESC, created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ expenses: rows });
  });
});

// Get expense by ID
app.get('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM expenses WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Expense not found' });
      return;
    }
    res.json({ expense: row });
  });
});

// Add new expense
app.post('/api/expenses', (req, res) => {
  const { description, amount, category, date } = req.body;
  
  if (!description || !amount || !category || !date) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  const id = uuidv4();
  const stmt = db.prepare('INSERT INTO expenses (id, description, amount, category, date) VALUES (?, ?, ?, ?, ?)');
  
  stmt.run([id, description, amount, category, date], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      expense: {
        id,
        description,
        amount,
        category,
        date
      }
    });
  });
  
  stmt.finalize();
});

// Update expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { description, amount, category, date } = req.body;
  
  if (!description || !amount || !category || !date) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  const stmt = db.prepare('UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?');
  
  stmt.run([description, amount, category, date, id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Expense not found' });
      return;
    }
    res.json({
      expense: {
        id,
        description,
        amount,
        category,
        date
      }
    });
  });
  
  stmt.finalize();
});

// Delete expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  
  const stmt = db.prepare('DELETE FROM expenses WHERE id = ?');
  
  stmt.run([id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Expense not found' });
      return;
    }
    res.json({ message: 'Expense deleted successfully' });
  });
  
  stmt.finalize();
});

// Get spending analytics
app.get('/api/analytics', (req, res) => {
  const { period = 'month' } = req.query;
  
  let dateFilter = '';
  const today = new Date();
  
  switch (period) {
    case 'day':
      dateFilter = `WHERE date = date('now')`;
      break;
    case 'week':
      dateFilter = `WHERE date >= date('now', '-7 days')`;
      break;
    case 'month':
      dateFilter = `WHERE date >= date('now', '-30 days')`;
      break;
    default:
      dateFilter = '';
  }
  
  // Get total spending by category
  db.all(`SELECT category, SUM(amount) as total FROM expenses ${dateFilter} GROUP BY category`, (err, categoryTotals) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    // Get daily spending for the period
    db.all(`SELECT date, SUM(amount) as total FROM expenses ${dateFilter} GROUP BY date ORDER BY date`, (err, dailyTotals) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      // Get overall total
      db.get(`SELECT SUM(amount) as total FROM expenses ${dateFilter}`, (err, overallTotal) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        
        res.json({
          period,
          categoryTotals: categoryTotals || [],
          dailyTotals: dailyTotals || [],
          totalSpending: overallTotal?.total || 0
        });
      });
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});