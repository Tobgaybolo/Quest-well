# 🧪 QuestWell - Complete Flow Testing Guide

## ⚡ Quick Start

### 1️⃣ **Setup Database** (One-time setup)

```powershell
# Navigate to backend
cd c:\Users\Tenzin\Quest_well\backend

# Install dependencies (if not done)
npm install

# Generate Prisma Client
npm run prisma:generate

# Run migrations to create database tables
npm run prisma:migrate

# (Optional) Seed database with sample data
npm run prisma:seed
```

### 2️⃣ **Start Backend Server**

```powershell
# In backend folder
cd c:\Users\Tenzin\Quest_well\backend
npm run dev
```

✅ **Expected Output:**

```
🚀 Server running on port 5000
✅ Connected to PostgreSQL database
```

### 3️⃣ **Start Frontend** (New Terminal)

```powershell
# In frontend folder
cd c:\Users\Tenzin\Quest_well\frontend
npm install  # If not done
npm run dev
```

✅ **Expected Output:**

```
VITE v5.0.8  ready in X ms
➜  Local:   http://localhost:5173/
```

---

## 🎯 Complete Flow Test Scenario

### **Test Scenario: "Website Design Quest"**

This test covers the complete quest lifecycle from creation to review.

---

## 👤 **STEP 1: Create Creator Account**

**Action:**

1. Open `http://localhost:5173/`
2. Click **"Get Started"** or **"Sign Up"**
3. Select **"I want to post tasks (Creator)"**
4. Fill in the form:
   - **Name:** Alex Johnson
   - **Email:** alex@creator.com
   - **Password:** creator123
   - **Organization Name:** TechStartup Co.
   - **Organization Type:** Startup
   - **Type of Work Needed:** Design (or other option from dropdown)
5. Click **"Sign Up"**

**Expected Result:**

- ✅ Redirected to Dashboard
- ✅ Welcome Modal appears with onboarding steps
- ✅ Empty state shows "No active quests yet"

---

## 📝 **STEP 2: Creator Creates a Quest**

**Action:**

1. From Dashboard, click **"Create New Quest"** button
2. Fill in **Step 1: Basic Information**
   - **Title:** Design Modern Landing Page
   - **Category:** Design
   - **Difficulty:** Intermediate
   - Click **"Next"**

3. Fill in **Step 2: Details**
   - **Description:** We need a modern, mobile-responsive landing page for our SaaS product. Should include hero section, features, pricing, and contact form.
   - **Requirements:**
     - Figma or Adobe XD design file
     - Mobile and desktop versions
     - Brand colors: Purple and pink gradient
   - **Budget:** $500
   - **Duration:** 5 days
   - **Skills Required:** Add "Figma", "UI/UX Design", "Web Design"
   - **Number of People Needed:** 1
   - Click **"Next"**

4. **Step 3: Review & Publish**
   - Review all details
   - Click **"Publish Quest"**

**Expected Result:**

- ✅ Quest created successfully
- ✅ Alert: "✨ Quest created successfully!"
- ✅ Redirected to Quest Detail page
- ✅ Quest status shows Active badge (green)
- ✅ Quest appears in Browse Quests page

---

## 👥 **STEP 3: Create Taker Account**

**Action:**

1. Open new **Incognito/Private window** (to simulate different user)
2. Go to `http://localhost:5173/`
3. Click **"Sign Up"**
4. Select **"I want to find tasks (Taker)"**
5. Fill in the form:
   - **Name:** Sarah Designer
   - **Email:** sarah@taker.com
   - **Password:** taker123
   - **Current Occupation (Optional):** Freelance UI/UX Designer
   - **Tell us about yourself:** Professional UI/UX designer with 5 years experience. Skilled in Figma, Adobe XD, and modern web design.
6. Click **"Sign Up"**

**Expected Result:**

- ✅ Redirected to Dashboard
- ✅ Welcome Modal appears
- ✅ Can see available quests

---

## 🔍 **STEP 4: Taker Finds and Applies to Quest**

**Action:**

1. From Dashboard, click **"Browse Quests"**
2. See "Design Modern Landing Page" quest
3. Click on the quest card to view details
4. Review quest information
5. Click **"Apply to Quest"** button
6. In the modal, write proposal:
   ```
   Hi! I'd love to help design your landing page. I have extensive experience with modern SaaS designs and can deliver a pixel-perfect, mobile-responsive design within your timeline. Check out my portfolio for similar work!
   ```
7. Click **"Submit Application"**

**Expected Result:**

- ✅ Alert: "✅ Application submitted successfully!"
- ✅ Apply button changes to "Application Pending"
- ✅ Button becomes disabled (grey)

---

