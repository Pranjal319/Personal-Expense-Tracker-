# Personal Expense Tracker

A full-stack web application for tracking personal expenses with categories and analytics.

## Features

✅ **Expense Management**
- Add new expenses with description, amount, category, and date
- Edit existing expenses
- Delete expenses
- Categories: Food, Travel, Shopping

✅ **Analytics & Reporting**
- View total spending per day/week/month
- Interactive pie charts showing spending by category
- Bar charts displaying daily spending trends
- Percentage breakdown of spending by category
- Average daily spending calculations

✅ **User Interface**
- Clean, responsive design
- Real-time updates
- Mobile-friendly interface
- Modern gradient styling

## Tech Stack

**Backend:**
- Node.js with Express.js
- SQLite database
- RESTful API architecture
- CORS enabled for cross-origin requests

**Frontend:**
- React.js with functional components and hooks
- Chart.js with react-chartjs-2 for visualizations
- Axios for API calls
- CSS Grid and Flexbox for responsive layouts

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd expense-tracker
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server** (Terminal 1)
   ```bash
   cd backend
   npm start
   # Server will run on http://localhost:5000
   ```

2. **Start the Frontend Development Server** (Terminal 2)
   ```bash
   cd frontend
   npm start
   # Application will open in browser at http://localhost:3000
   ```

The frontend will automatically proxy API requests to the backend server.

## API Endpoints

### Expenses
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get expense by ID
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Analytics
- `GET /api/analytics?period=day|week|month` - Get spending analytics

## Project Structure

```
expense-tracker/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── expenses.db (created automatically)
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js
│       ├── index.css
│       ├── App.js
│       └── components/
│           ├── ExpenseForm.js
│           ├── ExpenseList.js
│           └── Analytics.js
└── README.md
```

## Usage

1. **Adding Expenses**: Fill out the form with description, amount, category, and date, then click "Add Expense"

2. **Managing Expenses**: 
   - Click "Edit" to modify an existing expense
   - Click "Delete" to remove an expense (with confirmation)

3. **Viewing Analytics**:
   - Switch between Day/Week/Month views using the period selector
   - View pie charts for category breakdown
   - See bar charts for daily spending trends
   - Check summary statistics in the stats cards

## Database

The application uses SQLite for data persistence. The database file (`expenses.db`) is created automatically in the backend directory when you first run the server.

## Development Scripts

**Backend:**
- `npm start` - Start the server
- `npm run dev` - Start with nodemon for auto-restart

**Frontend:**
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Features in Detail

### Expense Categories
- **Food**: Restaurant meals, groceries, snacks
- **Travel**: Transportation, hotels, vacation expenses
- **Shopping**: Clothes, electronics, household items

### Analytics Periods
- **Day**: Today's expenses only
- **Week**: Last 7 days
- **Month**: Last 30 days

### Charts and Visualizations
- **Pie Chart**: Visual breakdown of spending by category
- **Bar Chart**: Daily spending trends over time
- **Stats Cards**: Key metrics and totals
- **Category Cards**: Detailed breakdown with percentages

## Contributing

Feel free to submit issues and pull requests to improve the application.

## License

This project is open source and available under the [MIT License](LICENSE).