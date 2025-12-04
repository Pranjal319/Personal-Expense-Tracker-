import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Analytics from './components/Analytics';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/expenses`);
      setExpenses(response.data.expenses);
      setError('');
    } catch (err) {
      setError('Failed to fetch expenses');
      console.error('Error fetching expenses:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new expense
  const addExpense = async (expenseData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/expenses`, expenseData);
      setExpenses([response.data.expense, ...expenses]);
      setError('');
      return true;
    } catch (err) {
      setError('Failed to add expense');
      console.error('Error adding expense:', err);
      return false;
    }
  };

  // Update expense
  const updateExpense = async (id, expenseData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/expenses/${id}`, expenseData);
      setExpenses(expenses.map(exp => 
        exp.id === id ? response.data.expense : exp
      ));
      setEditingExpense(null);
      setError('');
      return true;
    } catch (err) {
      setError('Failed to update expense');
      console.error('Error updating expense:', err);
      return false;
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/expenses/${id}`);
      setExpenses(expenses.filter(exp => exp.id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete expense');
      console.error('Error deleting expense:', err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Personal Expense Tracker</h1>
        <p className="subtitle">Track your spending with categories and analytics</p>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="main-content">
        <div className="section">
          <h2>{editingExpense ? 'Edit Expense' : 'Add New Expense'}</h2>
          <ExpenseForm
            expense={editingExpense}
            onSubmit={editingExpense ? 
              (data) => updateExpense(editingExpense.id, data) : 
              addExpense
            }
            onCancel={() => setEditingExpense(null)}
            isEditing={!!editingExpense}
          />
        </div>

        <div className="section">
          <h2>Recent Expenses</h2>
          <ExpenseList
            expenses={expenses}
            loading={loading}
            onEdit={setEditingExpense}
            onDelete={deleteExpense}
          />
        </div>
      </div>

      <div className="section analytics-section">
        <Analytics />
      </div>
    </div>
  );
}

export default App;