import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const API_BASE_URL = 'http://localhost:5000/api';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async (period) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/analytics?period=${period}`);
      setAnalytics(response.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics(selectedPeriod);
  }, [selectedPeriod]);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const pieChartData = {
    labels: analytics?.categoryTotals.map(item => item.category) || [],
    datasets: [
      {
        data: analytics?.categoryTotals.map(item => item.total) || [],
        backgroundColor: [
          '#FF6B6B', // Food - Red
          '#4ECDC4', // Travel - Teal
          '#45B7D1', // Shopping - Blue
          '#96CEB4', // Additional colors if needed
          '#FFEAA7',
          '#DDA0DD'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  const barChartData = {
    labels: analytics?.dailyTotals.map(item => {
      const date = new Date(item.date);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }) || [],
    datasets: [
      {
        label: 'Daily Spending',
        data: analytics?.dailyTotals.map(item => item.total) || [],
        backgroundColor: 'rgba(102, 126, 234, 0.6)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2,
        borderRadius: 4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        }
      }
    }
  };

  const barChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toFixed(2);
          }
        }
      }
    },
    plugins: {
      ...chartOptions.plugins,
      title: {
        display: true,
        text: `Daily Spending - ${selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}`
      }
    }
  };

  const getPeriodLabel = (period) => {
    switch(period) {
      case 'day': return 'Today';
      case 'week': return 'This Week';
      case 'month': return 'This Month';
      default: return 'This Month';
    }
  };

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  return (
    <div>
      <div className="analytics-controls">
        <h2>Spending Analytics</h2>
        <div className="period-selector">
          <button
            className={`period-btn ${selectedPeriod === 'day' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('day')}
          >
            Day
          </button>
          <button
            className={`period-btn ${selectedPeriod === 'week' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('week')}
          >
            Week
          </button>
          <button
            className={`period-btn ${selectedPeriod === 'month' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('month')}
          >
            Month
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{formatAmount(analytics?.totalSpending)}</div>
          <div className="stat-label">Total Spending ({getPeriodLabel(selectedPeriod)})</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{analytics?.categoryTotals.length || 0}</div>
          <div className="stat-label">Categories Used</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{analytics?.dailyTotals.length || 0}</div>
          <div className="stat-label">Days with Expenses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {analytics?.dailyTotals.length > 0 
              ? formatAmount(analytics.totalSpending / analytics.dailyTotals.length)
              : '$0.00'
            }
          </div>
          <div className="stat-label">Average Daily Spending</div>
        </div>
      </div>

      {analytics?.categoryTotals.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '20px' }}>
          <div className="chart-container">
            <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>Spending by Category</h3>
            <div style={{ height: '300px' }}>
              <Pie data={pieChartData} options={chartOptions} />
            </div>
          </div>

          {analytics?.dailyTotals.length > 0 && (
            <div className="chart-container">
              <div style={{ height: '300px' }}>
                <Bar data={barChartData} options={barChartOptions} />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <p>No spending data available for {getPeriodLabel(selectedPeriod).toLowerCase()}.</p>
          <p>Add some expenses to see your analytics!</p>
        </div>
      )}

      {analytics?.categoryTotals.length > 0 && (
        <div className="chart-container">
          <h3 style={{ marginBottom: '15px' }}>Category Breakdown</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            {analytics.categoryTotals.map((item, index) => (
              <div key={item.category} className="stat-card">
                <div className="stat-value" style={{ color: pieChartData.datasets[0].backgroundColor[index] }}>
                  {formatAmount(item.total)}
                </div>
                <div className="stat-label">{item.category}</div>
                <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                  {((item.total / analytics.totalSpending) * 100).toFixed(1)}% of total
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;