# QuestWell Backend API Documentation

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL database running
- OpenAI API key (for chat functionality)

### Installation

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Server runs on: `http://localhost:5000`

---

## 📋 API Endpoints for Postman Testing

### Base URL

```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**POST** `/auth/register`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "TAKER",
  "age": 25,
  "occupation": "Student"
}
```

**Response (201):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "TAKER"
    },
    "token": "jwt_token_here"
  }
}
```

---

### 2. Register Creator

**POST** `/auth/register`

**Request Body:**

```json
{
  "email": "creator@example.com",
  "password": "password123",
  "name": "Jane Smith",
  "role": "CREATOR",
  "organizationType": "NGO"
}
```

**Note:** Valid `organizationType` values are: `INDIVIDUAL`, `NGO`, `BUSINESS`

---

### 3. Login

**POST** `/auth/login`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "TAKER"
    },
    "token": "jwt_token_here"
  }
}
```

---

### 4. Get Current User

**GET** `/auth/me` *(Note: This is a GET request, not POST)*

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "TAKER",
      "skillLevel": "BEGINNER"
    }
  }
}
```

---

### 5. Logout

**POST** `/auth/logout`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Logged out successfully"
}
```

---

## 📝 Quest Endpoints

### 6. Get All Quests

**GET** `/quests`

**Query Parameters:**

- `status` - Filter by status (ACTIVE, COMPLETED, CANCELLED)
- `category` - Filter by category
- `difficulty` - Filter by difficulty
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Example:**

```
GET /quests?status=ACTIVE&category=WRITING&page=1&limit=10
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "quests": [
      {
        "id": "uuid",
        "title": "Write Blog Post",
        "description": "Write a 1000-word blog post",
        "category": "WRITING",
        "difficulty": "BEGINNER",
        "payment": 50.0,
        "deadline": "2026-02-01T00:00:00.000Z",
        "status": "ACTIVE",
        "creator": {
          "name": "Jane Smith"
        }
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "totalPages": 3
    }
  }
}
```

---

### 7. Get Quest by ID

**GET** `/quests/:id`

**Example:**

```
GET /quests/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "quest": {
      "id": "uuid",
      "title": "Write Blog Post",
      "description": "Write a 1000-word blog post about mental health",
      "category": "WRITING",
      "difficulty": "BEGINNER",
      "payment": 50.0,
      "deadline": "2026-02-01T00:00:00.000Z",
      "status": "ACTIVE",
      "requirements": ["Good writing skills", "Research ability"],
      "creator": {
        "id": "uuid",
        "name": "Jane Smith",
        "email": "creator@example.com"
      },
      "applications": []
    }
  }
}
```

---

### 8. Create Quest

**POST** `/quests`

**⚠️ Important:** Only users with `CREATOR` role can create quests. Make sure you:
1. Register with `"role": "CREATOR"` (see endpoint #2)
2. Login with that creator account
3. Use the creator's JWT token in the Authorization header

**Headers:**

```
Authorization: Bearer <creator_jwt_token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Design Logo for Startup",
  "description": "We need a modern, minimalist logo for our tech startup",
  "category": "DESIGN",
  "difficulty": "INTERMEDIATE",
  "payment": 150.0,
  "deadline": "2026-03-15T00:00:00.000Z",
  "requirements": [
    "Adobe Illustrator proficiency",
    "Portfolio required",
    "2-3 concept variations"
  ]
}
```

**Note:** Valid `category` values: `DESIGN`, `WRITING`, `DEVELOPMENT`, `DATA_ENTRY`, `MARKETING`, `TRANSLATION`, `OTHER`  
**Note:** Valid `difficulty` values: `BEGINNER`, `INTERMEDIATE`, `ADVANCED`

**Response (201):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "Quest created successfully",
  "data": {
    "quest": {
      "id": "uuid",
      "title": "Design Logo for Startup",
      "status": "ACTIVE"
    }
  }
}
```

---

### 9. Update Quest

**PUT** `/quests/:id`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "payment": 200.0
}
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Quest updated successfully",
  "data": {
    "quest": {
      "id": "uuid",
      "title": "Updated Title"
    }
  }
}
```

---

### 10. Delete Quest

**DELETE** `/quests/:id`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Quest deleted successfully"
}
```

---

## 📨 Application Endpoints

### 11. Apply to Quest

**POST** `/applications`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "questId": "quest-uuid-here",
  "coverLetter": "I am excited to work on this quest because..."
}
```

