# Expense Manager

## Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- Frontend: React (Vite), TailwindCSS, axios, react-router

## Run Locally
### Backend
```
cd server
cp .env.example .env
# fill MONGO_URI and JWT_SECRET
npm install
npm run dev
```
### Frontend
```
cd client
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173 and set VITE_API_URL in client/.env if different.

## API
- POST /api/auth/register { username, password }
- POST /api/auth/login { username, password }
- POST /api/expenses
- GET /api/expenses?page=1&limit=10&category=Food&search=coffee&sort=amount:desc
- GET /api/expenses/:id
- PUT /api/expenses/:id
- DELETE /api/expenses/:id

Calculated field: `totalWithTax = amount + amount * taxRate / 100` on create/update.

<!-- # Architecture

## Backend
- Express API with JWT auth middleware.
- Mongoose models: User, Expense.
- Controllers: authController, expenseController.
- Routes: /api/auth, /api/expenses.
- calcTotalWithTax helper ensures `totalWithTax` is derived from `amount` and `taxRate`.

## Database Schema
### User
- username: string (unique, required)
- password: string (hashed)

### Expense
- userId: ObjectId -> User
- title: string
- category: enum ["Food","Transport","Bills","Shopping","Entertainment","Misc"]
- isPaid: boolean
- amount: number
- taxRate: number
- totalWithTax: number (calculated)

## Frontend
- Pages: Login, Register, Dashboard.
- Components: ExpenseForm, ExpenseList, Pagination, Filter.
- Axios instance with Authorization header.
 -->

