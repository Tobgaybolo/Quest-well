import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/database";
import { jwtConfig } from "../config/jwt";
import ApiError from "../utils/ApiError";
import { User, UserRole, SkillLevel, OrgType } from "@prisma/client";

interface CreateUserData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  skillLevel?: SkillLevel;
  organizationType?: OrgType;
  age?: number;
  occupation?: string;
}

export const authService = {
  /**
   * Generate JWT token
   */
  generateToken(userId: string, email: string, role: string): string {
    const payload = { userId, email, role };
    const options: jwt.SignOptions = {
      expiresIn: jwtConfig.expiresIn as jwt.SignOptions["expiresIn"],
    };
    return jwt.sign(payload, jwtConfig.secret, options);
  },

  /**
   * Verify JWT token
   */
  verifyToken(token: string): any {
    try {
      return jwt.verify(token, jwtConfig.secret);
    } catch (error) {
      throw new ApiError(401, "Invalid or expired token");
    }
  },

  /**
   * Hash password
   */
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  },

  /**
   * Compare password
   */
  async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  },

  /**
   * Create new user
   */
  async createUser(userData: CreateUserData): Promise<Omit<User, "password">> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: userData.email },
    });

    if (existingUser) {
      throw new ApiError(400, "Email already registered");
    }

    // Hash password
    const hashedPassword = await this.hashPassword(userData.password);

    // Create user and default settings in a transaction
    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email: userData.email,
          password: hashedPassword,
          name: userData.name,
          role: userData.role,
          skillLevel: userData.skillLevel,
          organizationType: userData.organizationType,
          age: userData.age,
          occupation: userData.occupation,
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          skillLevel: true,
          organizationType: true,
          profilePicture: true,
          bio: true,
          occupation: true,
          age: true,
          isVerified: true,
          isActive: true,
          isBanned: true,
          rating: true,
          totalEarnings: true,
          totalSpent: true,
          questsCompleted: true,
          questsPosted: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
          deletedAt: true,
        },
      });

      // Create default settings
      await tx.settings.create({
        data: {
          userId: newUser.id,
        },
      });

      return newUser;
    });

    return user;
  },

  /**
   * Find user by email
   */
  async findUserByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  /**
   * Update last login timestamp
   */
  async updateLastLogin(userId: string): Promise<void> {
    await prisma.user.update({
      where: { id: userId },
      data: { lastLoginAt: new Date() },
    });
  },

  /**
   * Get user by ID without password
   */
  async getUserById(userId: string): Promise<Omit<User, "password"> | null> {
    return await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        skillLevel: true,
        organizationType: true,
        profilePicture: true,
        bio: true,
        occupation: true,
        age: true,
        isVerified: true,
        isActive: true,
        isBanned: true,
        rating: true,
        totalEarnings: true,
        totalSpent: true,
        questsCompleted: true,
        questsPosted: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
      },
    });
  },
};