## ✅ **STEP 5: Creator Reviews and Accepts Application**

**Action:**

1. Switch back to **Creator's window** (Alex's account)
2. Go to Dashboard
3. Click on "Design Modern Landing Page" quest
4. Scroll to **"Applications"** section
5. See Sarah's application with her proposal
6. Click **"Accept"** button next to Sarah's application
7. Confirm the action

**Expected Result:**

- ✅ Application status changes to "Accepted" (green badge)
- ✅ Quest status automatically changes to **"In Progress"** (blue badge)
- ✅ Other applications (if any) are automatically rejected
- ✅ "Mark as Complete" button appears for Creator (but disabled - only Taker can mark complete)

---

## ✏️ **STEP 6: Taker Marks Quest as Complete**

**Action:**

1. Switch to **Taker's window** (Sarah's account)
2. Go to Dashboard
3. Click on "Design Modern Landing Page" quest
4. Notice quest is now **"In Progress"** (blue badge)
5. See **"Mark as Complete"** button (available for Taker)
6. Click **"Mark as Complete"**
7. Confirm the action

**Expected Result:**

- ✅ Alert: "✅ Quest marked as complete. Waiting for creator approval."
- ✅ Quest status still shows "In Progress" (waiting for approval)
- ✅ Button changes to "Waiting for Approval" (disabled)

---

## 🎉 **STEP 7: Creator Approves Completion**

**Action:**

1. Switch to **Creator's window** (Alex's account)
2. Refresh or navigate to the quest detail page
3. See notification: "Taker has marked this quest as complete"
4. See **"Approve Completion"** button
5. Review the work (in real scenario)
6. Click **"Approve Completion"**
7. Confirm the action

**Expected Result:**

- ✅ Alert: "🎉 Quest completed successfully!"
- ✅ Quest status changes to **"Completed"** (purple badge)
- ✅ **Review modal automatically opens**
- ✅ Both users can now leave reviews

---

## ⭐ **STEP 8: Creator Leaves Review for Taker**

**Action:**

1. In the **Review Modal** that appeared (Creator's window)
2. Select rating: **5 stars** ⭐⭐⭐⭐⭐
3. Write comment:
   ```
   Excellent work! Sarah delivered a stunning design that exceeded our expectations. Professional communication and delivered ahead of schedule. Highly recommended!
   ```
4. Click **"Submit Review"**

**Expected Result:**

- ✅ Alert: "✅ Review submitted successfully!"
- ✅ Modal closes
- ✅ Review appears in Reviews section
- ✅ Sarah's rating increases in her profile

---

## ⭐ **STEP 9: Taker Leaves Review for Creator**

**Action:**

1. Switch to **Taker's window** (Sarah's account)
2. Navigate to the quest detail page
3. Click **"Leave Review"** button
4. In the modal:
   - Select rating: **5 stars** ⭐⭐⭐⭐⭐
   - Write comment:
     ```
     Great experience working with Alex! Clear requirements, prompt communication, and fair payment. Would love to work together again!
     ```
5. Click **"Submit Review"**

**Expected Result:**

- ✅ Alert: "✅ Review submitted successfully!"
- ✅ Modal closes
- ✅ Review appears in Reviews section
- ✅ Alex's rating increases in his profile

---

## 🔍 **Verification Checklist**

### **Database Verification** (Optional)

Open Prisma Studio to verify data:

```powershell
cd c:\Users\Tenzin\Quest_well\backend
npm run prisma:studio
```

Check the following:

**1. Quest Table:**

- ✅ Quest record exists with status: `COMPLETED`
- ✅ creatorId matches Alex's user ID
- ✅ Budget, duration, skills all saved correctly

**2. Application Table:**

- ✅ Application record exists
- ✅ Status: `ACCEPTED`
- ✅ userId matches Sarah's ID
- ✅ questId matches the quest

**3. Review Table:**

- ✅ Two review records exist
- ✅ One with reviewerId = Alex, revieweeId = Sarah
- ✅ One with reviewerId = Sarah, revieweeId = Alex
- ✅ Both linked to same questId
- ✅ Ratings saved correctly (5 for both)

**4. User Table:**

- ✅ Alex's rating updated (average of reviews received)
- ✅ Sarah's rating updated (average of reviews received)
- ✅ Both have role CREATOR/TAKER respectively

---

## 🐛 **Common Issues & Solutions**

### **Issue 1: Backend won't start**

**Error:** Cannot connect to database
**Solution:**

```powershell
# Check if PostgreSQL is running
# Create database manually:
cd backend
.\create-database.ps1
```

### **Issue 2: "OPENAI_API_KEY" error**

**Error:** OpenAI configuration error
**Solution:**
The app will work without OpenAI for basic features. AI chat requires a valid key:

