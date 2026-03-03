# QuestWell Backend Setup Guide

## 📋 Prerequisites

Before running the database migration, ensure you have:

1. **PostgreSQL Installed**
   - Download from: https://www.postgresql.org/download/windows/
   - During installation, remember your postgres password
   - Default port: 5432

2. **PostgreSQL Running**
   - Check if running: `Get-Service postgresql*`
   - Start service if needed: `Start-Service postgresql-x64-XX`

## 🚀 Quick Start

### Step 1: Verify PostgreSQL Installation

```powershell
# Check if PostgreSQL is installed
Get-Service postgresql*

# Or check using psql
psql --version
```

### Step 2: Create Database

```powershell
# Connect to PostgreSQL (enter your postgres password when prompted)
psql -U postgres

# Inside psql, run:
CREATE DATABASE questwell;
\q
```

### Step 3: Configure Environment Variables

Edit the `.env` file and update the DATABASE_URL with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/questwell?schema=public"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### Step 4: Run Prisma Migration

```bash
npm run prisma:migrate
```

This will:

- Create all database tables
- Set up relationships and constraints
- Apply indexes for performance

### Step 5: Seed Database (Optional)

```bash
npm run prisma:seed
```

This creates demo accounts:

- **Admin**: admin@questwell.com / Demo@123
- **Quest Taker**: taker@demo.com / Demo@123
- **Quest Creator**: creator@demo.com / Demo@123

### Step 6: View Database

```bash
npm run prisma:studio
```

Opens visual database browser at http://localhost:5555

## 🗄️ Database Schema Overview

### Tables Created:

- **users** - Quest Takers, Creators, and Admins
- **quests** - All posted tasks/quests
- **applications** - Quest applications from Takers
- **reviews** - Ratings and feedback
- **chat_messages** - AI therapist chat history
- **transactions** - Payment records
- **reports** - User reports and moderation
- **notifications** - User notifications
- **settings** - User preferences
- **admin_logs** - Audit trail for admin actions

### Key Relationships:

- Users → Quests (1:Many as Creator)
- Users → Applications (1:Many as Taker)
- Quests → Applications (1:Many)
- Users ↔ Reviews (Many:Many)
- Users → Transactions (1:Many)

## 🔧 Useful Commands

```bash
# Generate Prisma Client (after schema changes)
npm run prisma:generate

# Create new migration
npm run prisma:migrate

# View database in browser
npm run prisma:studio

# Reset database (⚠️ DELETES ALL DATA)
npx prisma migrate reset

# Check migration status
npx prisma migrate status

# Format schema file
npx prisma format
```

## 📊 Sample Queries

After seeding, you can test queries in Prisma Studio or code:

```typescript
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Get all active quests with creator info
const quests = await prisma.quest.findMany({
  where: { status: "ACTIVE" },
  include: { creator: true },
});

// Get user with all their quests
const user = await prisma.user.findUnique({
  where: { email: "creator@demo.com" },
  include: { questsCreated: true },
});
```

## 🐛 Troubleshooting

### "Connection refused" error

- PostgreSQL service not running
- Run: `Start-Service postgresql-x64-XX`

### "Authentication failed"

- Wrong password in DATABASE_URL
- Check your PostgreSQL password

### "Database does not exist"

- Create database: `CREATE DATABASE questwell;`
- Run in psql as postgres user

### Port 5432 already in use

- Another PostgreSQL instance running
- Check: `Get-Process -Name postgres`

## 🔐 Security Notes

- Never commit `.env` file to git
- Change JWT_SECRET in production
- Use strong passwords for PostgreSQL
- Enable SSL for production database

## ✅ Verification Checklist

- [ ] PostgreSQL installed and running
- [ ] Database 'questwell' created
- [ ] .env file configured with correct DATABASE_URL
- [ ] Migration completed successfully
- [ ] Prisma Client generated
- [ ] Database seeded (optional)
- [ ] Prisma Studio opens and shows tables

## 📚 Next Steps

Once database setup is complete:

1. **Build Authentication API** - JWT-based auth endpoints
2. **User Management API** - CRUD operations for users
3. **Quest API** - Create, browse, filter quests
4. **Application API** - Apply to quests, manage applications
5. **Review System** - Rate and review completed quests
6. **Payment Integration** - Transaction handling
7. **AI Chat Integration** - Connect therapist chatbot
8. **Admin Dashboard** - Moderation and analytics

## 🆘 Need Help?

Check the Prisma documentation:

- https://www.prisma.io/docs/
- https://www.prisma.io/docs/concepts/components/prisma-migrate
