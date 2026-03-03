/**
 * Helper Utility Functions
 * General-purpose helper functions used throughout the app
 */

/**
 * Format currency amount
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format date to readable string
 */
export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(dateObj);
};

/**
 * Format relative time (e.g., "2 days ago", "3 hours ago")
 */
export const formatRelativeTime = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  }
  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? "s" : ""} ago`;
  }
  const years = Math.floor(diffDays / 365);
  return `${years} year${years > 1 ? "s" : ""} ago`;
};

/**
 * Calculate days remaining until deadline
 */
export const getDaysRemaining = (deadline: string | Date): number => {
  const deadlineDate =
    typeof deadline === "string" ? new Date(deadline) : deadline;
  const now = new Date();
  const diffMs = deadlineDate.getTime() - now.getTime();
  return Math.ceil(diffMs / 86400000);
};

/**
 * Format deadline to human-readable string
 */
export const formatDeadline = (deadline: string | Date): string => {
  const days = getDaysRemaining(deadline);

  if (days < 0) return "Expired";
  if (days === 0) return "Due today";
  if (days === 1) return "1 day left";
  if (days <= 7) return `${days} days left`;

  const weeks = Math.floor(days / 7);
  if (weeks === 1) return "1 week left";
  if (weeks < 4) return `${weeks} weeks left`;

  const months = Math.floor(days / 30);
  if (months === 1) return "1 month left";
  return `${months} months left`;
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
};

/**
 * Generate unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Scroll to top of page
 */
export const scrollToTop = (smooth = true): void => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? "smooth" : "auto",
  });
};

/**
 * Check if user is on mobile device
 */
export const isMobile = (): boolean => {
  return window.innerWidth < 768;
};

/**
 * Get initials from name
 */
export const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Calculate reading time for text
 */
export const calculateReadingTime = (text: string): number => {
  const wordsPerMinute = 200;
  const words = text.split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
};

/**
 * Format rating to one decimal place
 */
export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

/**
 * Clamp number between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Check if email is valid
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Convert string to slug
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
};

/**
 * Get random item from array
 */
export const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Shuffle array
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Convert backend UPPERCASE enums to frontend PascalCase
 * "DESIGN" → "Design"
 * "BEGINNER" → "Beginner"
 * "DATA_ENTRY" → "Data Entry"
 */
export const capitalizeEnum = (value: string): string => {
  if (!value) return value;

  // Handle underscores (DATA_ENTRY → Data Entry)
  if (value.includes("_")) {
    return value
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  }

  // Single word (DESIGN → Design, BEGINNER → Beginner)
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

/**
 * Convert frontend PascalCase to backend UPPERCASE enums
 * "Data Entry" → "DATA_ENTRY"
 * "Design" → "DESIGN"
 * "Beginner" → "BEGINNER"
 */
export const toBackendEnum = (value: string): string => {
  if (!value) return value;

  // Handle spaces (Data Entry → DATA_ENTRY)
  if (value.includes(" ")) {
    return value.toUpperCase().replace(/\s+/g, "_");
  }

  // Single word (Design → DESIGN, Beginner → BEGINNER)
  return value.toUpperCase();
};

/**
 * Transform backend quest response to frontend Quest type
 */
export const transformBackendQuest = (backendQuest: any): any => {
  return {
    id: backendQuest.id,
    title: backendQuest.title,
    description: backendQuest.description,

    // Enum conversion
    category: capitalizeEnum(backendQuest.category),
    difficulty: capitalizeEnum(backendQuest.difficulty),

    // Type conversion
    payment: Number(backendQuest.payment),
    deadline:
      typeof backendQuest.deadline === "string"
        ? backendQuest.deadline
        : new Date(backendQuest.deadline).toISOString(),

    // Nested extraction
    creatorId: backendQuest.creatorId,
    creatorName: backendQuest.creator?.name || "Unknown",
    creatorPicture: backendQuest.creator?.profilePicture,
    creatorRating: backendQuest.creator?.rating
      ? Number(backendQuest.creator.rating)
      : 0,

    // Field rename
    numberOfPeopleNeeded: backendQuest.positionsAvailable || 1,
    applicants: backendQuest._count?.applications || 0,
    postedDate:
      typeof backendQuest.createdAt === "string"
        ? backendQuest.createdAt
        : new Date(backendQuest.createdAt).toISOString(),

    viewCount: backendQuest.viewCount || 0,
    requirements: backendQuest.requirements || [],
    skillsNeeded: backendQuest.skillsNeeded || [],
    status: backendQuest.status.toLowerCase(), // ACTIVE → active, IN_PROGRESS → in_progress

    // Computed fields (will be updated by context)
    isSaved: false,
    hasApplied: false,
  };
};
