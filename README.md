# Food Order App

A comprehensive food ordering application with three user roles: Admin, Hotel Owner, and Customer.

## Technology Stack

- **Frontend**: Next.js 14+ (TypeScript) with App Router
- **Backend**: Python 3.11+ with FastAPI framework
- **Database**: PostgreSQL 15+
- **ORM**: SQLAlchemy 2.0+ with Alembic for migrations
- **Authentication**: JWT-based authentication
- **Payment Gateway**: Razorpay integration
- **Deployment**: Docker containers

## Project Structure

```
food-order-app/
├── frontend/          # Next.js frontend application
├── backend/           # FastAPI backend application
└── docker/           # Docker configuration files
```

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.11+
- PostgreSQL 15+
- Docker and Docker Compose (optional)

### Local Development Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run database migrations:
```bash
alembic upgrade head
```

6. Start the backend server:
```bash
uvicorn app.main:app --reload
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

### Docker Setup

1. Navigate to docker directory:
```bash
cd docker
```

2. Start all services:
```bash
docker-compose up -d
```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## Access Points

- Customer Login: `http://localhost:3000/customer`
- Admin Login: `http://localhost:3000/admin`
- Hotel Owner Login: `http://localhost:3000/customer` (same as customer, role-based)

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/register` - Customer registration
- `POST /api/v1/auth/hotel-owner/register` - Hotel owner registration

### Customer
- `GET /api/v1/customer/hotels` - List hotels
- `GET /api/v1/customer/hotels/{id}/food-items` - Get food items
- `GET /api/v1/customer/cart` - Get cart
- `POST /api/v1/customer/cart` - Add to cart
- `POST /api/v1/customer/orders` - Create order

### Hotel Owner
- `GET /api/v1/hotel-owner/profile` - Get profile
- `PUT /api/v1/hotel-owner/profile` - Update profile
- `GET /api/v1/hotel-owner/food-items` - List food items
- `POST /api/v1/hotel-owner/food-items` - Add food item

### Admin
- `GET /api/v1/admin/service-costs` - Get service costs
- `PUT /api/v1/admin/service-costs` - Update service costs
- `GET /api/v1/admin/payment-config` - Get payment config
- `PUT /api/v1/admin/payment-config` - Update payment config

## Development

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Database Migrations

```bash
# Create migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

## License

MIT

