import React from 'react';

const ExpenseList = ({ expenses, loading, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getCategoryClass = (category) => {
    return `category-${category.toLowerCase()}`;
  };

  if (loading) {
    return <div className="loading">Loading expenses...</div>;
  }

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        No expenses found. Add your first expense to get started!
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div className="expense-info">
            <div className="expense-description">{expense.description}</div>
            <div className="expense-details">
              <span className={`expense-category ${getCategoryClass(expense.category)}`}>
                {expense.category}
              </span>
              <span>{formatDate(expense.date)}</span>
            </div>
          </div>
          <div className="expense-amount">{formatAmount(expense.amount)}</div>
          <div className="expense-actions">
            <button onClick={() => onEdit(expense)}>Edit</button>
            <button 
              className="btn-danger" 
              onClick={() => {
                if (window.confirm('Are you sure you want to delete this expense?')) {
                  onDelete(expense.id);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;