**Response (201):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "Application submitted successfully",
  "data": {
    "application": {
      "id": "uuid",
      "questId": "quest-uuid",
      "status": "PENDING"
    }
  }
}
```

---

### 12. Get User's Applications

**GET** `/applications/my-applications`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "applications": [
      {
        "id": "uuid",
        "status": "PENDING",
        "coverLetter": "I am excited...",
        "quest": {
          "title": "Write Blog Post",
          "payment": 50.0
        }
      }
    ]
  }
}
```

---

### 13. Accept Application

**PUT** `/applications/:id/accept`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Application accepted",
  "data": {
    "application": {
      "id": "uuid",
      "status": "ACCEPTED"
    }
  }
}
```

---

### 14. Reject Application

**PUT** `/applications/:id/reject`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Application rejected"
}
```

---

## ⭐ Review Endpoints

### 15. Create Review

**POST** `/reviews`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "questId": "quest-uuid",
  "revieweeId": "user-uuid",
  "rating": 5,
  "comment": "Great work! Very professional and delivered on time."
}
```

**Response (201):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "Review created successfully",
  "data": {
    "review": {
      "id": "uuid",
      "rating": 5,
      "comment": "Great work!"
    }
  }
}
```

---

### 16. Get User Reviews

**GET** `/reviews/user/:userId`

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "reviews": [
      {
        "id": "uuid",
        "rating": 5,
        "comment": "Great work!",
        "reviewer": {
          "name": "John Doe"
        },
        "quest": {
          "title": "Write Blog Post"
        }
      }
    ],
    "stats": {
      "averageRating": 4.8,
      "totalReviews": 15
    }
  }
}
```

---

## 💬 Chat Endpoints

### 17. Get Chat Messages

**GET** `/chat/messages`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "messages": [
      {
        "id": "uuid",
        "content": "Hello, I need help with anxiety",
        "sender": "USER",
        "timestamp": "2026-01-21T10:00:00.000Z"
      },
      {
        "id": "uuid",
        "content": "I'm here to help. Can you tell me more?",
        "sender": "AI",
        "timestamp": "2026-01-21T10:00:05.000Z"
      }
    ]
  }
}
```

---

### 18. Send Chat Message

**POST** `/chat/message`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "message": "I'm feeling stressed about work"
}
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "userMessage": {
      "id": "uuid",
      "content": "I'm feeling stressed about work",
      "sender": "USER"
    },
    "aiResponse": {
      "id": "uuid",
      "content": "I understand work stress can be overwhelming. Let's talk about it...",
      "sender": "AI"
    }
  }
}
```

---

## 👤 User Endpoints

### 19. Get User Profile

**GET** `/users/profile`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "TAKER",
      "skillLevel": "BEGINNER",
      "age": 25,
      "bio": "Passionate about learning",
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  }
}
```

---

### 20. Update User Profile

**PUT** `/users/profile`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "name": "John Updated",
  "bio": "Updated bio",
  "skillLevel": "INTERMEDIATE"
}
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully"
}
```

---

### 21. Get User Stats

**GET** `/users/stats`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "stats": {
      "questsCompleted": 15,
      "totalEarnings": 750.0,
      "averageRating": 4.8,
      "successRate": 95,
      "activeQuests": 3
    }
  }
}
```

---

### 22. Get User's Quests

**GET** `/users/:userId/quests`

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "quests": [
      {
        "id": "uuid",
        "title": "Quest Title",
        "status": "COMPLETED",
        "payment": 50.0
      }
    ]
  }
}
```

---

## 🔔 Notification Endpoints

### 23. Get User Notifications

**GET** `/notifications`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "notifications": [
      {
        "id": "uuid",
        "type": "APPLICATION_ACCEPTED",
        "title": "Application Accepted!",
        "message": "Your application for 'Write Blog Post' has been accepted",
        "isRead": false,
        "createdAt": "2026-01-21T10:00:00.000Z"
      }
    ],
    "unreadCount": 3
  }
}
```

---

### 24. Mark Notification as Read

**PUT** `/notifications/:id/read`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Notification marked as read"
}
```

---

### 25. Mark All Notifications as Read

**PUT** `/notifications/read-all`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "All notifications marked as read"
}
```

---

## ⚙️ Settings Endpoints

### 26. Get User Settings

**GET** `/settings`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "settings": {
      "emailNotifications": true,
      "pushNotifications": true,
      "questReminders": true,
      "newsletter": false,
      "profileVisibility": "PUBLIC",
      "showEmail": false
    }
  }
}
```

---

### 27. Update Settings

**PUT** `/settings`

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "emailNotifications": false,
  "pushNotifications": true,
  "profileVisibility": "PRIVATE"
}
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Settings updated successfully"
}
```

---

## 👑 Admin Endpoints

### 28. Admin Login

**POST** `/auth/login`

