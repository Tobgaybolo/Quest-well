/**
 * Mock Data
 * Temporary data for development before backend integration
 */

import { Quest } from "@/types/quest.types";
import { User, Review } from "@/types/user.types";
import { ChatMessage } from "@/types/chat.types";

// Mock Users
export const MOCK_USERS: User[] = [
  {
    id: "1",
    email: "karma@example.com",
    fullName: "Karma Dorji",
    role: "quest_taker",
    age: 23,
    profilePicture: "",
    bio: "Recent graduate looking for opportunities to build skills and earn income while searching for a full-time job.",
    rating: 4.8,
    memberSince: "2025-11-15",
    isActive: true,
    skillLevel: "Intermediate",
    occupation: "Recent Graduate",
    skills: ["Graphic Design", "Social Media", "Content Writing"],
    totalEarnings: 1250,
    completedQuests: 15,
    questsInProgress: 3,
  },
  {
    id: "2",
    email: "sonam@example.com",
    fullName: "Sonam Tshering",
    role: "quest_creator",
    age: 29,
    profilePicture: "",
    bio: "NGO worker organizing community development projects and seeking volunteers.",
    rating: 4.9,
    memberSince: "2025-10-20",
    isActive: true,
    organizationName: "Community Care NGO",
    organizationType: "NGO",
    helpNeeded:
      "Looking for volunteers for education and environmental projects",
    questsPosted: 8,
  },
  {
    id: "3",
    email: "tashi@example.com",
    fullName: "Tashi Wangmo",
    role: "quest_taker",
    age: 20,
    profilePicture: "",
    bio: "Computer science student looking to earn money through digital tasks and build my portfolio.",
    rating: 4.7,
    memberSince: "2025-12-01",
    isActive: true,
    skillLevel: "Advanced",
    occupation: "Student",
    skills: ["Web Development", "Python", "Data Entry", "UI Design"],
    totalEarnings: 890,
    completedQuests: 12,
    questsInProgress: 2,
  },
];