```
# In backend/.env
OPENAI_API_KEY="sk-your-actual-key-here"
```

### **Issue 3: Frontend shows "Network Error"**

**Error:** Cannot connect to backend
**Solution:**

1. Ensure backend is running on port 5000
2. Check `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:5000
   ```
3. Restart frontend: `npm run dev`

### **Issue 4: "Application already submitted"**

**Error:** Duplicate application attempt
**Solution:**
This is working as intended! The system prevents duplicate applications via unique constraint:

```prisma
@@unique([questId, userId])
```

### **Issue 5: Can't mark quest complete**

**Error:** Button not appearing
**Solution:**

- Only **Taker** (Sarah) can mark as complete
- Only available when quest is **"In Progress"**
- Creator must first **accept** an application

---

## 🎓 **Additional Test Scenarios**

### **Test 2: Multiple Applications**

1. Create 2 more Taker accounts
2. All apply to the same quest
3. Creator accepts one → Others automatically rejected
4. Verify unique constraint works

### **Test 3: Browse & Filter**

1. Create multiple quests with different categories
2. Test filter by category (Design, Development, Writing, etc.)
3. Test filter by difficulty (Beginner, Intermediate, Expert)
4. Test search functionality

### **Test 4: AI Chat** (Requires OpenAI API key)

1. Navigate to AI Chat page
2. Ask: "Help me write a good quest description for a logo design"
3. Verify AI responds with helpful suggestions

### **Test 5: Notifications**

1. After application submission, check notification bell icon
2. After application acceptance, check notifications
3. After quest completion, check notifications

---

## 📊 **Success Metrics**

After completing the test, you should see:

### **Creator Dashboard (Alex):**

- ✅ 1 Completed Quest
- ✅ Rating: 5.0 ⭐
- ✅ 1 Review received
- ✅ Quest lifecycle: ACTIVE → IN_PROGRESS → COMPLETED

### **Taker Dashboard (Sarah):**

- ✅ 1 Completed Quest
- ✅ Rating: 5.0 ⭐
- ✅ 1 Review received
- ✅ $500 earned (in stats)

### **Quest Detail Page:**

- ✅ Status badge shows "Completed" (purple)
- ✅ 2 reviews visible (Creator ↔ Taker)
- ✅ Application section shows accepted application
- ✅ No action buttons (quest is complete)

---

## 🚀 **Ready for Panel Presentation**

Your app now demonstrates:

1. ✅ **Complete User Lifecycle** (Signup → Login → Quest Creation → Application → Completion → Review)
2. ✅ **Modern UX** (Welcome modals, empty states, AI tips, beautiful gradients)
3. ✅ **Data Integrity** (No duplicates, proper status transitions, role validation)
4. ✅ **Security** (JWT auth, role-based access, protected routes)
5. ✅ **Real-time Updates** (Status changes, notifications, dashboard refresh)
6. ✅ **Professional UI** (Tailwind CSS, responsive design, smooth animations)

---

## 📚 **Documentation Files**

Reference these during your presentation:

- `COMPLETE_WORKFLOW.md` - Comprehensive system documentation
- `IMPLEMENTATION_COMPLETE.md` - Technical implementation details
- `MODERN_UX_IMPLEMENTATION.md` - UX features breakdown
- `FRONTEND_BACKEND_SYNC_ISSUES.md` - Synchronization documentation

---

## 🎬 **Demo Script for Panel**

**Opening (1 min):**

> "QuestWell is an AI-powered micro-task marketplace that connects task creators with skilled takers. It features a complete quest lifecycle with role-based authorization and modern UX."

**Demo Flow (5-7 mins):**

1. Show Creator creating quest (30 sec)
2. Show Taker browsing and applying (30 sec)
3. Show Creator accepting application → Status changes (30 sec)
4. Show Taker marking complete (30 sec)
5. Show Creator approving → Review system (1 min)
6. Highlight features: AI tips, notifications, ratings (1 min)
7. Show dashboard stats and completed quest (30 sec)

**Technical Highlights (2-3 mins):**

- React + TypeScript frontend with Tailwind CSS
- Node.js + Express + Prisma ORM backend
- PostgreSQL database with proper relationships
- JWT authentication with role-based access
- OpenAI GPT-4 integration for AI assistance
- Complete data validation and error handling

**Closing:**

> "The system is production-ready with 38+ API endpoints, 60+ React components, and comprehensive security measures. All code is modular, scalable, and follows best practices."

---

## ✅ **Testing Complete!**

If all steps passed successfully, your application is **100% ready for presentation**! 🎉

**Questions?** Check the workflow documentation or review the implementation notes.

**Good luck with your panel presentation!** 🚀