**Request Body:**

```json
{
  "email": "admin@questwell.com",
  "password": "admin123"
}
```

_(Note: Create an admin user first by setting role to ADMIN in database)_

---

### 29. Get Admin Dashboard Stats

**GET** `/admin/dashboard`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "stats": {
      "totalUsers": 1250,
      "totalQuests": 450,
      "activeQuests": 180,
      "totalRevenue": 125000.0,
      "userGrowth": 15.5,
      "questGrowth": 12.3
    }
  }
}
```

---

### 30. Get All Users (Admin)

**GET** `/admin/users`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

**Query Parameters:**

- `role` - Filter by role
- `page`, `limit` - Pagination

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "users": [
      {
        "id": "uuid",
        "email": "user@example.com",
        "name": "User Name",
        "role": "TAKER",
        "createdAt": "2026-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 1250,
      "page": 1,
      "limit": 20
    }
  }
}
```

---

### 31. Update User (Admin)

**PUT** `/admin/users/:id`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**

```json
{
  "role": "CREATOR",
  "isActive": true
}
```

---

### 32. Delete User (Admin)

**DELETE** `/admin/users/:id`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

---

### 33. Get All Quests (Admin)

**GET** `/admin/quests`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

---

### 34. Update Quest (Admin)

**PUT** `/admin/quests/:id`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

---

### 35. Get Admin Analytics

**GET** `/admin/analytics`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

**Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "analytics": {
      "usersByRole": {
        "TAKER": 800,
        "CREATOR": 450
      },
      "questsByCategory": {
        "WRITING": 120,
        "DESIGN": 80
      },
      "revenueByMonth": [...]
    }
  }
}
```

---

### 36. Get Transactions (Admin)

**GET** `/admin/transactions`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

---

### 37. Get Reports (Admin)

**GET** `/admin/reports`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

---

### 38. Resolve Report (Admin)

**PUT** `/admin/reports/:id/resolve`

**Headers:**

```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**

```json
{
  "resolution": "User warned and content removed"
}
```

---

## 🧪 Postman Testing Workflow

### Step 1: Register & Login

1. **Register a Taker**: Use endpoint #1
2. **Register a Creator**: Use endpoint #2
3. **Login as Taker**: Use endpoint #3, save the token
4. **Login as Creator**: Use endpoint #3, save the token

### Step 2: Create Quest (as Creator)

1. Use Creator's token in Authorization header
2. Create quest using endpoint #8

### Step 3: Apply to Quest (as Taker)

1. Use Taker's token
2. Get quests using endpoint #6
3. Apply to quest using endpoint #11

### Step 4: Accept Application (as Creator)

1. Use Creator's token
2. Accept application using endpoint #13

### Step 5: Test Chat

1. Use any user's token
2. Send message using endpoint #18

### Step 6: Create Review

1. After quest completion
2. Use endpoint #15

---

## 🔑 Environment Variables

Create `.env` file with:

```env
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/questwell?schema=public"
PORT=5000
NODE_ENV=development
JWT_SECRET="questwell-super-secret-jwt-key-2026"
JWT_EXPIRES_IN="7d"
OPENAI_API_KEY="your-openai-api-key-here"
CORS_ORIGIN="http://localhost:5173"
```

---

## 📊 Response Format

### Success Response

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success message",
  "data": { ... }
}
```

### Error Response

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message"
}
```

---

## 🛡️ Authentication

Most endpoints require JWT authentication. Include in headers:

```
Authorization: Bearer <your_jwt_token>
```

Get token from:

- Register endpoint (#1, #2)
- Login endpoint (#3)

---

## 📝 Notes

1. **OpenAI API Key**: Chat endpoints require valid OpenAI API key
2. **Admin Access**: Create admin user manually in database with `role = 'ADMIN'`
3. **Pagination**: Default page size is 10, max is 100
4. **Rate Limiting**: 100 requests per 15 minutes for general API, 5 requests per 15 minutes for auth endpoints

---

## 🐛 Common Issues

**"Unauthorized" Error**

- Check if token is included in Authorization header
- Verify token hasn't expired (7 day expiry)

**"Forbidden" Error**

- User role doesn't have permission
- Use correct user type (Creator for creating quests, Admin for admin endpoints)

**Database Connection Error**

- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`

---

## 🎯 Quick Test Collection

Save this as Postman collection for quick testing:

1. Health Check: `GET http://localhost:5000/health`
2. Register: `POST http://localhost:5000/api/auth/register`
3. Login: `POST http://localhost:5000/api/auth/login`
4. Get Quests: `GET http://localhost:5000/api/quests`

Happy Testing! 🚀