// Mock Quests
export const MOCK_QUESTS: Quest[] = [
  {
    id: "1",
    title: "Design Social Media Posts for Community Event",
    description:
      "We need 5 engaging Instagram posts designed for our upcoming community clean-up event. Posts should be colorful, inspiring, and include event details.",
    category: "Design",
    difficulty: "Beginner",
    payment: 75,
    deadline: "2026-02-10",
    status: "active",
    creatorId: "2",
    creatorName: "Sonam Tshering",
    creatorRating: 4.9,
    requirements: [
      "Create 5 Instagram post designs",
      "Include event date, time, and location",
      "Use bright, motivational colors",
      "Deliver in PNG and editable format",
    ],
    skillsNeeded: ["Graphic Design", "Canva", "Social Media"],
    numberOfPeopleNeeded: 1,
    postedDate: "2026-01-15",
    applicants: 8,
    viewCount: 125,
  },
  {
    id: "2",
    title: "Write Blog Posts About Mental Health Awareness",
    description:
      "Looking for someone to write 3 blog posts (800-1000 words each) about mental health topics relevant to young adults. Content should be empathetic and informative.",
    category: "Writing",
    difficulty: "Intermediate",
    payment: 120,
    deadline: "2026-02-15",
    status: "active",
    creatorId: "2",
    creatorName: "Sonam Tshering",
    creatorRating: 4.9,
    requirements: [
      "Write 3 blog posts (800-1000 words each)",
      "Topics: stress management, building resilience, seeking help",
      "Empathetic and supportive tone",
      "Include actionable tips",
    ],
    skillsNeeded: ["Content Writing", "Mental Health Awareness", "SEO"],
    numberOfPeopleNeeded: 1,
    postedDate: "2026-01-18",
    applicants: 5,
    viewCount: 89,
  },
  {
    id: "3",
    title: "Data Entry - Organize Community Survey Results",
    description:
      "We conducted a community survey and need help organizing 200 responses into a Google Sheet with proper categorization and basic analysis.",
    category: "Data Entry",
    difficulty: "Beginner",
    payment: 50,
    deadline: "2026-02-05",
    status: "active",
    creatorId: "2",
    creatorName: "Sonam Tshering",
    creatorRating: 4.9,
    requirements: [
      "Enter 200 survey responses into Google Sheet",
      "Categorize responses by topic",
      "Create basic summary charts",
      "Ensure data accuracy",
    ],
    skillsNeeded: ["Data Entry", "Google Sheets", "Attention to Detail"],
    numberOfPeopleNeeded: 2,
    postedDate: "2026-01-20",
    applicants: 12,
    viewCount: 156,
  },
  {
    id: "4",
    title: "Build Simple Landing Page for Local Business",
    description:
      "Small local restaurant needs a one-page website with menu, contact info, and location map. Clean, mobile-friendly design needed.",
    category: "Development",
    difficulty: "Intermediate",
    payment: 200,
    deadline: "2026-02-20",
    status: "active",
    creatorId: "4",
    creatorName: "Pema Lhamo",
    creatorRating: 4.6,
    requirements: [
      "Single page responsive website",
      "Include menu, hours, contact, location",
      "Integrate Google Maps",
      "Mobile-optimized",
    ],
    skillsNeeded: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    numberOfPeopleNeeded: 1,
    postedDate: "2026-01-19",
    applicants: 6,
    viewCount: 94,
  },
  {
    id: "5",
    title: "Translate Educational Materials to Dzongkha",
    description:
      "Translate 10 pages of educational content about environmental conservation from English to Dzongkha for school workshops.",
    category: "Translation",
    difficulty: "Intermediate",
    payment: 90,
    deadline: "2026-02-12",
    status: "active",
    creatorId: "2",
    creatorName: "Sonam Tshering",
    creatorRating: 4.9,
    requirements: [
      "Translate 10 pages from English to Dzongkha",
      "Maintain educational tone",
      "Ensure cultural appropriateness",
      "Deliver in Word document",
    ],
    skillsNeeded: ["Dzongkha", "English", "Translation"],
    numberOfPeopleNeeded: 1,
    postedDate: "2026-01-17",
    applicants: 3,
    viewCount: 67,
  },
  {
    id: "6",
    title: "Create Marketing Strategy for Youth Program",
    description:
      "Develop a social media marketing plan to attract young people to our mentorship program. Include content calendar and engagement ideas.",
    category: "Marketing",
    difficulty: "Advanced",
    payment: 150,
    deadline: "2026-02-18",
    status: "active",
    creatorId: "2",
    creatorName: "Sonam Tshering",
    creatorRating: 4.9,
    requirements: [
      "Create 30-day content calendar",
      "Develop engagement strategy",
      "Design post templates",
      "Provide hashtag recommendations",
    ],
    skillsNeeded: ["Social Media Marketing", "Content Strategy", "Canva"],
    numberOfPeopleNeeded: 1,
    postedDate: "2026-01-16",
    applicants: 4,
    viewCount: 78,
  },
];

// Mock Reviews
export const MOCK_REVIEWS: Review[] = [
  {
    id: "1",
    reviewerId: "2",
    reviewerName: "Sonam Tshering",
    rating: 5,
    comment:
      "Karma did an excellent job on the design project! Very professional and delivered ahead of schedule. The designs were exactly what we needed for our community event.",
    date: "2026-01-10",
    questTitle: "Design Social Media Posts",
  },
  {
    id: "2",
    reviewerId: "4",
    reviewerName: "Pema Lhamo",
    rating: 4,
    comment:
      "Good work overall. Tashi completed the data entry task efficiently and accurately. Would hire again!",
    date: "2026-01-05",
    questTitle: "Data Entry Project",
  },
  {
    id: "3",
    reviewerId: "2",
    reviewerName: "Sonam Tshering",
    rating: 5,
    comment:
      "Outstanding! The blog posts were well-written, empathetic, and exactly the tone we were looking for. Highly recommend!",
    date: "2025-12-28",
    questTitle: "Mental Health Blog Posts",
  },
];

// Mock Chat Messages (initial conversation)
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    sender: "ai",
    content:
      "Hello! I'm your AI companion here at QuestWell. I'm here to support you on your journey - whether you need motivation, someone to talk to, or help staying positive. How are you feeling today?",
    timestamp: new Date().toISOString(),
    type: "text",
  },
];

// Current logged-in user (for testing)
export const CURRENT_USER: User = MOCK_USERS[0]; // Karma

// Mock function to simulate API delay
export const simulateApiDelay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
