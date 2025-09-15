# Multi-Tenant SaaS Notes Application

A secure, multi-tenant SaaS application that allows companies to manage their notes with role-based access control and subscription-based features.

## 🚀 Live Demo

- Frontend: [https://your-frontend-url.vercel.app](https://your-frontend-url.vercel.app)
- Backend API: [https://your-backend-url.vercel.app](https://your-backend-url.vercel.app)

## ✨ Features

- 🏢 **Multi-Tenant Architecture**: Secure data isolation between different companies
- 🔐 **Role-Based Access Control**: Admin and Member roles with different permissions
- 💳 **Subscription Plans**: Free and Pro plans with different feature sets
- 📝 **Notes Management**: Full CRUD operations for notes
- 🌐 **Modern Stack**: React frontend with Node.js/Express backend
- ☁️ **Cloud Deployment**: Hosted on Vercel for scalability and reliability

## 🏗️ Architecture

### Multi-Tenancy Approach

This application implements a shared schema with tenant ID column approach for multi-tenancy. This design choice was made for:

- **Simplicity**: Easier to maintain and develop
- **Cost-effectiveness**: Single database instance for all tenants
- **Resource sharing**: Efficient utilization of database resources
- **Consistent performance**: All tenants benefit from database optimizations

### Security Measures

- Tenant isolation is enforced at the middleware level
- JWT tokens include tenant information for additional security
- Database queries are automatically scoped to the current tenant
- Role-based middleware ensures proper access control

## 🔑 Authentication

The application uses JWT-based authentication with the following test accounts:

| Email             | Password | Role   | Tenant |
| ----------------- | -------- | ------ | ------ |
| admin@acme.test   | password | Admin  | Acme   |
| user@acme.test    | password | Member | Acme   |
| admin@globex.test | password | Admin  | Globex |
| user@globex.test  | password | Member | Globex |

### Role Permissions

- **Admin**:

  - Invite new users
  - Upgrade subscription plan
  - All Member permissions

- **Member**:
  - Create notes
  - View notes
  - Edit notes
  - Delete notes

## 💎 Subscription Plans

### Free Plan

- Maximum 3 notes per tenant
- Basic features

### Pro Plan

- Unlimited notes
- All basic features
- Priority support

## 🔌 API Endpoints

### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Notes

- `POST /notes` - Create a note
- `GET /notes` - List all notes for current tenant
- `GET /notes/:id` - Retrieve a specific note
- `PUT /notes/:id` - Update a note
- `DELETE /notes/:id` - Delete a note

### Tenant Management

- `POST /tenants/:slug/upgrade` - Upgrade tenant's plan (Admin only)

### System

- `GET /health` - Health check endpoint

## 🛠️ Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB
- JWT Authentication

### Frontend

- React
- Vite
- Context API for state management
- Tailwind CSS

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- MongoDB
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/saas-notes-app.git
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd frontend
npm install
```

4. Set up environment variables:

Backend (.env):

```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
```

Frontend (.env):

```
VITE_API_URL=http://localhost:3000
```

5. Start the development servers:

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

## 🧪 Testing

The application includes automated tests to verify:

- Health endpoint availability
- Authentication and authorization
- Tenant isolation
- Role-based access control
- Subscription plan limits
- CRUD operations
- Frontend accessibility

Run tests with:

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 License

MIT License - see the [LICENSE](LICENSE) file for details

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🤝 Support

For support, email support@your-domain.com or open an issue in the GitHub repository.
